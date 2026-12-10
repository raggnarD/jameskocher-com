import { asset } from '@/lib/asset';
import type { Awards } from '@/content/experience';

/**
 * Stat card under a job's role titles: big count, a few sample badges,
 * and a link to the full awards page. The href points at a bundled
 * sub-site, so it is a plain <a> wrapped in asset() for basePath.
 */
export default function AwardsCard({ awards }: { awards: Awards }) {
  return (
    <a
      href={asset(awards.href)}
      aria-label={`View all ${awards.count} ${awards.label}`}
      className="group mt-5 grid max-w-readable grid-cols-[auto_1fr] items-center gap-x-5 gap-y-4 rounded-xl border border-ink-100 bg-surface px-5 py-4 transition-colors hover:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:grid-cols-[auto_1fr_auto]"
    >
      <div className="leading-none">
        <p className="font-display text-4xl font-semibold text-ink-900">
          {awards.count}
        </p>
        <p className="mt-1.5 font-mono text-[10px] uppercase tracking-widest text-ink-500">
          {awards.label}
        </p>
      </div>
      <span className="justify-self-end font-mono text-xs uppercase tracking-wider text-accent sm:order-last">
        View all
        <span
          aria-hidden
          className="ml-1.5 inline-block transition-transform group-hover:translate-x-0.5"
        >
          →
        </span>
      </span>
      <ul className="col-span-2 grid grid-cols-2 gap-1.5 sm:col-span-1 sm:grid-cols-3">
        {awards.samples.map((s, i) => (
          <li
            key={s.src}
            className={`rounded bg-white px-1 py-0.5 ${i >= 4 ? 'hidden sm:block' : ''}`}
          >
            <img
              src={asset(s.src)}
              alt={s.alt}
              width={120}
              height={30}
              loading="lazy"
              decoding="async"
              className="mx-auto block h-[30px] w-[120px] max-w-full object-contain"
            />
          </li>
        ))}
      </ul>
    </a>
  );
}
