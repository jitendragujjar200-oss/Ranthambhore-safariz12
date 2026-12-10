import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import WhatsAppIcon from './WhatsAppIcon';
import { buildWhatsAppLink } from '@/lib/whatsapp';

function GypsySilhouette() {
  return (
    <svg viewBox="0 0 260 110" className="h-24 w-full text-gold" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M30 78h200" />
      <path d="M50 78V50l15-14h100l20 14v28" />
      <path d="M65 36v20M85 36v20M105 36v20M125 36v20M145 36v20M165 36v20" opacity="0.5" />
      <path d="M50 60h150" />
      <circle cx="75" cy="84" r="14" />
      <circle cx="75" cy="84" r="5" />
      <circle cx="190" cy="84" r="14" />
      <circle cx="190" cy="84" r="5" />
      <path d="M35 78h20M205 78h25" strokeLinecap="round" />
    </svg>
  );
}

function CanterSilhouette() {
  return (
    <svg viewBox="0 0 260 110" className="h-24 w-full text-gold" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M25 80h210" />
      <path d="M40 80V46h180v34" />
      <path d="M40 60h180" />
      <path d="M60 46v14M90 46v14M120 46v14M150 46v14M180 46v14" opacity="0.5" />
      <path d="M55 60v20M220 46v20" />
      <circle cx="70" cy="86" r="13" />
      <circle cx="70" cy="86" r="4.5" />
      <circle cx="120" cy="86" r="13" />
      <circle cx="120" cy="86" r="4.5" />
      <circle cx="190" cy="86" r="13" />
      <circle cx="190" cy="86" r="4.5" />
      <path d="M30 80h26M203 80h25" strokeLinecap="round" />
    </svg>
  );
}

const VEHICLES = [
  {
    name: '6-Seater Open Gypsy',
    desc: 'Best for couples, families and photographers. A smaller open 4x4 with an intimate, flexible experience and excellent visibility.',
    features: ['Open-roof 4x4', 'Up to 6 guests', 'Ideal for photography', 'Intimate small-group experience'],
    art: <GypsySilhouette />,
  },
  {
    name: '20-Seater Open Canter',
    desc: 'Best for larger groups, families and friends travelling together. A spacious open vehicle that lets everyone share the jungle.',
    features: ['Open-air canter', 'Up to 20 guests', 'Great for big groups', 'Shared safari experience'],
    art: <CanterSilhouette />,
  },
];

export default function Vehicles() {
  return (
    <section id="vehicles" className="bg-forest-deep py-20 md:py-28 lg:py-36" aria-labelledby="vehicles-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading eyebrow="Choose Your Safari Vehicle">
          Gypsy or Canter — <em className="gold-text">your way into the wild.</em>
        </SectionHeading>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {VEHICLES.map((v, i) => (
            <Reveal key={v.name} delay={i * 0.1}>
              <div className="card-luxe flex h-full flex-col p-7 transition-[transform,box-shadow,border-color] duration-500 hover:border-gold/50 hover:shadow-[0_18px_50px_-20px_rgba(201,168,106,0.25)] motion-safe:hover:-translate-y-1.5 md:p-9">
                {v.art}
                <h3 className="mt-6 font-display text-3xl font-medium text-ivory">{v.name}</h3>
                <p className="mt-3 leading-relaxed text-stone">{v.desc}</p>
                <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {v.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-ivory/90">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-7">
                  <a
                    href={buildWhatsAppLink({ vehicle: v.name })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold w-full"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    Enquire for {v.name.split(' ').slice(-1)[0] === 'Gypsy' ? 'Gypsy' : 'Canter'}
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-8 text-center text-sm text-stone">
            Pricing, quotes and live seat availability are shared exclusively on WhatsApp.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
