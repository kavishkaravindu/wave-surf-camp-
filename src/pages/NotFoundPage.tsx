import { ROUTES } from '../router';
import { usePageMeta } from '../seo';
import { ArrowLink, CONTAINER, H2 } from '../components/ui';

export function NotFoundPage() {
  usePageMeta({
    title: 'Page not found | Wavy Ceylon Surf Camp',
    description: 'This page could not be found.',
    path: ROUTES.home,
  });

  return (
    <section className="pt-40 pb-28">
      <div className={CONTAINER}>
        <p className="text-xs font-medium tracking-wider text-[#5F6B60] mb-5">404</p>
        <h1 className={H2}>
          This wave <span className="text-[#8A9A86] italic">already broke</span>
        </h1>
        <p className="mt-5 text-sm sm:text-[15px] text-[#556157]">The page you are looking for doesn’t exist.</p>
        <div className="mt-8 flex flex-wrap gap-6">
          <ArrowLink to={ROUTES.home}>Back to home</ArrowLink>
          <ArrowLink to={ROUTES.packages}>See packages</ArrowLink>
        </div>
      </div>
    </section>
  );
}
