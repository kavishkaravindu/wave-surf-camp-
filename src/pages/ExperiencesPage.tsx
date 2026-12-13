import { ArrowUpRight, Clock } from 'lucide-react';
import { useCallback, useState } from 'react';
import { useCamp } from '../campContext';
import { CAMP_IMAGES } from '../data/campData';
import { ImageKey, img } from '../data/images';
import { EXPERIENCE_CATEGORIES, Experience, PAID_EXTRAS, formatUsd } from '../data/siteContent';
import { Link, ROUTES } from '../router';
import { usePageMeta } from '../seo';
import { SafeImage } from '../components/SafeImage';
import { ExperienceDialog } from '../components/ExperienceDialog';
import { Stagger, StaggerItem, TiltCard } from '../components/motion';
import { CONTAINER, CtaBand, HOME_CRUMB, PageHero, Section } from '../components/ui';

const CRUMBS = [HOME_CRUMB, { name: 'Experiences', path: ROUTES.experiences }];

function PriceTag({ price }: { price: Experience['price'] }) {
  const base =
    'px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap backdrop-blur-md shadow-[0_1px_2px_rgba(0,0,0,0.08)]';
  if (price === 'included') return <span className={`${base} bg-[#D9E5A3] text-[#172B21]`}>Included</span>;
  if (price === 'optional') return <span className={`${base} bg-white/85 text-[#172B21]`}>Free time</span>;
  return <span className={`${base} bg-[#172B21]/85 text-white tabular-nums`}>+{formatUsd(price)} / guest</span>;
}

/** Photo-led card for one experience. */
function ExperienceCard({
  title,
  detail,
  when,
  price,
  image,
  onOpen,
}: {
  onOpen?: () => void;
  title: string;
  detail: string;
  when?: string;
  price: Experience['price'];
  image: ImageKey;
}) {
  const photo = img(image);
  return (
    <TiltCard className="h-full">
    <article className="group relative flex flex-col h-full bg-white rounded-[28px] overflow-hidden border border-[#172B21]/[0.06] hover:shadow-[0_22px_48px_rgba(23,43,33,0.14)] transition-shadow duration-300">
      <div className="relative aspect-[16/11] overflow-hidden bg-[#172B21]">
        <SafeImage
          src={photo.src}
          alt={photo.alt}
          className="w-full h-full object-cover group-hover:scale-[1.05]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />
        <span className="absolute top-4 right-4">
          <PriceTag price={price} />
        </span>
        {when && (
          <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 text-xs font-medium text-white/95">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            {when}
          </span>
        )}
      </div>
      <div className="p-6">
        <h3 className="font-display text-lg font-medium tracking-tight text-[#172B21]">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#5F6B60]">{detail}</p>
        {onOpen && (
          <button
            type="button"
            onClick={onOpen}
            aria-haspopup="dialog"
            aria-label={`View details: ${title}`}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#172B21] cursor-pointer after:absolute after:inset-0 after:content-['']"
          >
            View details
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </article>
    </TiltCard>
  );
}

export function ExperiencesPage() {
  const camp = useCamp();
  const [open, setOpen] = useState<Experience | null>(null);
  const close = useCallback(() => setOpen(null), []);

  usePageMeta({
    title: 'Experiences & Activities in Ahangama | Wavy Ceylon Surf Camp',
    description:
      'Beyond surfing: jungle waterfalls, cinnamon estates and Galle Fort, breathwork and mobility, seafood BBQ and bonfire nights, all included in your Wavy Ceylon surf week.',
    path: ROUTES.experiences,
    breadcrumbs: CRUMBS,
    image: CAMP_IMAGES.baliWaterfall,
  });

  return (
    <>
      <PageHero
        eyebrow="Included in your week"
        title="Experiences"
        intro="Surfing is the centre of the week, but not all of it. Here is what happens on land, from the inland excursion to bonfire nights on the coast."
        image={CAMP_IMAGES.baliWaterfall}
        imageAlt="Surfers on mossy river rocks beneath a tall jungle waterfall"
        crumbs={CRUMBS}
      />

      {/* Category tiles */}
      <section className="pt-16 md:pt-24">
        <div className={CONTAINER}>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            {EXPERIENCE_CATEGORIES.map((category) => {
              const cover = img(category.cover);
              return (
                <li key={category.id}>
                  <Link
                    to={`${ROUTES.experiences}#${category.id}`}
                    className="group relative flex flex-col justify-end h-56 sm:h-72 rounded-[28px] overflow-hidden bg-[#172B21] p-6 text-white"
                  >
                    <SafeImage
                      src={cover.src}
                      alt={cover.alt}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                    />
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                    <div className="relative z-10 flex items-end justify-between gap-4">
                      <div>
                        <p className="text-xs font-medium text-white/80">
                          {category.items.length} experience{category.items.length === 1 ? '' : 's'}
                        </p>
                        <h2 className="mt-1 font-display text-2xl font-medium tracking-tight">{category.title}</h2>
                      </div>
                      <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/15 border border-white/25 group-hover:bg-[#D9E5A3] group-hover:text-[#172B21] transition-colors duration-150 shrink-0">
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {EXPERIENCE_CATEGORIES.map((category) => (
        <Section key={category.id} id={category.id} eyebrow="Experiences" title={category.title} intro={category.intro}>
          <Stagger as="ul" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {category.items.map((item) => (
              <StaggerItem as="li" key={item.title} className="h-full">
                <ExperienceCard {...item} onOpen={() => setOpen(item)} />
              </StaggerItem>
            ))}
          </Stagger>
        </Section>
      ))}

      <Section
        id="extras"
        eyebrow="Paid Add-ons"
        title={
          <>
            Optional <span className="text-[#8A9A86] italic">extras</span>
          </>
        }
        intro="Everything above is included. These two extras can be added when you book."
      >
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PAID_EXTRAS.map((extra) => (
            <li key={extra.title}>
              <ExperienceCard title={extra.title} detail={extra.detail} price={extra.price} image={extra.image} />
            </li>
          ))}
        </ul>
      </Section>

      <ExperienceDialog experience={open} onClose={close} />

      <CtaBand
        title="Surf mornings, island afternoons"
        text={`Next camp: ${camp.activeCohort.dates} · ${camp.activeCohort.spotsLeft} spots left.`}
        buttonLabel="Book Now"
        onClick={() => camp.openBooking()}
        secondary={{ to: ROUTES.packages, label: 'What’s included' }}
      />
    </>
  );
}
