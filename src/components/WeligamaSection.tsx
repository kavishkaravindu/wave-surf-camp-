import { MapPin } from 'lucide-react';
import { img } from '../data/images';
import { SURF_SPOTS, levelLabel } from '../data/siteContent';
import { ROUTES } from '../router';
import { SafeImage } from './SafeImage';
import { ArrowLink, CONTAINER, Eyebrow } from './ui';

const WELIGAMA_MAP =
  'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Weligama Bay, Sri Lanka');

const POINTS = [
  {
    title: 'Where first-timers start',
    text: 'A gentle sandbar and protected rolling bays, where first-timers learn whitewater timing at a 1:2 coach ratio.',
  },
  {
    title: 'Boards matched to the bay',
    text: 'High-volume 8′0″–9′0″ soft-top longboards make the first stand-ups stable and safe.',
  },
  {
    title: 'A coastline of breaks',
    text: 'As you progress, coaches take you along the South Coast to Kabalana, Midigama and the reefs around Ahangama.',
  },
];

/** Image-led introduction to Weligama as a surf destination. */
export function WeligamaSection() {
  const bay = img('weligamaBay');
  const nearby = SURF_SPOTS.filter((spot) => spot.id !== 'weligama-bay').slice(0, 4);

  return (
    <section id="weligama" className="scroll-mt-20 py-16 md:py-24">
      <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center`}>
        {/* Photo */}
        <div className="lg:col-span-6 relative">
          <div className="relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] rounded-[28px] overflow-hidden bg-[#172B21]">
            <SafeImage src={bay.src} alt={bay.alt} className="w-full h-full object-cover" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <a
              href={WELIGAMA_MAP}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute left-5 bottom-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/80 backdrop-blur-md text-xs font-semibold text-[#172B21] hover:bg-white transition-colors"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
              Weligama Bay on the map
            </a>
          </div>
        </div>

        {/* Story */}
        <div className="lg:col-span-6 lg:pl-6">
          <Eyebrow>Surf Destination</Eyebrow>
          <h2 className="font-display text-[clamp(2rem,3.2vw,2.85rem)] font-medium tracking-[-0.025em] leading-[1.12] text-[#172B21] headline-balance">
            Learn to surf in <span className="text-[#8A9A86] italic">Weligama Bay</span>
          </h2>
          <p className="mt-5 text-sm sm:text-[15px] leading-[1.68] text-[#556157] max-w-[52ch]">
            Weligama’s wide, sheltered bay on Sri Lanka’s South Coast is where every Wavy Ceylon first-timer
            catches their first waves, a short trip along the coast from our villa in Ahangama.
          </p>

          <ol className="mt-8 space-y-5">
            {POINTS.map((point, index) => (
              <li key={point.title} className="flex gap-4">
                <span className="font-display text-sm font-medium text-[#8A9A86] tabular-nums pt-0.5">0{index + 1}</span>
                <div>
                  <h3 className="font-display text-base font-medium text-[#172B21]">{point.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#5F6B60]">{point.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Nearby surf spots">
            {nearby.map((spot) => (
              <li key={spot.id} className="px-3 py-1.5 rounded-full bg-white text-xs font-medium text-[#2F3D33]">
                {spot.name} · {spot.levels.map(levelLabel).join('/')}
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <ArrowLink to={ROUTES.surfSpots}>All surf spots</ArrowLink>
          </div>
        </div>
      </div>
    </section>
  );
}
