import { useRef } from 'react';
import { Star } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { REVIEWS } from '@/data/reviews';

function Stars() {
  return (
    <div className="flex gap-1 text-gold" aria-label="Five star review">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className="h-4 w-4 fill-gold" />
      ))}
    </div>
  );
}

export default function Reviews() {
  const scroller = useRef<HTMLDivElement>(null);

  return (
    <section id="reviews" className="bg-forest-deep py-20 md:py-28 lg:py-36" aria-labelledby="reviews-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading eyebrow="Guest Voices">
          Travellers from around the world, <em className="gold-text">one unforgettable jungle.</em>
        </SectionHeading>

        {/* Mobile: scroll-snap carousel */}
        <div
          ref={scroller}
          className="mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 md:hidden [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {REVIEWS.map((r) => (
            <figure key={r.name} className="card-luxe relative w-[85%] shrink-0 snap-center p-6">
              <span className="pointer-events-none absolute right-5 top-2 font-display text-7xl leading-none text-gold/20" aria-hidden="true">
                &ldquo;
              </span>
              <Stars />
              <blockquote className="mt-4 text-sm leading-relaxed text-ivory/90">{r.quote}</blockquote>
              <figcaption className="mt-5">
                <p className="font-display text-lg text-ivory">{r.name}</p>
                <p className="text-xs text-stone">{r.place}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Desktop: 3-column grid */}
        <div className="mt-14 hidden gap-5 md:grid md:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={(i % 3) * 0.08} className={i >= 3 ? 'lg:translate-y-6' : ''}>
              <figure className="card-luxe relative h-full p-7 transition-[transform,box-shadow,border-color] duration-500 hover:border-gold/50 hover:shadow-[0_18px_50px_-20px_rgba(201,168,106,0.25)] motion-safe:hover:-translate-y-1.5">
                <span className="pointer-events-none absolute right-6 top-2 font-display text-7xl leading-none text-gold/20" aria-hidden="true">
                  &ldquo;
                </span>
                <Stars />
                <blockquote className="mt-4 text-sm leading-relaxed text-ivory/90">{r.quote}</blockquote>
                <figcaption className="mt-5">
                  <p className="font-display text-lg text-ivory">{r.name}</p>
                  <p className="text-xs text-stone">{r.place}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
