'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import { motionTokens } from '@/lib/motion-tokens';
import { Check, Loader2, AlertCircle, Github, Linkedin, Mail, Calendar } from 'lucide-react';
import {
  createContactSchemaWithHoneypot,
  generateHoneypotFieldName,
  projectTypeLabels,
  budgetLabels,
  timelineLabels,
  type ContactInput,
  type ContactInputWithHoneypot,
} from '@/lib/schemas';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassButton, GlassLinkButton } from '@/components/ui/GlassButton';
import { MagneticButton } from '@/components/motion/MagneticButton';
import { siteConfig } from '@content/site';
import {
  CONTACT_PREFILL_EVENT,
  type ContactPrefillDetail,
} from '@/lib/contact-prefill';
import { cn } from '@/lib/utils';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [honeypotFieldName] = useState(() => generateHoneypotFieldName());
  // The honeypot field name is random, so it cannot exist on the server and
  // match the client. Rendering it only after mount keeps `id` and `name` in
  // sync (the server used to emit a different id than the client, which broke
  // the label association and caused a hydration mismatch).
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const schema = createContactSchemaWithHoneypot(honeypotFieldName);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm<ContactInputWithHoneypot<typeof honeypotFieldName>>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      email: '',
      company: '',
      projectType: 'full-stack-web',
      budget: 'discuss',
      timeline: 'flexible',
      message: '',
      hp_field_name: honeypotFieldName,
      [honeypotFieldName]: '',
    },
    mode: 'onSubmit',
  });

  // Pre-fill the project type. Two sources:
  //  - `?type=` in the URL (a shared or bookmarked link)
  //  - the `contact-prefill` event fired by the service cards
  // Both are validated against the known options — an unknown value used to
  // poison the form state and fail validation on submit.
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const apply = (raw: string | null | undefined) => {
      if (!raw) return;
      if (!Object.keys(projectTypeLabels).includes(raw)) return;
      setValue('projectType', raw as ContactInput['projectType']);
    };

    apply(new URLSearchParams(window.location.search).get('type'));

    const onPrefill = (e: Event) => {
      apply((e as CustomEvent<ContactPrefillDetail>).detail?.type);
    };
    window.addEventListener(CONTACT_PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(CONTACT_PREFILL_EVENT, onPrefill);
  }, [setValue]);

  const onSubmit = async (data: ContactInputWithHoneypot<string>) => {
    setStatus('submitting');
    setErrorMessage(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const body = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        info?: string;
        reason?: string;
      };
      // `res.ok` is true for any 2xx, and the API deliberately answers 202
      // when email is not configured. Treating that as a success told the
      // visitor "Got it — thank you" while the inquiry was only written to
      // the server log and never reached the inbox. A lead-gen form that
      // silently drops leads is worse than an honest error, so the payload
      // is inspected as well as the status code.
      if (!res.ok || body.ok === false) {
        throw new Error(body.error ?? body.info ?? 'Something went wrong.');
      }
      setStatus('success');
      reset();
    } catch (err) {
      setStatus('error');
      setErrorMessage(err instanceof Error ? err.message : 'Unexpected error');
    }
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <GlassCard variant="elevated" spotlight className="p-7 md:p-10">
          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.5, ease: motionTokens.easing.primary }}
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 16 }}
                  className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--accent-1),var(--accent-2))]"
                >
                  <Check size={26} className="text-text-inverse" strokeWidth={2.4} />
                </motion.span>
                <h3 className="display-sm mt-5 text-2xl text-text-primary">Got it — thank you.</h3>
                <p className="mt-3 max-w-md text-text-secondary">
                  I read every message myself and reply within 24 hours. If it&apos;s urgent,
                  ping me on LinkedIn.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="mt-7 text-sm text-text-muted underline-offset-4 hover:underline"
                >
                  Send another
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={(e: FormEvent<HTMLFormElement>) => void handleSubmit(onSubmit)(e)}
                noValidate
                className="grid grid-cols-1 gap-5 md:grid-cols-2"
              >
                <Field
                  id="name"
                  label="Your name"
                  error={errors.name?.message}
                  full
                >
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Ada Lovelace"
                    {...register('name')}
                    className={inputClass(!!errors.name)}
                  />
                </Field>
                <Field
                  id="email"
                  label="Email"
                  error={errors.email?.message}
                  full
                >
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    {...register('email')}
                    className={inputClass(!!errors.email)}
                  />
                </Field>
                <Field
                  id="company"
                  label="Company (optional)"
                  error={errors.company?.message}
                >
                  <input
                    id="company"
                    type="text"
                    autoComplete="organization"
                    placeholder="Acme Inc."
                    {...register('company')}
                    className={inputClass(!!errors.company)}
                  />
                </Field>

                <Field id="projectType" label="Project type" error={errors.projectType?.message}>
                  <select
                    id="projectType"
                    {...register('projectType')}
                    className={inputClass(!!errors.projectType)}
                  >
                    {(Object.keys(projectTypeLabels) as (keyof typeof projectTypeLabels)[]).map(
                      (k) => (
                        <option key={k} value={k}>
                          {projectTypeLabels[k]}
                        </option>
                      ),
                    )}
                  </select>
                </Field>

                <Field id="budget" label="Budget" error={errors.budget?.message}>
                  <select
                    id="budget"
                    {...register('budget')}
                    className={inputClass(!!errors.budget)}
                  >
                    {(Object.keys(budgetLabels) as (keyof typeof budgetLabels)[]).map((k) => (
                      <option key={k} value={k}>
                        {budgetLabels[k]}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field id="timeline" label="Timeline" error={errors.timeline?.message}>
                  <select
                    id="timeline"
                    {...register('timeline')}
                    className={inputClass(!!errors.timeline)}
                  >
                    {(Object.keys(timelineLabels) as (keyof typeof timelineLabels)[]).map((k) => (
                      <option key={k} value={k}>
                        {timelineLabels[k]}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field
                  id="message"
                  label="Tell me about the project"
                  error={errors.message?.message}
                  full
                >
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="What are you building? Any constraints, deadlines, or links to share?"
                    {...register('message')}
                    className={cn(inputClass(!!errors.message), 'min-h-[140px] resize-y')}
                  />
                  <p className="mt-1 flex justify-between text-[11px] text-text-muted">
                    <span>{watch('message')?.length ?? 0} / 4000</span>
                    <span>Plain text only</span>
                  </p>
                </Field>

                {/* Honeypot — hidden from humans, bots fill it */}
                {mounted && (
                  <div className="visually-hidden" aria-hidden>
                    <label htmlFor={honeypotFieldName}>Website</label>
                    <input
                      id={honeypotFieldName}
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      {...(register(honeypotFieldName) as ReturnType<typeof register>)}
                    />
                  </div>
                )}

                <div className="md:col-span-2 flex flex-col items-start gap-4 pt-2 md:flex-row md:items-center md:justify-between">
                  <p className="text-xs text-text-muted">
                    By submitting you agree to be contacted about your inquiry. No newsletters, ever.
                  </p>
                  <div className="flex w-full flex-col gap-3 sm:flex-row md:w-auto">
                    {siteConfig.bookingUrl && (
                      <GlassLinkButton
                        as="a"
                        href={siteConfig.bookingUrl}
                        variant="secondary"
                        size="lg"
                        className="w-full md:w-auto"
                      >
                        <Calendar size={16} /> Book a call
                      </GlassLinkButton>
                    )}
                    <MagneticButton label="Send">
                      <GlassButton
                        type="submit"
                        size="lg"
                        variant="primary"
                        disabled={status === 'submitting'}
                        className="w-full md:w-auto"
                      >
                        {status === 'submitting' ? (
                          <>
                            <Loader2 size={16} className="animate-spin" /> Sending…
                          </>
                        ) : (
                          <>Send inquiry</>
                        )}
                      </GlassButton>
                    </MagneticButton>
                  </div>
                </div>

                {status === 'error' && (
                  <div
                    role="alert"
                    aria-live="assertive"
                    className="md:col-span-2 mt-2 flex items-start gap-2 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300"
                  >
                    <AlertCircle size={16} className="mt-0.5" />
                    <span>
                      {errorMessage ?? 'Could not send. Please try again.'}{' '}
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="underline underline-offset-4 hover:text-red-200"
                      >
                        Email me directly
                      </a>{' '}
                      instead.
                    </span>
                  </div>
                )}
              </motion.form>
            )}
          </AnimatePresence>
        </GlassCard>
      </div>

      <aside className="lg:col-span-5">
        <GlassCard variant="elevated" spotlight className="p-7">
          <p className="mono-caption">Direct lines</p>
          <ul className="mt-4 space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <span className="glass inline-flex h-9 w-9 items-center justify-center rounded-full">
                <Mail size={14} />
              </span>
              <div>
                <p className="text-text-muted">Email</p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-text-primary underline-offset-4 hover:underline"
                >
                  {siteConfig.email}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="glass inline-flex h-9 w-9 items-center justify-center rounded-full">
                <Github size={14} />
              </span>
              <div>
                <p className="text-text-muted">GitHub</p>
                <a
                  href={siteConfig.social.github}
                  className="text-text-primary underline-offset-4 hover:underline"
                  target="_blank"
                  rel="noreferrer"
                >
                  {siteConfig.social.github.replace('https://', '')}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="glass inline-flex h-9 w-9 items-center justify-center rounded-full">
                <Linkedin size={14} />
              </span>
              <div>
                <p className="text-text-muted">LinkedIn</p>
                <a
                  href={siteConfig.social.linkedin}
                  className="text-text-primary underline-offset-4 hover:underline"
                  target="_blank"
                  rel="noreferrer"
                >
                  {siteConfig.social.linkedin.replace('https://', '')}
                </a>
              </div>
            </li>
          </ul>

          <hr className="my-6 border-line" />

          <p className="mono-caption">Promise</p>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary">
            Every inquiry gets a personal reply within{' '}
            <span className="text-text-primary">24 hours</span>. If I&apos;m away I&apos;ll tell you when I&apos;ll be back.
          </p>
        </GlassCard>
      </aside>
    </div>
  );
}

function inputClass(hasError: boolean) {
  return cn(
    'w-full rounded-2xl border bg-[color-mix(in_oklch,var(--glass-bg)_150%,transparent)] px-4 py-3 text-base text-text-primary outline-none transition-colors placeholder:text-text-muted',
    hasError
      ? 'border-red-500/50 focus:border-red-400'
      : 'border-line focus:border-[color-mix(in_oklch,var(--accent-1)_70%,transparent)]',
  );
}

function Field({
  id,
  label,
  children,
  error,
  full = false,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
  error?: string;
  full?: boolean;
}) {
  return (
    <div className={cn('flex flex-col gap-1.5', full && 'md:col-span-2')}>
      <label htmlFor={id} className="mono-caption">
        {label}
      </label>
      {children}
      {error && (
        <p role="alert" className="flex items-center gap-1 text-xs text-red-300">
          <AlertCircle size={11} />
          {error}
        </p>
      )}
    </div>
  );
}