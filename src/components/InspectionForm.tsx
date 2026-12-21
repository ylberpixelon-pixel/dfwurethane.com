import React, { useId, useState } from 'react';
import { ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import { COMPANY } from '../data/content';

interface FormState {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  location: string;
  roofType: string;
  approxSqFt: string;
  serviceNeeded: string;
  notes: string;
  website: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  location?: string;
  form?: string;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  company: '',
  email: '',
  phone: '',
  location: '',
  roofType: 'Metal Building',
  approxSqFt: '10,000 – 50,000 sq. ft.',
  serviceNeeded: 'Spray Polyurethane Foam (SPF) Roofing',
  notes: '',
  website: '',
};

interface InspectionFormProps {
  variant?: 'light' | 'dark';
}

export function InspectionForm({ variant = 'light' }: InspectionFormProps) {
  const idPrefix = useId();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [deliveryMode, setDeliveryMode] = useState<'sent' | 'fallback'>('sent');
  const [statusMessage, setStatusMessage] = useState<string>('');

  const isDark = variant === 'dark';

  const buildMailtoHref = (data: FormState) =>
    `${COMPANY.emailHref}?subject=${encodeURIComponent(
      `Roof Inspection Request — ${data.company || data.fullName} (${data.location})`
    )}&body=${encodeURIComponent(
      `Name: ${data.fullName}\nCompany: ${data.company || 'N/A'}\nPhone: ${data.phone}\nEmail: ${data.email}\nFacility Location: ${data.location}\nCurrent Roof Type: ${data.roofType}\nApprox. Area: ${data.approxSqFt}\nService Interest: ${data.serviceNeeded}\n\nNotes:\n${data.notes || 'None'}`
    )}`;

  const validate = (data: FormState): FormErrors => {
    const next: FormErrors = {};
    if (!data.fullName.trim()) {
      next.fullName = 'Please enter your name.';
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim());
    if (!emailOk) {
      next.email = 'Please enter a valid work email address.';
    }
    const digits = data.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!data.location.trim()) {
      next.location = 'Please provide the facility city and state.';
    }
    return next;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors] || errors.form) {
      setErrors((prev) => ({ ...prev, [name]: undefined, form: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setStatusMessage('');
    setErrors({});

    try {
      const response = await fetch('/api/inspection-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        sent?: boolean;
        configured?: boolean;
        error?: string;
        errors?: FormErrors;
      } | null;

      if (response.ok && payload?.ok) {
        setDeliveryMode('sent');
        setSubmitted(true);
        return;
      }

      if (response.status === 400 && payload?.errors) {
        setErrors(payload.errors);
        return;
      }

      if (response.status === 429) {
        setErrors({
          form:
            payload?.error ||
            'Too many requests submitted recently. Please wait a few minutes or call our desk directly.',
        });
        return;
      }

      setDeliveryMode('fallback');
      setStatusMessage(
        payload?.error ||
          `We could not send your request automatically right now. Click below to send it directly to ${COMPANY.email}.`
      );
      setSubmitted(true);
    } catch {
      setDeliveryMode('fallback');
      setStatusMessage(
        `Unable to reach the email server right now. Click below to send your request directly to ${COMPANY.email}.`
      );
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    const isSent = deliveryMode === 'sent';
    return (
      <div
        className={`rounded-sm border p-8 sm:p-10 space-y-5 ${
          isDark
            ? 'bg-white/[0.04] border-white/15 text-white'
            : 'bg-white border-neutral-200 text-neutral-950'
        }`}
        role="status"
        aria-live="polite"
      >
        <div className="flex items-center gap-3">
          <CheckCircle2
            className={`w-6 h-6 shrink-0 ${isSent ? 'text-[#659240]' : 'text-amber-500'}`}
          />
          <h3 className="font-display text-2xl font-semibold tracking-tight">
            {isSent ? 'Request Sent to DFW Urethane' : 'One Quick Step to Finish Sending'}
          </h3>
        </div>
        <p className={`text-base leading-relaxed ${isDark ? 'text-neutral-300' : 'text-neutral-600'}`}>
          {isSent ? (
            <>
              Thank you, <span className="font-semibold">{form.fullName}</span>. Your inspection request for{' '}
              <span className="font-medium">{form.serviceNeeded}</span> in{' '}
              <span className="font-medium">{form.location}</span> has been emailed to{' '}
              <span className="font-medium">{COMPANY.email}</span>. For immediate scheduling, you can also call our Dallas or Fort Worth desk directly below.
            </>
          ) : (
            <>
              {statusMessage} Your details for{' '}
              <span className="font-medium">{form.serviceNeeded}</span> in{' '}
              <span className="font-medium">{form.location}</span> are pre-filled and ready to send.
            </>
          )}
        </p>
        <div
          className={`p-4 rounded-sm border text-sm font-mono tabular-nums space-y-1.5 ${
            isDark
              ? 'bg-[#0A0A0A]/60 border-white/10 text-neutral-200'
              : 'bg-[#F4F6F3] border-neutral-200 text-neutral-800'
          }`}
        >
          <a href={COMPANY.phoneDallasHref} className="flex items-center gap-2 hover:text-[#659240] transition-colors">
            <Phone className="w-4 h-4 shrink-0" />
            <span>Dallas Metro: {COMPANY.phoneDallas}</span>
          </a>
          <a href={COMPANY.phoneFortWorthHref} className="flex items-center gap-2 hover:text-[#659240] transition-colors">
            <Phone className="w-4 h-4 shrink-0" />
            <span>Fort Worth Metro: {COMPANY.phoneFortWorth}</span>
          </a>
        </div>
        <div className="flex flex-wrap items-center gap-4 pt-2">
          {!isSent && (
            <a
              href={buildMailtoHref(form)}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#3E6B24] hover:bg-[#2E521A] text-white text-sm font-medium rounded-sm transition-colors"
            >
              <span>Send to {COMPANY.email}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          )}
          <button
            type="button"
            onClick={() => {
              setForm(INITIAL_FORM);
              setErrors({});
              setStatusMessage('');
              setSubmitted(false);
            }}
            className={`text-sm font-medium underline underline-offset-4 cursor-pointer ${
              isDark ? 'text-neutral-300 hover:text-white' : 'text-neutral-600 hover:text-neutral-950'
            }`}
          >
            Submit another request
          </button>
        </div>
      </div>
    );
  }

  const labelClass = `block text-xs font-medium mb-1.5 ${
    isDark ? 'text-neutral-300' : 'text-neutral-700'
  }`;

  const inputClass = (hasError?: boolean) =>
    `w-full px-3.5 py-2.5 text-sm rounded-sm border transition-colors ${
      isDark
        ? 'bg-[#0A0A0A]/70 text-white placeholder:text-neutral-500 border-white/15 focus:border-[#8CC152]'
        : 'bg-white text-neutral-950 placeholder:text-neutral-400 border-neutral-300 focus:border-[#3E6B24]'
    } ${hasError ? 'border-red-500' : ''} outline-none`;

  const errorClass = 'mt-1 text-xs text-red-500 font-medium';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-sm border p-6 sm:p-8 space-y-5 ${
        isDark
          ? 'bg-white/[0.03] border-white/10'
          : 'bg-white border-neutral-200'
      }`}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${idPrefix}-name`} className={labelClass}>
            Full Name *
          </label>
          <input
            id={`${idPrefix}-name`}
            name="fullName"
            type="text"
            autoComplete="name"
            value={form.fullName}
            onChange={handleChange}
            placeholder="Robert Miller"
            className={inputClass(Boolean(errors.fullName))}
            aria-invalid={Boolean(errors.fullName)}
          />
          {errors.fullName && <p className={errorClass}>{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-company`} className={labelClass}>
            Company / Facility
          </label>
          <input
            id={`${idPrefix}-company`}
            name="company"
            type="text"
            autoComplete="organization"
            value={form.company}
            onChange={handleChange}
            placeholder="North Texas Distribution LLC"
            className={inputClass()}
          />
        </div>

        <div>
          <label htmlFor={`${idPrefix}-email`} className={labelClass}>
            Work Email *
          </label>
          <input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            placeholder="name@company.com"
            className={inputClass(Boolean(errors.email))}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <p className={errorClass}>{errors.email}</p>}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-phone`} className={labelClass}>
            Phone Number *
          </label>
          <input
            id={`${idPrefix}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="(972) 555-0194"
            className={`${inputClass(Boolean(errors.phone))} font-mono tabular-nums`}
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone && <p className={errorClass}>{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-location`} className={labelClass}>
            City &amp; State *
          </label>
          <input
            id={`${idPrefix}-location`}
            name="location"
            type="text"
            value={form.location}
            onChange={handleChange}
            placeholder="Arlington, TX"
            className={inputClass(Boolean(errors.location))}
            aria-invalid={Boolean(errors.location)}
          />
          {errors.location && <p className={errorClass}>{errors.location}</p>}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-sqft`} className={labelClass}>
            Approximate Roof Area
          </label>
          <select
            id={`${idPrefix}-sqft`}
            name="approxSqFt"
            value={form.approxSqFt}
            onChange={handleChange}
            className={inputClass()}
          >
            <option>Under 10,000 sq. ft.</option>
            <option>10,000 – 50,000 sq. ft.</option>
            <option>50,000 – 150,000 sq. ft.</option>
            <option>150,000+ sq. ft.</option>
            <option>Not sure yet</option>
          </select>
        </div>

        <div>
          <label htmlFor={`${idPrefix}-roof`} className={labelClass}>
            Existing Roof Type
          </label>
          <select
            id={`${idPrefix}-roof`}
            name="roofType"
            value={form.roofType}
            onChange={handleChange}
            className={inputClass()}
          >
            <option>Metal Building</option>
            <option>TPO / PVC Single-Ply</option>
            <option>EPDM Rubber</option>
            <option>BUR (Tar &amp; Gravel)</option>
            <option>Modified Bitumen</option>
            <option>Existing Spray Foam (SPF)</option>
            <option>Other / Unsure</option>
          </select>
        </div>

        <div>
          <label htmlFor={`${idPrefix}-service`} className={labelClass}>
            Primary Interest
          </label>
          <select
            id={`${idPrefix}-service`}
            name="serviceNeeded"
            value={form.serviceNeeded}
            onChange={handleChange}
            className={inputClass()}
          >
            <option>Spray Polyurethane Foam (SPF) Roofing</option>
            <option>GE Enduris Silicone Roof Coating</option>
            <option>Commercial Roof Repair / Leak Investigation</option>
            <option>Commercial Spray Foam Insulation</option>
            <option>General Roof Evaluation</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={`${idPrefix}-notes`} className={labelClass}>
          Roof Issues or Project Timeline (Optional)
        </label>
        <textarea
          id={`${idPrefix}-notes`}
          name="notes"
          rows={3}
          value={form.notes}
          onChange={handleChange}
          placeholder="Active leaks, ponding water, hail damage, energy goals, or preferred inspection dates..."
          className={inputClass()}
        />
      </div>

      <div aria-hidden="true" className="hidden">
        <label htmlFor={`${idPrefix}-website`}>Website</label>
        <input
          id={`${idPrefix}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={handleChange}
        />
      </div>

      {errors.form && (
        <div
          role="alert"
          className="rounded-sm border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-500 font-medium"
        >
          {errors.form}
        </div>
      )}

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#3E6B24] hover:bg-[#2E521A] disabled:opacity-60 text-white text-sm font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap"
        >
          <span>{submitting ? 'Sending Request...' : 'Request Roof Inspection'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
        <p className={`text-xs ${isDark ? 'text-neutral-400' : 'text-neutral-500'}`}>
          Sent directly to {COMPANY.email}.
        </p>
      </div>
    </form>
  );
}

