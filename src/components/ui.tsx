/**
 * Shared building blocks: section layout, headings, buttons, cards, hero,
 * CTA band and FAQ accordion. Every page is built from these, so the design
 * system (ivory / forest / sage / sand / citron, Fraunces + DM Sans, calm
 * motion) lives here.
 */
import { ReactNode, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronRight, Plus } from 'lucide-react';
import { Link, ROUTES } from '../router';
import { FaqItem } from '../data/siteContent';
import { SafeImage } from './SafeImage';
import { EASE_CALM, FloatingShape, Parallax, Reveal, SplitHeadline } from './motion';

export const CONTAINER = 'max-w-[1320px] mx-auto px-5 sm:px-8';
export const CARD =
  'bg-white/80 rounded-[28px] border border-[#172B21]/[0.06] shadow-[0_1px_2px_rgba(23,43,33,0.04)]';
export const H2 =
  'font-display text-[clamp(2.1rem,3.8vw,3.4rem)] font-normal tracking-[-0.02em] leading-[1.06] text-[#172B21] headline-balance';
export const BODY = 'text-[15px] sm:text-base leading-[1.75] text-[#556157]';
export const LIME_BUTTON =
  'inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#D9E5A3] hover:bg-[#C9D88A] text-[#172B21] text-sm font-semibold transition-colors duration-200 whitespace-nowrap cursor-pointer shadow-[0_6px_20px_rgba(23,43,33,0.10)]';
export const FOREST_BUTTON =
  'inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#172B21] hover:bg-[#22392C] text-[#F5F3EB] text-sm font-semibold transition-colors duration-200 whitespace-nowrap cursor-pointer';
export const GLASS_BUTTON =
  'inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-white/45 bg-white/10 backdrop-blur-md text-sm font-semibold text-white hover:bg-white hover:text-[#172B21] transition-colors duration-200 whitespace-nowrap';

export type Tone = 'ivory' | 'sand' | 'sage' | 'forest';
const TONE_BG: Record<Tone, string> = {
  ivory: '',
  sand: 'bg-[#E6DDCE]/55',
  sage: 'bg-[#B7C6B2]/35',
  forest: 'bg-[#172B21] text-[#F5F3EB]',
};

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p
      className={`mb-5 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] ${
        light ? 'text-[#D9E5A3]' : 'text-[#5F6B60]'
      }`}
    >
      <span aria-hidden="true" className={`h-px w-8 ${light ? 'bg-[#D9E5A3]/60' : 'bg-[#172B21]/25'}`} />
      {children}
    </p>
  );
}

/** Text + round arrow chip. */
export function ArrowLink({
  to,
  children,
  className = '',
}: {
  to: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      to={to}
      className={`group inline-flex items-center gap-3 text-sm font-semibold text-[#172B21] whitespace-nowrap shrink-0 ${className}`}
    >
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-300 group-hover:bg-[length:100%_1px]">
        {children}
      </span>
      <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#E6DDCE] group-hover:bg-[#D9E5A3] transition-colors duration-200">
        <ArrowUpRight
          className="w-4 h-4 text-[#172B21] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}

export function ArrowButton({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group inline-flex items-center gap-3 text-sm font-semibold text-[#172B21] whitespace-nowrap shrink-0 cursor-pointer"
    >
      <span>{children}</span>
      <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#E6DDCE] group-hover:bg-[#D9E5A3] transition-colors duration-200">
        <ArrowUpRight
          className="w-4 h-4 text-[#172B21] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </span>
    </button>
  );
}

/** Section wrapper: eyebrow, editorial heading, optional intro/action, revealed on scroll. */
export function Section({
  id,
  eyebrow,
  title,
  intro,
  action,
  children,
  tone = 'ivory',
}: {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  action?: ReactNode;
  children?: ReactNode;
  tone?: Tone;
}) {
  const dark = tone === 'forest';
  return (
    <section id={id} className={`scroll-mt-20 py-20 md:py-28 ${TONE_BG[tone]}`}>
      <div className={CONTAINER}>
        <Reveal>
          <Eyebrow light={dark}>{eyebrow}</Eyebrow>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-14">
            <div className="max-w-3xl">
              <h2 className={dark ? H2.replace('text-[#172B21]', 'text-[#F5F3EB]') : H2}>{title}</h2>
              {intro && (
                <div className={`mt-5 max-w-[60ch] ${dark ? 'text-[15px] sm:text-base leading-[1.75] text-[#F5F3EB]/75' : BODY}`}>
                  {intro}
                </div>
              )}
            </div>
            {action && <div className="self-start lg:self-auto">{action}</div>}
          </div>
        </Reveal>
        {children && <Reveal delay={0.1}>{children}</Reveal>}
      </div>
    </section>
  );
}

export interface Crumb {
  name: string;
  path: string;
}

/** Cinematic inner-page hero: slow zoom, parallax, word-by-word headline. */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  image: string;
  imageAlt: string;
  crumbs: Crumb[];
  /** Optional row under the intro, e.g. price and booking buttons. */
  children?: ReactNode;
}) {
  return (
    <section className="relative w-full min-h-[72vh] flex flex-col justify-end overflow-hidden bg-[#10211A] text-white">
      <Parallax className="absolute inset-0" strength={6}>
        <SafeImage
          src={image}
          alt={imageAlt}
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="w-full h-full object-cover object-center animate-calm-zoom"
        />
      </Parallax>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#10211A]/60 via-[#10211A]/25 to-[#10211A]/85"
      />

      <div className={`relative z-10 w-full ${CONTAINER} pt-32 pb-14 md:pb-20`}>
        <motion.nav
          aria-label="Breadcrumb"
          className="mb-7"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-white/75">
            {crumbs.map((crumb, index) => {
              const isLast = index === crumbs.length - 1;
              return (
                <li key={crumb.path} className="inline-flex items-center gap-1.5">
                  {isLast ? (
                    <span aria-current="page" className="text-white">
                      {crumb.name}
                    </span>
                  ) : (
                    <>
                      <Link to={crumb.path} className="hover:text-white hover:underline underline-offset-4">
                        {crumb.name}
                      </Link>
                      <ChevronRight className="w-3 h-3 text-white/50" aria-hidden="true" />
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </motion.nav>

        <motion.p
          className="mb-5 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D9E5A3]"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: EASE_CALM }}
        >
          <span aria-hidden="true" className="h-px w-8 bg-[#D9E5A3]/60" />
          {eyebrow}
        </motion.p>
        <SplitHeadline
          text={title}
          className="font-display font-normal tracking-[-0.025em] leading-[1.02] text-[clamp(2.8rem,6.4vw,5.6rem)] text-white max-w-5xl"
          delay={0.25}
        />
        <motion.p
          className="mt-6 text-base sm:text-lg leading-[1.65] text-white/85 max-w-[56ch]"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.55, ease: EASE_CALM }}
        >
          {intro}
        </motion.p>
        {children && (
          <motion.div
            className="mt-9"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7, ease: EASE_CALM }}
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}

/** Closing booking band used at the end of each page. */
export function CtaBand({
  title,
  text,
  buttonLabel,
  onClick,
  secondary,
}: {
  title: string;
  text: string;
  buttonLabel: string;
  onClick: () => void;
  secondary?: { to: string; label: string };
}) {
  return (
    <section className="pb-20 md:pb-28 pt-4">
      <div className={CONTAINER}>
        <Reveal>
          <div className="relative overflow-hidden rounded-[36px] bg-[#172B21] text-[#F5F3EB] p-8 sm:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
            <FloatingShape className="-top-24 -right-16 w-80 h-80 bg-[#D9E5A3]/15" />
            <FloatingShape className="-bottom-28 left-1/3 w-72 h-72 bg-[#B7C6B2]/15 [animation-delay:-4s]" />
            <div className="relative max-w-2xl">
              <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-normal tracking-[-0.02em] leading-[1.08] headline-balance">
                {title}
              </h2>
              <p className="mt-4 text-[15px] sm:text-base leading-[1.7] text-[#F5F3EB]/75">{text}</p>
            </div>
            <div className="relative flex flex-wrap items-center gap-4 shrink-0">
              <button type="button" onClick={onClick} className={LIME_BUTTON}>
                {buttonLabel}
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
              {secondary && (
                <Link to={secondary.to} className={GLASS_BUTTON}>
                  {secondary.label}
                </Link>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Image teaser card linking to a page. */
export function TeaserCard({
  to,
  label,
  title,
  text,
  image,
  imageAlt,
}: {
  to: string;
  label: string;
  title: string;
  text: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <Link
      to={to}
      className="group relative min-h-[380px] rounded-[28px] overflow-hidden bg-[#172B21] p-7 flex flex-col justify-between text-white"
    >
      <SafeImage
        src={image}
        alt={imageAlt}
        className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-[1.04]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#10211A]/85 via-[#10211A]/15 to-[#10211A]/30" />
      <span className="relative z-10 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85">{label}</span>
      <div className="relative z-10 flex items-end justify-between gap-4">
        <div>
          <h3 className="font-display text-3xl font-normal leading-[1.1] tracking-tight headline-balance">{title}</h3>
          <p className="mt-2 text-sm text-white/80">{text}</p>
        </div>
        <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/15 backdrop-blur-md group-hover:bg-[#D9E5A3] group-hover:text-[#172B21] border border-white/25 transition-colors duration-200 shrink-0">
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

/** Accordion with smooth height animation. */
export function FaqList({ items, idPrefix }: { items: FaqItem[]; idPrefix: string }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#172B21]/10 border-t border-b border-[#172B21]/10">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `${idPrefix}-panel-${index}`;
        return (
          <div key={item.q}>
            <h3>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="w-full flex items-center justify-between gap-6 py-6 text-left group cursor-pointer"
              >
                <span className="font-display text-lg sm:text-xl font-normal text-[#172B21] transition-opacity group-hover:opacity-70">
                  {item.q}
                </span>
                <span
                  className={`inline-flex items-center justify-center w-10 h-10 rounded-full shrink-0 transition-colors duration-300 ${
                    isOpen ? 'bg-[#172B21] text-[#F5F3EB]' : 'bg-[#E6DDCE] text-[#172B21] group-hover:bg-[#DCD1BC]'
                  }`}
                >
                  <Plus
                    className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}
                    aria-hidden="true"
                  />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  key="panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE_CALM }}
                  className="overflow-hidden"
                >
                  <div className="pb-6 pr-14">
                    <p className="text-[15px] leading-[1.75] text-[#556157]">{item.a}</p>
                    {item.link && (
                      <Link
                        to={item.link.to}
                        className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#172B21] underline underline-offset-4 hover:opacity-70"
                      >
                        {item.link.label}
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export const HOME_CRUMB: Crumb = { name: 'Home', path: ROUTES.home };
