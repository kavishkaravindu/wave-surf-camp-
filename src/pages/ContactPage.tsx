import { FormEvent, useState } from 'react';
import { Mail, MapPin, Send } from 'lucide-react';
import { useCamp } from '../campContext';
import { CAMP_IMAGES } from '../data/campData';
import { CONTACT, HOME_FAQ } from '../data/siteContent';
import { ROUTES } from '../router';
import { usePageMeta } from '../seo';
import { Reveal } from '../components/motion';
import { ArrowLink, BODY, CARD, CONTAINER, FaqList, FOREST_BUTTON, H2, HOME_CRUMB, PageHero, Section } from '../components/ui';

const INPUT =
  'mt-2 w-full rounded-2xl border border-[#172B21]/15 bg-white px-4 py-3 text-sm text-[#172B21] placeholder:text-[#9AA597] focus:border-[#172B21] focus:outline-none transition-colors';

/**
 * Contact page. There is no backend, so the form prepares an email in the
 * visitor's own mail app (mailto) addressed to the camp; nothing is sent
 * from this site and the copy says so.
 */
export function ContactPage() {
  const camp = useCamp();
  const crumbs = [HOME_CRUMB, { name: 'Contact', path: ROUTES.contact }];

  usePageMeta({
    title: 'Contact Wavy Ceylon Surf Camp — Ahangama, Sri Lanka',
    description: `Questions about dates, rooms or surf levels? Email ${CONTACT.email} or find us at ${CONTACT.address}.`,
    path: ROUTES.contact,
    breadcrumbs: crumbs,
  });

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Dates & availability');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [prepared, setPrepared] = useState(false);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !/^\S+@\S+\.\S+$/.test(email) || !message.trim()) {
      setError('Please add your name, a valid email address and a message.');
      return;
    }
    setError('');
    const subject = `Enquiry: ${topic} (${name.trim()})`;
    const body = `${message.trim()}\n\n${name.trim()}\n${email.trim()}`;
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setPrepared(true);
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Say hello"
        intro="Questions about dates, rooms or which level fits you? Our team in Ahangama replies by email."
        image={CAMP_IMAGES.villaExterior}
        imageAlt="Villa infinity pool surrounded by coconut palms in Ahangama"
        crumbs={crumbs}
      />

      <section className="py-20 md:py-28">
        <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16`}>
          <Reveal className="lg:col-span-5">
            <h2 className={H2}>
              Talk to the <span className="italic text-[#8A9A86]">camp team</span>
            </h2>
            <p className={`mt-5 ${BODY}`}>
              Ready to book? Start an application and our team will confirm your dates, room and level. For anything else, write to us here.
            </p>
            <ul className="mt-8 space-y-4">
              <li className={`${CARD} p-5 flex items-start gap-4`}>
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#B7C6B2]/40 shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs text-[#6F7A6F]">Email</p>
                  <a href={`mailto:${CONTACT.email}`} className="font-medium text-[#172B21] hover:underline underline-offset-4">
                    {CONTACT.email}
                  </a>
                </div>
              </li>
              <li className={`${CARD} p-5 flex items-start gap-4`}>
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#B7C6B2]/40 shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs text-[#6F7A6F]">Villa address</p>
                  <a
                    href={CONTACT.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#172B21] hover:underline underline-offset-4"
                  >
                    {CONTACT.address}
                  </a>
                </div>
              </li>
            </ul>
            <button type="button" onClick={() => camp.openBooking()} className={`${FOREST_BUTTON} mt-8`}>
              Start a booking application
            </button>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.1}>
            <form onSubmit={onSubmit} noValidate className={`${CARD} bg-white p-7 sm:p-10`} aria-describedby="contact-note">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="block text-sm font-medium text-[#172B21]">
                  Your name
                  <input className={INPUT} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
                </label>
                <label className="block text-sm font-medium text-[#172B21]">
                  Email
                  <input
                    className={INPUT}
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    required
                  />
                </label>
              </div>
              <label className="mt-5 block text-sm font-medium text-[#172B21]">
                Topic
                <select className={INPUT} value={topic} onChange={(e) => setTopic(e.target.value)}>
                  {['Dates & availability', 'Rooms', 'Surf level & coaching', 'Travel & transfers', 'Something else'].map(
                    (option) => (
                      <option key={option}>{option}</option>
                    ),
                  )}
                </select>
              </label>
              <label className="mt-5 block text-sm font-medium text-[#172B21]">
                Message
                <textarea
                  className={`${INPUT} min-h-[160px] resize-y`}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </label>
              {error && (
                <p role="alert" className="mt-4 text-sm text-[#9B3B2E]">
                  {error}
                </p>
              )}
              {prepared && !error && (
                <p role="status" className="mt-4 text-sm text-[#455247]">
                  Your email app should now open with the message ready to send. If it didn’t, email us directly at{' '}
                  {CONTACT.email}.
                </p>
              )}
              <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p id="contact-note" className="text-xs text-[#6F7A6F] max-w-[36ch]">
                  This opens your own email app with your message filled in. Nothing is sent until you press send there.
                </p>
                <button type="submit" className={FOREST_BUTTON}>
                  Prepare email
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </section>

      <Section tone="sand" eyebrow="Quick answers" title="Before you write" action={<ArrowLink to={ROUTES.faq}>All questions</ArrowLink>}>
        <FaqList items={HOME_FAQ} idPrefix="contact-faq" />
      </Section>
    </>
  );
}
