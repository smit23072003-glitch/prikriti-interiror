'use client';

import { useState } from 'react';
import Reveal from '@/components/ui/Reveal';

type Fields = {
  name: string;
  phone: string;
  email: string;
  projectType: string;
  message: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const PROJECT_TYPES = [
  'Full home interiors',
  'Living room',
  'Bedroom / private retreat',
  'Modular kitchen',
  'Balcony / outdoor',
  'Something else',
];

const EMPTY: Fields = { name: '', phone: '', email: '', projectType: '', message: '' };

export function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = 'Please tell us your name.';
  const phone = f.phone.replace(/[\s()-]/g, '');
  if (!/^\+?\d{7,15}$/.test(phone)) e.phone = 'Enter a phone number we can reach you on.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Enter a valid email address.';
  if (!f.projectType) e.projectType = 'Choose the kind of project.';
  if (f.message.trim().length < 12) e.message = 'A sentence or two about the space, please.';
  return e;
}

export default function Contact() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [serverMsg, setServerMsg] = useState('');

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFields((f) => ({ ...f, [k]: e.target.value }));
    setErrors((prev) => (prev[k] ? { ...prev, [k]: undefined } : prev));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length) {
      const firstKey = Object.keys(found)[0];
      document.getElementById(`field-${firstKey}`)?.focus();
      return;
    }
    setStatus('sending');
    setServerMsg('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; errors?: Errors };
      if (!res.ok || !data.ok) {
        setStatus('error');
        setErrors(data.errors ?? {});
        setServerMsg(data.message ?? 'Something went wrong. Please try again.');
        return;
      }
      setStatus('sent');
      setServerMsg(data.message ?? 'Thank you — we will be in touch within two working days.');
      setFields(EMPTY);
    } catch {
      setStatus('error');
      setServerMsg('We could not reach the studio inbox. Please email hello@ateliernova.studio.');
    }
  };

  const inputCls =
    'w-full border-b border-charcoal/20 bg-transparent py-4 text-[15px] text-charcoal outline-none transition-colors placeholder:text-smoke/60 focus:border-gold';

  return (
    <section id="contact" className="relative bg-bone px-6 py-28 text-charcoal sm:px-10 sm:py-40">
      <div className="mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-5">
          <p className="text-[10px] uppercase tracking-luxe text-clay">Contact</p>
          <h2 className="mt-7 font-display text-[2.4rem] leading-[1.02] sm:text-[3.8rem]">
            Let&apos;s Design
            <br />
            Something Beautiful.
          </h2>
          <p className="mt-9 max-w-sm text-[14.5px] leading-[1.9] text-graphite/80">
            Tell us about the space and how you want to use it. We will come back with a first conversation, an
            indicative budget band and the earliest start date we can honour.
          </p>
          <dl className="mt-12 space-y-6 border-t border-charcoal/10 pt-10 text-sm">
            <div>
              <dt className="text-[10px] uppercase tracking-luxe text-smoke">Studio</dt>
              <dd className="mt-2 text-graphite/85">14 Carter Road, Bandra West, Mumbai 400050</dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-luxe text-smoke">Email</dt>
              <dd className="mt-2 text-graphite/85">hello@ateliernova.studio</dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-luxe text-smoke">Telephone</dt>
              <dd className="mt-2 text-graphite/85">+91 22 4000 1180</dd>
            </div>
          </dl>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={0.1}>
          <form onSubmit={onSubmit} noValidate className="grid gap-8 sm:grid-cols-2">
            <Field id="name" label="Name" error={errors.name}>
              <input
                id="field-name"
                name="name"
                value={fields.name}
                onChange={set('name')}
                className={inputCls}
                placeholder="Your full name"
                autoComplete="name"
              />
            </Field>

            <Field id="phone" label="Phone" error={errors.phone}>
              <input
                id="field-phone"
                name="phone"
                value={fields.phone}
                onChange={set('phone')}
                className={inputCls}
                placeholder="+91 ..."
                inputMode="tel"
                autoComplete="tel"
              />
            </Field>

            <Field id="email" label="Email" error={errors.email}>
              <input
                id="field-email"
                name="email"
                value={fields.email}
                onChange={set('email')}
                className={inputCls}
                placeholder="you@example.com"
                inputMode="email"
                autoComplete="email"
              />
            </Field>

            <Field id="projectType" label="Project type" error={errors.projectType}>
              <select
                id="field-projectType"
                name="projectType"
                value={fields.projectType}
                onChange={set('projectType')}
                className={`${inputCls} appearance-none`}
              >
                <option value="">Select one</option>
                {PROJECT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </Field>

            <div className="sm:col-span-2">
              <Field id="message" label="Message" error={errors.message}>
                <textarea
                  id="field-message"
                  name="message"
                  value={fields.message}
                  onChange={set('message')}
                  rows={4}
                  className={`${inputCls} resize-none`}
                  placeholder="The space, roughly how large, and when you would like to start."
                />
              </Field>
            </div>

            <div className="flex flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="group inline-flex items-center gap-4 border border-charcoal px-9 py-4 text-[10px] uppercase tracking-luxe transition-colors hover:bg-charcoal hover:text-ivory disabled:cursor-not-allowed disabled:opacity-50"
              >
                {status === 'sending' ? 'Sending…' : 'Submit enquiry'}
                <span className="block h-px w-8 bg-current transition-all duration-500 group-hover:w-14" />
              </button>

              <p
                role="status"
                aria-live="polite"
                className={`text-[13px] ${status === 'error' ? 'text-[#9B3B2F]' : 'text-graphite/75'}`}
              >
                {serverMsg}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={`field-${id}`} className="text-[10px] uppercase tracking-luxe text-smoke">
        {label}
      </label>
      <div className="mt-1">{children}</div>
      <p className={`mt-2 text-[12px] text-[#9B3B2F] transition-opacity ${error ? 'opacity-100' : 'opacity-0'}`}>
        {error ?? ' '}
      </p>
    </div>
  );
}
