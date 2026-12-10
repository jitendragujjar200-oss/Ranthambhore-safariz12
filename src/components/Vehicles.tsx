import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import WhatsAppIcon from './WhatsAppIcon';
import { buildWhatsAppLink } from '@/lib/whatsapp';

const VEHICLES = [
  {
    name: '6-Seater Open Gypsy',
    image: '/safari-gypsy.jpg.webp',
    imageAlt: '6-Seater Open Gypsy safari vehicle in Ranthambore',
    desc: 'Best for couples, families and photographers. A smaller open 4x4 with an intimate, flexible experience and excellent visibility.',
    features: ['Open-roof 4x4', 'Up to 6 guests', 'Ideal for photography', 'Intimate small-group experience'],
  },
  {
    name: '20-Seater Open Canter',
    image: '/safari-canter.jpg.jpg',
    imageAlt: '20-Seater Open Canter safari vehicle in Ranthambore',
    desc: 'Best for larger groups, families and friends travelling together. A spacious open vehicle that lets everyone share the jungle.',
    features: ['Open-air canter', 'Up to 20 guests', 'Great for big groups', 'Shared safari experience'],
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
              <div className="card-luxe group flex h-full flex-col overflow-hidden p-0 transition-[transform,box-shadow,border-color] duration-500 hover:border-gold/50 hover:shadow-[0_18px_50px_-20px_rgba(201,168,106,0.25)] motion-safe:hover:-translate-y-1.5">
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-obsidian/70">
                  <img
                    src={v.image}
                    alt={v.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/75 via-obsidian/15 to-transparent"
                    aria-hidden="true"
                  />
                </div>

                <div className="flex flex-1 flex-col p-7 md:p-9">
                  <h3 className="font-display text-3xl font-medium text-ivory">{v.name}</h3>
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
