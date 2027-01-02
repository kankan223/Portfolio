import { useRef, useState, type CSSProperties, type ChangeEvent, type FormEvent } from 'react';
import { AlertCircle, ArrowUpRight, CheckCircle2, Mail, Send } from 'lucide-react';
import { Cloud } from '../components/Clouds';
import { ParticleCanvas } from '../components/ParticleCanvas';
import { SceneLabel } from '../components/SceneLabel';
import { ScenePhoto } from '../components/ScenePhoto';
import { Comet } from '../components/SkyEvents';
import { SocialIcon } from '../components/SocialIcon';
import { profile, socialLinks } from '../data/portfolio';

type Status = 'idle' | 'sending' | 'sent' | 'mailto' | 'error';

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_FORM_ENDPOINT?.trim();
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const EMPTY_FIELDS = { name: '', email: '', subject: '', message: '' };

export function ContactScene() {
  const [fields, setFields] = useState(EMPTY_FIELDS);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [burst, setBurst] = useState(0);
  const formRef = useRef<HTMLFormElement>(null);

  const update = (key: keyof typeof EMPTY_FIELDS) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = event.target.value;
    setFields((current) => ({ ...current, [key]: value }));
    if (key !== 'subject') setErrors((current) => ({ ...current, [key]: undefined }));
    if (status !== 'idle' && status !== 'sending') {
      setStatus('idle');
      setStatusMessage('');
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: FieldErrors = {};
    if (fields.name.trim().length < 2) nextErrors.name = 'Please add your name.';
    if (!EMAIL_PATTERN.test(fields.email.trim())) nextErrors.email = 'Please add a valid email address.';
    if (fields.message.trim().length < 10) nextErrors.message = 'Please write a message of at least 10 characters.';
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus('error');
      setStatusMessage('Please fix the highlighted fields and try again.');
      const firstInvalid = (['name', 'email', 'message'] as const).find((key) => nextErrors[key]);
      if (firstInvalid) {
        formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      }
      return;
    }

    const payload = {
      name: fields.name.trim(),
      email: fields.email.trim(),
      subject: fields.subject.trim() || 'Hello from your portfolio',
      message: fields.message.trim(),
    };
    const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(
      `${payload.message}\n\n— ${payload.name} (${payload.email})`,
    )}`;

    if (!CONTACT_ENDPOINT) {
      window.location.href = mailtoHref;
      setStatus('mailto');
      setStatusMessage(
        `Your email app should open with the message ready to send. If nothing happens, write to ${profile.email} directly.`,
      );
      return;
    }

    setStatus('sending');
    setStatusMessage('');
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
      setStatus('sent');
      setStatusMessage('Thank you — your message is on its way. I will reply as soon as I can.');
      setFields(EMPTY_FIELDS);
      setBurst((current) => current + 1);
    } catch {
      setStatus('error');
      setStatusMessage(`The message could not be sent right now. Please email ${profile.email} directly.`);
    }
  };

  const statusIcon =
    status === 'sent' || status === 'mailto' ? (
      <CheckCircle2 size={17} aria-hidden="true" />
    ) : status === 'error' ? (
      <AlertCircle size={17} aria-hidden="true" />
    ) : null;

  return (
    <section id="contact" className="scene contact" data-scene="contact" data-nav="contact" aria-labelledby="contact-title">
      <div className="contact__bg" aria-hidden="true">
        <ScenePhoto src="./images/scenes/contact.webp" className="contact__photo" position="50% 44%" />
        <div className="contact__stars">
          <ParticleCanvas variant="stars" density={0.8} />
        </div>
        <div className="contact__afterglow" />
        <Cloud tone="dusk" className="contact-cloud contact-cloud--a" />
        <Cloud tone="warm" className="contact-cloud contact-cloud--b" puff />
        <Cloud tone="dusk" className="contact-cloud contact-cloud--c" />
        <Cloud tone="night" className="contact-cloud contact-cloud--d" />
        <Comet top="12%" rise="20vw" duration={14} delay={1.2} />

        <div className="contact__landscape">
          <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice">
            <defs>
              <linearGradient id="ct-far" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8f6aa8" />
                <stop offset="100%" stopColor="#3a3a7e" />
              </linearGradient>
              <linearGradient id="ct-mid" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4b3f86" />
                <stop offset="100%" stopColor="#1d2358" />
              </linearGradient>
              <linearGradient id="ct-near" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1a1f4c" />
                <stop offset="100%" stopColor="#070b1f" />
              </linearGradient>
              <linearGradient id="ct-rim" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffc68a" stopOpacity="0.9" />
                <stop offset="55%" stopColor="#ff8f9c" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#ff8f9c" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="ct-rail" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffd9ad" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#ffd9ad" stopOpacity="0.1" />
              </linearGradient>
            </defs>

            <circle cx="800" cy="600" r="230" fill="#ffc68a" opacity="0.16" />
            <circle cx="800" cy="600" r="90" fill="#ffd9b0" opacity="0.42" />

            <path d="M0 560 120 498l96 28 130-92 104 62 92-34 128 78 110-58 100 44 140-96 110 64 116-72 124 86 112-30 128 54v170H0Z" fill="url(#ct-far)" opacity="0.88" />
            <path d="M4 566 150 500l60 26 136-70 92 50 84-20 128 68 130-44 88 34 132-74 106 52 96-44 120 66 110-28 120 48-140-24-104 22-110-38-110 38-134-44-96 40-122-46-118 30-118-44-84 22-108-36-118 42-124-28Z" fill="url(#ct-rim)" opacity="0.8" />
            <path d="M0 654 110 602l96 34 130-58 100 48 92-20 124 52 108-40 120 48 100-58 116 54 104-34 126 28 108-40 166 60v82H0Z" fill="url(#ct-mid)" />
            <path d="M0 748c180-32 320-24 500-2 200 24 360-18 560-16 200 2 350 8 540-10v180H0Z" fill="url(#ct-near)" />

            {/* rail line running to the horizon */}
            <g className="contact__rails">
              <path d="M742 606 470 900M858 606 1130 900" fill="none" stroke="url(#ct-rail)" strokeWidth="3" />
              <path d="M742 606 470 900M858 606 1130 900" fill="none" stroke="#ffd9ad" strokeWidth="9" opacity="0.12" />
              {Array.from({ length: 11 }, (_, i) => {
                const t = i / 10;
                const y = 624 + t * t * 276;
                const spread = 60 + t * 270;
                return <line key={i} x1={800 - spread} y1={y} x2={800 + spread} y2={y} stroke="#ffd9ad" strokeOpacity={0.12 + t * 0.3} strokeWidth={1.4 + t * 3} />;
              })}
            </g>

            {/* first lights on the near hills */}
            <g fill="#ffdca8">
              <circle cx="236" cy="806" r="2.2" /><circle cx="262" cy="812" r="1.6" /><circle cx="1290" cy="800" r="2" />
              <circle cx="1322" cy="808" r="1.6" /><circle cx="1362" cy="796" r="1.8" /><circle cx="380" cy="822" r="1.6" />
            </g>
          </svg>
        </div>

        <div className="contact__motes">
          <ParticleCanvas variant="embers" density={0.55} />
        </div>
      </div>

      <div className="container contact__content">
        <header className="contact__header">
          <div data-reveal="left">
            <SceneLabel number="10">The final destination</SceneLabel>
          </div>
          <h2 id="contact-title" className="contact__title" data-reveal="lines">
            Every journey leads to a <em>new possibility.</em>
          </h2>
          <p className="contact__lede" data-reveal="fade">
            Have an interesting idea, project or research opportunity? Let&apos;s connect.
          </p>
        </header>

        <div className="contact__layout">
          <div className="contact__details" data-reveal="left">
            <a className="contact__email" href={`mailto:${profile.email}`}>
              <span className="contact__email-icon" aria-hidden="true">
                <Mail size={20} strokeWidth={1.7} />
              </span>
              <span className="contact__email-text">
                <small>Email me directly</small>
                <strong>{profile.email}</strong>
              </span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>

            <ul className="contact__socials" aria-label="Social links">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                  >
                    <span className="contact__social-icon">
                      <SocialIcon icon={link.icon} size={17} />
                    </span>
                    <span className="contact__social-text">
                      <strong>{link.label}</strong>
                      <small>{link.handle}</small>
                    </span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>

            <p className="contact__where">
              <span aria-hidden="true">◈</span> Assam, India · NIT Silchar · Class of 2029
            </p>
          </div>

          <form ref={formRef} className="contact__form" onSubmit={handleSubmit} noValidate aria-label="Contact form" data-reveal="right">
            <div className="contact__row">
              <div className="field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={fields.name}
                  onChange={update('name')}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  required
                />
                {errors.name && (
                  <p id="contact-name-error" className="field__error">
                    {errors.name}
                  </p>
                )}
              </div>
              <div className="field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  value={fields.email}
                  onChange={update('email')}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  required
                />
                {errors.email && (
                  <p id="contact-email-error" className="field__error">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="field">
              <label htmlFor="contact-subject">
                Subject <span>(optional)</span>
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={fields.subject}
                onChange={update('subject')}
                placeholder="Project, idea or research opportunity"
              />
            </div>

            <div className="field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={fields.message}
                onChange={update('message')}
                placeholder="Tell me a little about it…"
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                required
              />
              {errors.message && (
                <p id="contact-message-error" className="field__error">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="contact__submit">
              <button type="submit" className="button button--primary contact__cta" disabled={status === 'sending'}>
                <span>{status === 'sending' ? 'Sending…' : "Let's build something meaningful"}</span>
                <Send size={17} aria-hidden="true" />
              </button>
              {burst > 0 && (
                <span className="contact__burst" key={burst} aria-hidden="true">
                  {Array.from({ length: 16 }, (_, index) => (
                    <i key={index} style={{ '--i': index } as CSSProperties} />
                  ))}
                </span>
              )}
            </div>

            {statusMessage && (
              <p className={`contact__status contact__status--${status}`} role="status" aria-live="polite">
                {statusIcon}
                <span>{statusMessage}</span>
              </p>
            )}

            <p className="contact__form-note">
              {CONTACT_ENDPOINT
                ? 'Messages are delivered through a form relay service. Your details are only used to reply.'
                : 'No form relay is configured yet, so the button opens your email app with the message ready to send. Set VITE_CONTACT_FORM_ENDPOINT to send directly from the page.'}
            </p>
          </form>
        </div>

        <p className="contact__closing" data-reveal="fade">
          <span className="contact__closing-line" aria-hidden="true" />
          Until our paths cross again…
          <span className="contact__closing-line" aria-hidden="true" />
        </p>
      </div>
    </section>
  );
}
