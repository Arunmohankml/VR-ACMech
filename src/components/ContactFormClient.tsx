'use client';

import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, Send } from 'lucide-react';
import { getWhatsAppUrl } from '../config/business';
import { AC_SERVICES } from '../data/services';
import { WhatsAppIcon } from './WhatsAppIcon';

export function ContactFormClient() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get('service') || '';
  const initialArea = searchParams.get('area') || '';

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedService, setSelectedService] = useState(initialService);
  const [message, setMessage] = useState(() =>
    initialArea ? `Area in Chennai: ${initialArea}. ` : ''
  );
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');

    const cleanName = name.trim();
    const cleanPhone = phone.replace(/\s+/g, '').trim();

    if (!cleanName) {
      setError('Please enter your name so we know how to address you.');
      return;
    }
    if (!cleanPhone || cleanPhone.length < 8) {
      setError('Please enter a valid phone number so we can call you back.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          phone: phone.trim(),
          email: email.trim(),
          service: selectedService || 'General AC Enquiry',
          locality: initialArea,
          message: message.trim(),
        }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setError(data.error || 'Could not save your enquiry. Please try calling or WhatsApp.');
        return;
      }
      setSubmitted(true);
    } catch {
      setError('Network issue while sending enquiry. Please call us directly or use WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  }

  const whatsappPrefilled = getWhatsAppUrl(
    `Hello VR AC Technicians,${name ? ` my name is ${name}.` : ''}${
      selectedService ? ` I need help with: ${selectedService}.` : ''
    }${message ? ` Details: ${message}` : ' Please call me back.'}`
  );

  return (
    <div className="site-panel p-6 sm:p-8">
      <h2 id="contact-form-heading" className="text-2xl font-bold text-navy-dark">
        Request a Call Back
      </h2>
      <p className="mt-1.5 text-base text-slate-600">
        Enter your name and phone number below, and we will contact you.
      </p>

      {submitted ? (
        <div
          role="status"
          className="mt-6 rounded border border-emerald-300 bg-emerald-50 p-6 text-emerald-950"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-6 w-6 shrink-0 text-whatsapp"
              strokeWidth={2}
              aria-hidden="true"
            />
            <div>
              <h3 className="text-lg font-bold">Thank you, {name}!</h3>
              <p className="mt-1.5 text-base leading-relaxed">
                Your enquiry has been saved for our Chennai team. You can also send a quick copy
                via WhatsApp if you would like an immediate chat.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={whatsappPrefilled}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-btn-whatsapp"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Send via WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setPhone('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="site-btn-outline"
                >
                  Send Another Enquiry
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          {error && (
            <div
              role="alert"
              className="rounded border border-red-300 bg-red-50 px-4 py-3 text-base font-medium text-red-800"
            >
              {error}
            </div>
          )}

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-base font-semibold text-navy-dark"
              >
                Your Name <span className="text-warm">*</span>
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="site-input"
              />
            </div>

            <div>
              <label
                htmlFor="contact-phone"
                className="mb-1.5 block text-base font-semibold text-navy-dark"
              >
                Phone Number <span className="text-warm">*</span>
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 98XXX XXXXX"
                className="site-input"
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block text-base font-semibold text-navy-dark"
              >
                Email Address (Optional)
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="site-input"
              />
            </div>

            <div>
              <label
                htmlFor="contact-service"
                className="mb-1.5 block text-base font-semibold text-navy-dark"
              >
                Service Needed (Optional)
              </label>
              <select
                id="contact-service"
                name="service"
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="site-input"
              >
                <option value="">General AC Enquiry</option>
                {AC_SERVICES.map((svc) => (
                  <option key={svc.id} value={svc.title}>
                    {svc.title}
                  </option>
                ))}
                <option value="AC Not Working">AC Not Working</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-1.5 block text-base font-semibold text-navy-dark"
            >
              Message / Chennai Locality
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share your area in Chennai and briefly describe the AC work needed."
              className="site-input !min-h-[120px]"
            />
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="submit"
              disabled={submitting}
              className="site-btn-primary flex-1 disabled:opacity-60 sm:flex-initial"
            >
              <Send className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              <span>{submitting ? 'Submitting...' : 'Submit Enquiry'}</span>
            </button>
            <a
              href={whatsappPrefilled}
              target="_blank"
              rel="noopener noreferrer"
              className="site-btn-whatsapp flex-1 sm:flex-initial"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Send via WhatsApp</span>
            </a>
          </div>
        </form>
      )}
    </div>
  );
}
