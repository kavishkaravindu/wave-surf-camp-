import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { EASE_CALM } from './motion';
import { Link, ROUTES, usePathname } from '../router';

interface NavbarProps {
  onApplyClick: () => void;
}

const PRIMARY_LINKS = [
  { label: 'Surf Camp', href: ROUTES.camp },
  { label: 'Accommodation', href: ROUTES.accommodation },
  { label: 'Surfing', href: ROUTES.surfing },
  { label: 'Packages', href: ROUTES.packages },
  { label: 'Experiences', href: ROUTES.experiences },
] as const;

const MORE_LINKS = [
  { label: 'Surf Spots', href: ROUTES.surfSpots },
  { label: 'Gallery', href: ROUTES.gallery },
  { label: 'FAQ', href: ROUTES.faq },
  { label: 'Contact', href: ROUTES.contact },
] as const;

/** A link is active on its own page and on its child pages (e.g. /accommodation/twin-room). */
const isActive = (pathname: string, href: string) =>
  href === ROUTES.home ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

export function Navbar({ onApplyClick }: NavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus whenever the page changes.
  useEffect(() => {
    setMobileOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!moreOpen) return;
    const handlePointer = (event: PointerEvent) => {
      if (!moreRef.current?.contains(event.target as Node)) setMoreOpen(false);
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMoreOpen(false);
    };
    document.addEventListener('pointerdown', handlePointer);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('pointerdown', handlePointer);
      document.removeEventListener('keydown', handleKey);
    };
  }, [moreOpen]);

  const solid = scrolled || mobileOpen;
  const moreActive = MORE_LINKS.some((link) => isActive(pathname, link.href));

  const desktopLinkClass = (active: boolean) =>
    `whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-70 underline-offset-4 hover:underline ${
      active ? 'underline decoration-2' : ''
    } ${solid ? 'text-[#172B21]' : 'text-white/95'}`;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-[background-color,box-shadow] duration-500 ${
        solid
          ? 'bg-[#F5F3EB]/80 backdrop-blur-xl border-b border-[#172B21]/[0.06] shadow-[0_8px_30px_rgba(23,43,33,0.06)] text-[#172B21]'
          : 'bg-gradient-to-b from-black/45 to-transparent text-white'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <Link
          to={ROUTES.home}
          className="font-brand text-xl sm:text-2xl font-bold tracking-tight whitespace-nowrap shrink-0"
        >
          Wave Ceylon
        </Link>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium"
        >
          {PRIMARY_LINKS.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              aria-current={isActive(pathname, link.href) ? 'page' : undefined}
              className={desktopLinkClass(isActive(pathname, link.href))}
            >
              {link.label}
            </Link>
          ))}

          <div ref={moreRef} className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen((open) => !open)}
              aria-expanded={moreOpen}
              aria-haspopup="true"
              className={`inline-flex items-center gap-1 cursor-pointer ${desktopLinkClass(moreActive)}`}
            >
              More
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${moreOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
            <AnimatePresence>
            {moreOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.98 }}
                transition={{ duration: 0.25, ease: EASE_CALM }}
                className="absolute right-0 top-full mt-3 w-52 origin-top-right rounded-2xl bg-[#F5F3EB]/95 backdrop-blur-xl border border-[#172B21]/[0.06] shadow-[0_18px_40px_rgba(23,43,33,0.14)] p-2 flex flex-col"
              >
                {MORE_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    aria-current={isActive(pathname, link.href) ? 'page' : undefined}
                    className={`py-2.5 px-3 text-sm font-medium text-[#172B21] rounded-xl transition-colors hover:bg-black/5 ${
                      isActive(pathname, link.href) ? 'bg-black/5' : ''
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </motion.div>
            )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Zone 3: Single primary action (+ mobile menu toggle on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onApplyClick}
            className="px-5 py-2.5 text-sm font-semibold text-[#172B21] bg-[#D9E5A3] hover:bg-[#C9D88A] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full transition-colors cursor-pointer ${
              solid ? 'text-[#172B21] hover:bg-black/5' : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
      {mobileOpen && (
        <motion.nav
          key="mobile-nav"
          aria-label="Mobile navigation"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.4, ease: EASE_CALM }}
          className="lg:hidden overflow-hidden bg-[#F5F3EB]/95 backdrop-blur-xl border-t border-[#172B21]/[0.06]"
        >
          <div className="px-5 py-4 flex flex-col gap-1 max-h-[calc(100svh-4rem)] overflow-y-auto">
          {[{ label: 'Home', href: ROUTES.home }, ...PRIMARY_LINKS, ...MORE_LINKS].map((link, index) => (
            <motion.div
              key={link.href}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.04 * index, ease: EASE_CALM }}
            >
            <Link
              key={link.href}
              to={link.href}
              aria-current={isActive(pathname, link.href) ? 'page' : undefined}
              className={`block py-3 px-2 font-display text-xl text-[#172B21] hover:bg-black/5 rounded-xl transition-colors ${
                isActive(pathname, link.href) ? 'bg-black/5' : ''
              }`}
            >
              {link.label}
            </Link>
            </motion.div>
          ))}
          </div>
        </motion.nav>
      )}
      </AnimatePresence>
    </header>
  );
}
