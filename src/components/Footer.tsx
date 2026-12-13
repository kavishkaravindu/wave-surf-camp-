import { Link, ROUTES } from '../router';
import { CONTACT } from '../data/siteContent';

interface FooterProps {
  onApplyClick: () => void;
  onReadStoryClick: () => void;
}

const EXPLORE_LINKS = [
  { label: 'Surf Camp', href: ROUTES.camp },
  { label: 'Accommodation', href: ROUTES.accommodation },
  { label: 'Surfing & Levels', href: ROUTES.surfing },
  { label: 'Experiences', href: ROUTES.experiences },
  { label: 'Surf Spots', href: ROUTES.surfSpots },
] as const;

const PLAN_LINKS = [
  { label: 'Dates & Packages', href: ROUTES.packages },
  { label: 'Facilities & Food', href: `${ROUTES.camp}#facilities` },
  { label: 'Gallery', href: ROUTES.gallery },
  { label: 'FAQ', href: ROUTES.faq },
  { label: 'Contact', href: ROUTES.contact },
] as const;

export function Footer({ onApplyClick, onReadStoryClick }: FooterProps) {
  return (
    <footer className="border-t border-black/10 bg-[#E6DDCE]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-14 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-10 pb-12 border-b border-black/10">
          <div className="col-span-2 md:col-span-4">
            <Link
              to={ROUTES.home}
              className="font-brand text-2xl font-bold tracking-tight text-[#172B21]"
            >
              Wave Ceylon
            </Link>
            <p className="mt-3 text-sm text-[#556157] max-w-sm leading-relaxed">
              Small-group 8-day surf camps in Ahangama, Sri Lanka. Daily coached
              sessions, a private 8-bedroom tropical villa, and a community built on
              real ocean time.
            </p>
          </div>

          <div className="md:col-span-2">
            <p className="text-xs font-semibold text-[#172B21] mb-3.5">Explore</p>
            <ul className="space-y-2.5 text-sm text-[#556157]">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="hover:text-[#172B21] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-xs font-semibold text-[#172B21] mb-3.5">Plan</p>
            <ul className="space-y-2.5 text-sm text-[#556157]">
              {PLAN_LINKS.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="hover:text-[#172B21] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-4 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-semibold text-[#172B21] mb-3.5">
                Ahangama Base
              </p>
              <a
                href={CONTACT.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[#556157] leading-relaxed hover:text-[#172B21] transition-colors"
              >
                {CONTACT.address}
              </a>
              <p className="mt-2">
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="text-sm text-[#172B21] font-medium hover:opacity-70 transition-opacity"
                >
                  {CONTACT.email}
                </a>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onApplyClick}
                className="px-5 py-2.5 rounded-full bg-[#D9E5A3] hover:bg-[#C9D88A] text-[#172B21] text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
              >
                Book Now
              </button>
              <button
                type="button"
                onClick={onReadStoryClick}
                className="text-xs font-semibold text-[#172B21] hover:opacity-70 transition-opacity cursor-pointer"
              >
                Our Story &amp; Coaches
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#5F6B60]">
          <p>© {new Date().getFullYear()} Wavy Ceylon Surf Camp. All rights reserved.</p>
          <p>Sri Lanka, Ahangama · All Skill Levels</p>
        </div>
      </div>
    </footer>
  );
}
