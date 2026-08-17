import { useState } from 'react';
import MaskedHeading from './MaskedHeading';
import ScrollReveal from './ScrollReveal';
import MagneticButton from './MagneticButton';
import { BRAND, CONTACT } from '../data/site';

const EMPTY = { name: '', email: '', phone: '', message: '' };

const FIELDS = [
  { name: 'name', label: 'Full name', type: 'text', autoComplete: 'name', required: true },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', required: true },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel', required: false },
];

/**
 * The form has no server behind it, so rather than faking a success state it
 * hands the composed enquiry to the visitor's mail client. Wire `onSubmit` to a
 * real endpoint and that fallback disappears.
 */
export default function Contact({ reducedMotion, hasPointer, onSubmit }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);

  const update = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
  };

  const validate = () => {
    const next = {};
    if (!values.name.trim()) next.name = 'Add your name so we know who to reply to.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = 'Check the email address — we reply there.';
    if (values.message.trim().length < 10) next.message = 'A sentence or two about the property helps.';
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus(null);
      return;
    }

    if (onSubmit) {
      onSubmit(values);
      setStatus('Sent. We reply within one business day.');
      setValues(EMPTY);
      return;
    }

    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      values.phone ? `Phone: ${values.phone}` : null,
      '',
      values.message,
    ]
      .filter(Boolean)
      .join('\n');

    window.location.href = `mailto:${BRAND.email}?subject=${encodeURIComponent(
      `Enquiry — ${values.name}`
    )}&body=${encodeURIComponent(body)}`;

    setStatus(`Opening your email app. If nothing happens, write to ${BRAND.email}.`);
  };

  return (
    <section id="contact" className="section section--light contact">
      <div className="shell">
        <ScrollReveal className="section-index">
          <span className="label label--accent rise">{CONTACT.index}</span>
          <span className="label rise" style={{ '--i': 1 }}>
            {CONTACT.label}
          </span>
          <span className="section-index__rule" />
        </ScrollReveal>

        <div className="contact__grid">
          <ScrollReveal className="contact__intro">
            <MaskedHeading lines={CONTACT.heading} as="h2" className="display" />
            <p className="lede rise" style={{ '--i': 2 }}>
              {CONTACT.intro}
            </p>

            <div className="contact__details rise" style={{ '--i': 3 }}>
              <div>
                <p className="label">Studio</p>
                <p>{BRAND.address}</p>
              </div>
              <div>
                <p className="label">Email</p>
                <a href={`mailto:${BRAND.email}`} data-cursor="Email">
                  {BRAND.email}
                </a>
              </div>
              <div>
                <p className="label">Phone</p>
                {BRAND.phones.map((p) => (
                  <a key={p.href} href={`tel:${p.href}`} data-cursor="Call">
                    {p.display}
                  </a>
                ))}
              </div>
              <div>
                <p className="label">Follow</p>
                <div className="contact__socials">
                  {BRAND.socials.map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal className="contact__form-wrap" threshold={0.1}>
            <form className="contact-form rise" onSubmit={handleSubmit} noValidate>
              {FIELDS.map((field) => (
                <div key={field.name} className={`field ${errors[field.name] ? 'has-error' : ''}`}>
                  <label htmlFor={`f-${field.name}`} className="label">
                    {field.label}
                    {!field.required && <em> — optional</em>}
                  </label>
                  <input
                    id={`f-${field.name}`}
                    name={field.name}
                    type={field.type}
                    autoComplete={field.autoComplete}
                    value={values[field.name]}
                    onChange={update(field.name)}
                    aria-invalid={Boolean(errors[field.name])}
                    aria-describedby={errors[field.name] ? `e-${field.name}` : undefined}
                  />
                  <span className="field__line" aria-hidden="true" />
                  {errors[field.name] && (
                    <p id={`e-${field.name}`} className="field__error">
                      {errors[field.name]}
                    </p>
                  )}
                </div>
              ))}

              <div className={`field ${errors.message ? 'has-error' : ''}`}>
                <label htmlFor="f-message" className="label">
                  What are you working on?
                </label>
                <textarea
                  id="f-message"
                  name="message"
                  rows={4}
                  value={values.message}
                  onChange={update('message')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'e-message' : undefined}
                />
                <span className="field__line" aria-hidden="true" />
                {errors.message && (
                  <p id="e-message" className="field__error">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="contact-form__foot">
                <MagneticButton
                  type="submit"
                  className="btn-primary"
                  enabled={hasPointer && !reducedMotion}
                  data-cursor="Send"
                >
                  Send enquiry
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" aria-hidden="true">
                    <path
                      d="M4 12h15M13 6l6 6-6 6"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </MagneticButton>

                <p className="contact-form__status" role="status">
                  {status}
                </p>
              </div>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
