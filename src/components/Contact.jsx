import { useState } from 'react';
import { Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeading from './SectionHeading';
import SocialLinks from './SocialLinks';

const INITIAL_FORM = {
  name: '',
  email: '',
  message: '',
};

export default function Contact({ onNotify }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { ref, isVisible } = useScrollReveal();

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      onNotify?.('Email address copied to clipboard.', 'success');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      onNotify?.(`Email: ${PERSONAL_INFO.email}`);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${formData.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\nMessage:\n${formData.message.trim()}`
    );

    // Opens the visitor's default email client with pre-filled details
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;

    setSubmitted(true);
    setFormData(INITIAL_FORM);
    onNotify?.(
      'Message prepared! Your default mail app was prompted to send it.',
      'success'
    );
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Connect"
          subtitle="Have a project idea, internship opportunity, or technical question? Feel free to reach out."
        />

        <div
          ref={ref}
          className={`reveal ${isVisible ? 'is-visible' : ''} grid grid-cols-1 lg:grid-cols-12 gap-8 items-start`}
        >
          {/* Contact Details Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-white">
                  Direct Contact
                </h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                  I am always open to discussing software development projects, Java/DSA collaborations, and learning opportunities.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-navy-950/70 p-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-300 border border-indigo-400/20">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-slate-400">Email</div>
                      <a
                        href={`mailto:${PERSONAL_INFO.email}`}
                        className="block truncate text-sm font-semibold text-white hover:text-indigo-300 transition-colors"
                      >
                        {PERSONAL_INFO.email}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-indigo-400/40 hover:bg-indigo-500/20"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-navy-950/70 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-300 border border-sky-400/20">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Location</div>
                    <div className="text-sm font-semibold text-white">
                      {PERSONAL_INFO.location}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-white/[0.08]">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400 mb-3">
                  Profiles
                </p>
                <SocialLinks onNotify={onNotify} showLabels />
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={`w-full rounded-xl border bg-navy-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:ring-2 ${
                      errors.name
                        ? 'border-rose-400/60 focus:border-rose-400 focus:ring-rose-400/25'
                        : 'border-white/10 focus:border-indigo-400 focus:ring-indigo-400/25'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`w-full rounded-xl border bg-navy-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:ring-2 ${
                      errors.email
                        ? 'border-rose-400/60 focus:border-rose-400 focus:ring-rose-400/25'
                        : 'border-white/10 focus:border-indigo-400 focus:ring-indigo-400/25'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className={`w-full rounded-xl border bg-navy-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition resize-y focus:ring-2 ${
                    errors.message
                      ? 'border-rose-400/60 focus:border-rose-400 focus:ring-rose-400/25'
                      : 'border-white/10 focus:border-indigo-400 focus:ring-indigo-400/25'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                )}
              </div>

              {submitted && (
                <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-xs sm:text-sm text-emerald-200">
                  Thank you for reaching out! If your email client did not open automatically, feel free to email directly at{' '}
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="font-semibold underline hover:text-white"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                  .
                </div>
              )}

              <div className="flex items-center justify-between gap-4 pt-1">
                <p className="text-xs text-slate-500">
                  Opens your email client addressed to {PERSONAL_INFO.email}
                </p>
                <button type="submit" className="btn-primary shrink-0">
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
