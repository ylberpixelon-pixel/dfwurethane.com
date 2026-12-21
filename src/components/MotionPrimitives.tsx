import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

export const ARCH_EASE = [0.16, 1, 0.3, 1] as const;
export const SNAPPY_EASE = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------
 * 1. Scroll Progress Rail (MotionKit: scroll-progress indicator)
 * ------------------------------------------------------------------ */
export function ScrollProgressRail() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      style={{ scaleX }}
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#3E6B24] via-[#659240] to-[#8CC152] origin-left z-[90] pointer-events-none"
    />
  );
}

/* ------------------------------------------------------------------
 * 2. RevealBlock (MotionKit: directional fade-up reveal)
 * ------------------------------------------------------------------ */
interface RevealBlockProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function RevealBlock({ children, className = '', delay = 0, y = 20 }: RevealBlockProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay, ease: ARCH_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------
 * 3. BlurFadeUp (MotionKit: soft blur dissolve + rise entrance)
 * ------------------------------------------------------------------ */
interface BlurFadeUpProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  immediate?: boolean;
}

export function BlurFadeUp({
  children,
  className = '',
  delay = 0,
  y = 14,
  immediate = false,
}: BlurFadeUpProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const animateProps = immediate
    ? { animate: { opacity: 1, y: 0, filter: 'blur(0px)' } }
    : {
        whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
        viewport: { once: true, amount: 0.15 },
      };

  return (
    <motion.div
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      {...animateProps}
      transition={{ duration: 0.62, delay, ease: SNAPPY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------
 * 4. TextSplitReveal (Scroll-linked word-by-word reveal & parallax)
 * ------------------------------------------------------------------ */
interface TextSplitRevealProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
  shimmer?: 'dark' | 'light' | 'none';
}

function ScrollWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: ReturnType<typeof useSpring>;
}) {
  const step = 0.72 / Math.max(total, 1);
  const start = Math.min(index * step, 0.78);
  const end = Math.min(start + 0.32, 1);
  const opacity = useTransform(progress, [start, end], [0.16, 1]);
  const y = useTransform(progress, [start, end], [24, 0]);

  return (
    <span className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
      <motion.span style={{ opacity, y }} className="inline-block will-change-transform">
        {word}
      </motion.span>
      {index < total - 1 ? '\u00A0' : ''}
    </span>
  );
}

export function TextSplitReveal({
  text,
  as = 'h1',
  className = '',
  style,
  delay = 0.05,
  stagger = 0.036,
  immediate = false,
}: TextSplitRevealProps) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 94%', 'start 46%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 26,
    mass: 0.4,
  });
  const headingX = useTransform(smoothProgress, [0, 1], [-14, 0]);
  const headingScale = useTransform(smoothProgress, [0, 1], [0.985, 1]);

  const Tag = as;
  const words = text.split(' ');

  if (prefersReduced) {
    return (
      <Tag className={className} style={style}>
        {text}
      </Tag>
    );
  }

  // Hero headlines (above the fold): crisp masked entrance; parent handles scroll-out parallax
  if (immediate) {
    return (
      <Tag ref={containerRef} className={className} style={style}>
        <motion.span
          className="inline"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: stagger,
                delayChildren: delay,
              },
            },
          }}
        >
          {words.map((word, idx) => (
            <span
              key={`${word}-${idx}`}
              className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]"
            >
              <motion.span
                className="inline-block will-change-transform"
                variants={{
                  hidden: { y: '108%', opacity: 0 },
                  visible: {
                    y: '0%',
                    opacity: 1,
                    transition: { duration: 0.65, ease: ARCH_EASE },
                  },
                }}
              >
                {word}
              </motion.span>
              {idx < words.length - 1 ? '\u00A0' : ''}
            </span>
          ))}
        </motion.span>
      </Tag>
    );
  }

  // Section headings: scrubbed word-by-word scroll animation
  return (
    <Tag ref={containerRef} className={className} style={style}>
      <motion.span
        style={{ x: headingX, scale: headingScale }}
        className="inline-block origin-left will-change-transform"
      >
        {words.map((word, idx) => (
          <ScrollWord
            key={`${word}-${idx}`}
            word={word}
            index={idx}
            total={words.length}
            progress={smoothProgress}
          />
        ))}
      </motion.span>
    </Tag>
  );
}

/* ------------------------------------------------------------------
 * 5. ClipReveal (MotionKit: directional aperture mask reveal)
 * ------------------------------------------------------------------ */
interface ClipRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function ClipReveal({ children, className = '', delay = 0 }: ClipRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, clipPath: 'inset(7% 0% 0% 0%)', scale: 1.02 }}
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.8, delay, ease: ARCH_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------
 * 6. StaggerGrid & StaggerItem (MotionKit: orchestrated card cascade)
 * ------------------------------------------------------------------ */
interface StaggerGridProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
}

export function StaggerGrid({
  children,
  className = '',
  stagger = 0.065,
  delay = 0.04,
}: StaggerGridProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
}

export function StaggerItem({ children, className = '' }: StaggerItemProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20, scale: 0.985 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.58, ease: ARCH_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------
 * 7. SpotlightRule (MotionKit: horizontal line draw reveal)
 * ------------------------------------------------------------------ */
interface SpotlightRuleProps {
  className?: string;
  delay?: number;
}

export function SpotlightRule({ className = 'bg-neutral-200', delay = 0 }: SpotlightRuleProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={`h-px w-full ${className}`} aria-hidden="true" />;
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.85, delay, ease: ARCH_EASE }}
      className={`h-px w-full origin-left ${className}`}
    />
  );
}

/* ------------------------------------------------------------------
 * 8. ParallaxFrame (MotionKit: continuous scroll depth frame)
 * ------------------------------------------------------------------ */
interface ParallaxFrameProps {
  children: React.ReactNode;
  className?: string;
  offset?: number;
}

export function ParallaxFrame({ children, className = '', offset = 28 }: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      {prefersReduced ? (
        children
      ) : (
        <motion.div style={{ y }} className="w-full h-full scale-[1.08] will-change-transform">
          {children}
        </motion.div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------
 * 9. PageHeaderBackdrop (Translucent photographic header across pages)
 * ------------------------------------------------------------------ */
interface PageHeaderBackdropProps {
  image: string;
  imageAlt: string;
  eyebrow: string;
  title: string;
  description: string;
  children?: React.ReactNode;
  imagePosition?: string;
}

export function PageHeaderBackdrop({
  image,
  imageAlt,
  eyebrow,
  title,
  description,
  children,
  imagePosition = 'object-center',
}: PageHeaderBackdropProps) {
  const ref = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);
  const textScale = useTransform(scrollYProgress, [0, 1], [1, 0.965]);
  const ruleScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.9]);

  return (
    <section
      ref={ref}
      className="relative bg-[#0A0A0A] text-white py-24 lg:py-28 border-b border-white/10 overflow-hidden"
    >
      {/* Translucent background photograph with gentle parallax */}
      <motion.div
        style={prefersReduced ? undefined : { y: bgY, scale: bgScale }}
        className="absolute inset-0 will-change-transform"
        aria-hidden="true"
      >
        <img
          src={image}
          alt={imageAlt}
          loading="eager"
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover ${imagePosition} opacity-55`}
        />
      </motion.div>

      {/* Architectural scrim preserving photographic clarity and WCAG AA contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/90 via-[#0A0A0A]/72 to-[#0A0A0A]/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/85 via-transparent to-[#0A0A0A]/45"
      />

      <motion.div
        style={prefersReduced ? undefined : { y: textY, opacity: textOpacity, scale: textScale }}
        className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 space-y-6 origin-left will-change-transform"
      >
        <BlurFadeUp immediate delay={0.02}>
          <div className="inline-flex items-center gap-3">
            <motion.span
              aria-hidden="true"
              initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.65, ease: ARCH_EASE }}
              className="h-[2px] w-7 bg-[#8CC152] origin-left inline-block"
            />
            <motion.p
              initial={prefersReduced ? false : { letterSpacing: '0.16em', opacity: 0 }}
              animate={{ letterSpacing: '0.06em', opacity: 1 }}
              transition={{ duration: 0.7, ease: ARCH_EASE }}
              className="text-xs sm:text-sm font-semibold uppercase text-[#8CC152]"
            >
              {eyebrow}
            </motion.p>
          </div>
        </BlurFadeUp>

        <TextSplitReveal
          as="h1"
          immediate
          text={title}
          className="font-display font-bold tracking-[-0.03em] leading-[1.06] max-w-3xl text-white"
          style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.6rem)', textWrap: 'balance' }}
        />

        <motion.div
          aria-hidden="true"
          style={prefersReduced ? undefined : { scaleX: ruleScale }}
          className="h-[2px] w-24 bg-gradient-to-r from-[#8CC152] to-transparent origin-left will-change-transform"
        />

        <BlurFadeUp immediate delay={0.2}>
          <p className="text-base sm:text-lg leading-relaxed text-neutral-200 max-w-2xl">
            {description}
          </p>
        </BlurFadeUp>

        {children && (
          <BlurFadeUp immediate delay={0.26}>
            {children}
          </BlurFadeUp>
        )}
      </motion.div>
    </section>
  );
}

/* ------------------------------------------------------------------
 * 10. MagneticButton (MotionKit: subtle cursor-tracking nudge)
 * ------------------------------------------------------------------ */
interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  strength?: number;
}

export function MagneticButton({
  children,
  strength = 0.16,
  className = '',
  ...props
}: MagneticButtonProps) {
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20 });
  const springY = useSpring(y, { stiffness: 260, damping: 20 });

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      style={prefersReduced ? undefined : { x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      whileTap={prefersReduced ? undefined : { scale: 0.97 }}
      className={className}
      {...(props as any)}
    >
      {children}
    </motion.button>
  );
}

/* ------------------------------------------------------------------
 * 11. AnimatedMetric (MotionKit: tabular numeric count-up)
 * ------------------------------------------------------------------ */
interface AnimatedMetricProps {
  value: string;
  className?: string;
}

export function AnimatedMetric({ value, className = '' }: AnimatedMetricProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!isInView || prefersReduced) {
      setDisplay(value);
      return;
    }

    const match = value.match(/^([^0-9]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }

    const [, prefix, numStr, suffix] = match;
    const target = parseFloat(numStr);
    const hasDecimal = numStr.includes('.');
    const startVal = target > 1000 ? target - 40 : 0;
    const duration = 900;
    const startTime = performance.now();

    let rafId = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startVal + (target - startVal) * eased;
      const formatted = hasDecimal ? current.toFixed(1) : Math.round(current).toString();
      setDisplay(`${prefix}${formatted}${suffix}`);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, value, prefersReduced]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {display}
    </span>
  );
}

/* ------------------------------------------------------------------
 * 12. VerticalStackCard (Sticky vertical stacking deck for small cards)
 * ------------------------------------------------------------------ */
interface VerticalStackCardProps {
  children: React.ReactNode;
  index: number;
  baseTop?: number;
  offsetStep?: number;
  className?: string;
}

export function VerticalStackCard({
  children,
  index,
  baseTop = 96,
  offsetStep = 20,
  className = '',
}: VerticalStackCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 90%', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    mass: 0.35,
  });
  const scale = useTransform(smooth, [0, 0.3, 0.72, 1], [0.96, 1, 1, 0.955]);
  const opacity = useTransform(smooth, [0, 0.2, 0.88, 1], [0.7, 1, 1, 0.88]);

  return (
    <div
      ref={ref}
      style={{
        top: prefersReduced ? undefined : `${baseTop + index * offsetStep}px`,
        zIndex: index + 1,
      }}
      className={prefersReduced ? className : `sticky ${className}`}
    >
      {prefersReduced ? (
        children
      ) : (
        <motion.div
          style={{ scale, opacity }}
          className="origin-top will-change-transform h-full"
        >
          {children}
        </motion.div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------
 * 13. SectionTransition (Scroll-linked curtain & green seam transition)
 * ------------------------------------------------------------------ */
interface SectionTransitionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  seamTone?: 'light' | 'dark';
}

export function SectionTransition({
  children,
  id,
  className = '',
  seamTone = 'light',
}: SectionTransitionProps) {
  const ref = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start 32%'],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.45,
  });
  const seamScale = useTransform(smooth, [0.04, 0.88], [0, 1]);
  const innerOpacity = useTransform(smooth, [0, 0.65], [0.55, 1]);

  return (
    <section ref={ref} id={id} className={`relative overflow-x-clip ${className}`}>
      {!prefersReduced && (
        <>
          <motion.div
            aria-hidden="true"
            style={{ scaleX: seamScale }}
            className={`absolute top-0 left-0 right-0 h-[2px] origin-left z-10 pointer-events-none ${
              seamTone === 'dark'
                ? 'bg-gradient-to-r from-[#8CC152] via-[#659240] to-transparent'
                : 'bg-gradient-to-r from-[#3E6B24] via-[#659240] to-transparent'
            }`}
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleX: seamScale }}
            className={`absolute bottom-0 right-0 left-0 h-[1px] origin-right z-10 pointer-events-none ${
              seamTone === 'dark'
                ? 'bg-gradient-to-l from-[#8CC152]/40 to-transparent'
                : 'bg-gradient-to-l from-[#3E6B24]/30 to-transparent'
            }`}
          />
        </>
      )}

      {prefersReduced ? (
        children
      ) : (
        <motion.div style={{ opacity: innerOpacity }} className="will-change-[opacity]">
          {children}
        </motion.div>
      )}
    </section>
  );
}

/* ------------------------------------------------------------------
 * 14. StaggerScalePop & StaggerScalePopItem (Spring scale-pop cascade)
 * ------------------------------------------------------------------ */
interface StaggerScalePopProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
}

export function StaggerScalePop({
  children,
  className = '',
  stagger = 0.09,
  delay = 0.05,
}: StaggerScalePopProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerScalePopItemProps {
  children: React.ReactNode;
  className?: string;
}

export function StaggerScalePopItem({ children, className = '' }: StaggerScalePopItemProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, scale: 0.82, y: 26 },
        visible: {
          opacity: 1,
          scale: 1,
          y: 0,
          transition: {
            type: 'spring',
            stiffness: 280,
            damping: 19,
            mass: 0.72,
          },
        },
      }}
      whileHover={{
        y: -5,
        scale: 1.018,
        transition: { type: 'spring', stiffness: 360, damping: 22 },
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}
