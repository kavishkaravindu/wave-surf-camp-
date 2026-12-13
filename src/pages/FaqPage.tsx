import { useCamp } from '../campContext';
import { CAMP_IMAGES } from '../data/campData';
import { CONTACT, FAQ_CATEGORIES } from '../data/siteContent';
import { Link, ROUTES } from '../router';
import { usePageMeta } from '../seo';
import { CONTAINER, CtaBand, FaqList, H2, HOME_CRUMB, PageHero } from '../components/ui';

const CRUMBS = [HOME_CRUMB, { name: 'FAQ', path: ROUTES.faq }];

const FAQ_JSONLD = [
  {
    '@type': 'FAQPage',
    mainEntity: FAQ_CATEGORIES.flatMap((category) =>
      category.items.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    ),
  },
];

export function FaqPage() {
  const camp = useCamp();

  usePageMeta({
    title: 'Surf Camp FAQ — Prices, Rooms, Lessons & Travel | Wavy Ceylon',
    description:
      'Answers to common questions about Wavy Ceylon Surf Camp in Ahangama, Sri Lanka: surf levels, prices, what’s included, rooms, booking, safety and getting here.',
    path: ROUTES.faq,
    breadcrumbs: CRUMBS,
    jsonLd: FAQ_JSONLD,
  });

  return (
    <>
      <PageHero
        eyebrow="Frequently asked questions"
        title="FAQ"
        intro="Everything you need to know before booking. Can’t find your answer? Email us."
        image={CAMP_IMAGES.villaExterior}
        imageAlt="Surf villa pool surrounded by coconut palms"
        crumbs={CRUMBS}
      />

      <section className="py-16 md:py-24">
        <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-12 gap-10`}>
          <nav aria-label="FAQ categories" className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="text-xs font-medium tracking-wider text-[#5F6B60] mb-4">Categories</p>
              <ul className="flex flex-wrap lg:flex-col gap-2">
                {FAQ_CATEGORIES.map((category) => (
                  <li key={category.id}>
                    <Link
                      to={`${ROUTES.faq}#${category.id}`}
                      className="inline-block px-3.5 py-2 rounded-xl bg-white text-xs font-semibold text-[#455247] hover:bg-[#E6DDCE] transition-colors"
                    >
                      {category.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-sm text-[#556157]">
                Still have a question?{' '}
                <a href={`mailto:${CONTACT.email}`} className="font-semibold text-[#172B21] underline underline-offset-4">
                  {CONTACT.email}
                </a>
              </p>
            </div>
          </nav>

          <div className="lg:col-span-9 space-y-14">
            {FAQ_CATEGORIES.map((category) => (
              <div key={category.id} id={category.id} className="scroll-mt-28">
                <h2 className={`${H2} !text-[clamp(1.5rem,2.2vw,2rem)] mb-6`}>{category.title}</h2>
                <FaqList items={category.items} idPrefix={category.id} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready when you are"
        text={`Next camp: ${camp.activeCohort.dates} · ${camp.activeCohort.spotsLeft} spots left.`}
        buttonLabel="Book Now"
        onClick={() => camp.openBooking()}
        secondary={{ to: ROUTES.packages, label: 'View packages' }}
      />
    </>
  );
}
