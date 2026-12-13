import { ArrowUpRight, Check } from 'lucide-react';
import { img } from '../data/images';
import { SurfPackage } from '../data/packages';
import { formatUsd } from '../data/siteContent';
import { Link } from '../router';
import { SafeImage } from './SafeImage';
import { TiltCard } from './motion';

/** Image-led package card. The whole card is one link to the detail page. */
export function PackageCard({ pkg, headingLevel = 'h3' }: { pkg: SurfPackage; headingLevel?: 'h2' | 'h3' }) {
  const cover = img(pkg.cover);
  const Heading = headingLevel;

  return (
    <TiltCard className="h-full">
    <Link
      to={pkg.path}
      aria-label={`View details of the ${pkg.name}, from ${formatUsd(pkg.fromPrice)} per guest`}
      className="group flex flex-col h-full bg-white rounded-[28px] overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-[0_18px_40px_rgba(22,26,20,0.12)] transition-shadow duration-300"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#172B21]">
        <SafeImage
          src={cover.src}
          alt={cover.alt}
          sizes="(min-width:1280px) 25vw, (min-width:640px) 50vw, 100vw"
          className="w-full h-full object-cover group-hover:scale-[1.05]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />
        <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-white/85 backdrop-blur-md text-[11px] font-semibold text-[#172B21]">
          {pkg.level.tierLabel}
        </span>
        <span className="absolute bottom-4 left-4 text-xs font-medium text-white/95">{pkg.durationLabel}</span>
      </div>

      <div className="flex flex-col flex-1 p-6">
        <Heading className="font-display text-xl font-medium tracking-tight text-[#172B21]">{pkg.name}</Heading>
        <p className="mt-2 text-sm leading-relaxed text-[#5F6B60]">{pkg.summary}</p>

        <ul className="mt-5 space-y-2 text-sm text-[#2F3D33]">
          {pkg.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#172B21]" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6 flex items-end justify-between gap-4">
          <p className="text-xs text-[#6F7A6F]">
            From
            <span className="block font-display text-2xl font-medium tracking-tight text-[#172B21] tabular-nums">
              {formatUsd(pkg.fromPrice)}
            </span>
            per guest
          </p>
          <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F5F3EB] group-hover:bg-[#D9E5A3] text-sm font-semibold text-[#172B21] transition-colors duration-150 whitespace-nowrap">
            View Details
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
    </TiltCard>
  );
}
