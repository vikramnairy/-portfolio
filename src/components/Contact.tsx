import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { ArrowUpRight, Check, CircleAlert, Copy, Mail, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useCopyToClipboard } from '../hooks/useCopyToClipboard';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { Reveal } from './ui/Reveal';
import { SectionHeader } from './ui/SectionHeader';
import './Contact.css';

/**
 * Optional form backend (for example a Formspree endpoint) supplied at build time.
 * When it is not set, the form opens the visitor's email app with the message pre-filled.
 */
const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT?.trim() || undefined;

type Field = 'name' | 'email' | 'subject' | 'message';
type FormValues = Record<Field, string>;
type FormErrors = Partial<Record<Field, string>>;
type Status =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'sent' }
  | { kind: 'mailto' }
  | { kind: 'error'; message: string };

const EMPTY: FormValues = { name: '', email: '', subject: '', message: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MESSAGE_MAX = 1500;

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Please enter a valid email address.';
  if (values.message.trim().length < 10) errors.message = 'Please write a message of at least 10 characters.';
  return errors;
}

function buildMailto(values: FormValues): string {
  const subject = values.subject.trim() || `Portfolio enquiry from ${values.name.trim()}`;
  const body = `${values.message.trim()}\n\n— ${values.name.trim()}\n${values.email.trim()}`;
  return `mailto:${PERSONAL_INFO.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function Contact() {
  const [values, setValues] = useState<FormValues>(EMPTY);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const [honeypot, setHoneypot] = useState('');
  const { state: copyState, copy } = useCopyToClipboard();

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = e.target.name as Field;
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (errors[field]) setErrors((err) => ({ ...err, [field]: undefined }));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const firstInvalid = (Object.keys(found) as Field[])[0];
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }

    if (!CONTACT_ENDPOINT) {
      window.location.href = buildMailto(values);
      setStatus({ kind: 'mailto' });
      return;
    }

    if (honeypot) return; // bot submission
    setStatus({ kind: 'sending' });
    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      });
      if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
      setStatus({ kind: 'sent' });
      setValues(EMPTY);
    } catch {
      setStatus({
        kind: 'error',
        message: 'The message could not be sent. You can try again, or email me directly using the address on this page.',
      });
    }
  };

  const fieldProps = (field: Field) => ({
    id: `contact-${field}`,
    name: field,
    value: values[field],
    onChange,
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `contact-${field}-error` : undefined,
  });

  const fieldError = (field: Field) =>
    errors[field] && (
      <p className="field__error" id={`contact-${field}-error`}>
        {errors[field]}
      </p>
    );

  return (
    <section id="contact" className="section on-olive" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeader
          index="07"
          label="Contact"
          titleId="contact-title"
          title={
            <>
              Let's Create Something <em>Meaningful.</em>
            </>
          }
          lead="Whether it's a software engineering role, a product idea or a conversation about building software, I'd be glad to hear from you. Email is the fastest way to reach me."
        />

        <div className="contact">
          <Reveal className="contact__channels">
            <div className="channel channel--email">
              <Mail size={18} className="channel__icon" aria-hidden="true" />
              <div className="channel__body">
                <p className="channel__label mono">Email</p>
                <a className="channel__value channel__value--email" href={`mailto:${PERSONAL_INFO.contact.email}`}>
                  {/* Allow a line break only after the @ on very narrow screens. */}
                  {PERSONAL_INFO.contact.email.split('@')[0]}@<wbr />
                  {PERSONAL_INFO.contact.email.split('@')[1]}
                </a>
              </div>
              <button
                type="button"
                className="icon-link"
                onClick={() => copy(PERSONAL_INFO.contact.email)}
                aria-label="Copy email address"
              >
                {copyState === 'copied' ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
              </button>
              <span className="channel__copy-status mono" role="status">
                {copyState === 'copied' && 'Copied to clipboard'}
                {copyState === 'failed' && 'Copy failed. Select the address instead.'}
              </span>
            </div>

            <a className="channel" href={PERSONAL_INFO.contact.github} target="_blank" rel="noopener noreferrer">
              <span className="channel__icon">
                <GithubIcon />
              </span>
              <div className="channel__body">
                <p className="channel__label mono">GitHub</p>
                <p className="channel__value">@{PERSONAL_INFO.contact.githubHandle}</p>
              </div>
              <ArrowUpRight size={17} className="channel__arrow" aria-hidden="true" />
              <span className="sr-only">(opens in new tab)</span>
            </a>

            <a className="channel" href={PERSONAL_INFO.contact.linkedin} target="_blank" rel="noopener noreferrer">
              <span className="channel__icon">
                <LinkedinIcon />
              </span>
              <div className="channel__body">
                <p className="channel__label mono">LinkedIn</p>
                <p className="channel__value">in/{PERSONAL_INFO.contact.linkedinHandle}</p>
              </div>
              <ArrowUpRight size={17} className="channel__arrow" aria-hidden="true" />
              <span className="sr-only">(opens in new tab)</span>
            </a>
          </Reveal>

          <Reveal className="contact__form-wrap" delay={0.08}>
            <form className="contact-form" onSubmit={onSubmit} noValidate aria-describedby="contact-form-note">
              <div className="contact-form__row">
                <div className="field">
                  <label htmlFor="contact-name">Name</label>
                  <input type="text" autoComplete="name" maxLength={100} required {...fieldProps('name')} />
                  {fieldError('name')}
                </div>
                <div className="field">
                  <label htmlFor="contact-email">Email</label>
                  <input type="email" autoComplete="email" maxLength={254} required {...fieldProps('email')} />
                  {fieldError('email')}
                </div>
              </div>

              <div className="field">
                <label htmlFor="contact-subject">
                  Subject <span className="field__optional">(optional)</span>
                </label>
                <input type="text" maxLength={150} {...fieldProps('subject')} />
              </div>

              <div className="field">
                <label htmlFor="contact-message">Message</label>
                <textarea rows={5} maxLength={MESSAGE_MAX} required {...fieldProps('message')} />
                <div className="field__meta">
                  {fieldError('message')}
                  <span className="field__count mono" aria-hidden="true">
                    {values.message.length}/{MESSAGE_MAX}
                  </span>
                </div>
              </div>

              {CONTACT_ENDPOINT && (
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="contact-website">Leave this field empty</label>
                  <input
                    id="contact-website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>
              )}

              <button type="submit" className="btn btn--primary contact-form__submit" disabled={status.kind === 'sending'}>
                {status.kind === 'sending' ? 'Sending…' : CONTACT_ENDPOINT ? 'Send message' : 'Open in email app'}
                <Send size={16} aria-hidden="true" />
              </button>

              <p className="contact-form__note" id="contact-form-note">
                {CONTACT_ENDPOINT
                  ? 'Your message is sent to my inbox.'
                  : 'This opens your email app with the message filled in. Nothing is sent until you press send there.'}
              </p>

              <div role="status" aria-live="polite" className="contact-form__status-wrap">
                {status.kind === 'sent' && (
                  <p className="contact-form__status contact-form__status--ok">
                    <Check size={16} aria-hidden="true" /> Message sent. I'll reply by email.
                  </p>
                )}
                {status.kind === 'mailto' && (
                  <p className="contact-form__status">
                    <Mail size={16} aria-hidden="true" />
                    <span>
                      Your email app should now be open with the message ready. If nothing opened, email{' '}
                      <a className="text-link" href={`mailto:${PERSONAL_INFO.contact.email}`}>
                        {PERSONAL_INFO.contact.email}
                      </a>{' '}
                      directly.
                    </span>
                  </p>
                )}
                {status.kind === 'error' && (
                  <p className="contact-form__status contact-form__status--error">
                    <CircleAlert size={16} aria-hidden="true" /> {status.message}
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
