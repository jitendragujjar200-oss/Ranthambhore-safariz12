import Logo from './Logo';
import WhatsAppIcon from './WhatsAppIcon';
import { DISPLAY_NUMBER, WHATSAPP_NUMBER, buildWhatsAppLink } from '@/lib/whatsapp';

const EXPLORE = [
  { label: 'Story', href: '#story' },
  { label: 'Zones', href: '#zones' },
  { label: 'Vehicles', href: '#vehicles' },
  { label: 'Timings', href: '#timings' },
  { label: 'Documents', href: '#documents' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
];

const SAFARI_INFO = [
  'Open 1 Oct – 30 Jun',
  'Zones 1–5 closed Wednesdays',
  'Zones 6–10 closed Tuesdays',
  'Arrive 30–45 minutes early',
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-forest-deep pb-28 md:pb-0" aria-label="Footer">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo className="h-14 md:h-16" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-stone">
              Premium Ranthambore safari assistance, with a focus on Core Zones 1–5.
            </p>
          </div>

          <nav aria-label="Footer">
            <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">Explore</h3>
            <ul className="mt-4 space-y-2.5">
              {EXPLORE.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-stone transition-colors hover:text-ivory">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">Contact</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-stone">
              <li>Sawai Madhopur, Rajasthan, India</li>
              <li>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-ivory"
                >
                  WhatsApp {DISPLAY_NUMBER}
                </a>
              </li>
              <li>ranthamboresafariz.com</li>
            </ul>
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost mt-5 min-h-[44px] px-5 text-sm"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">Safari Info</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-stone">
              {SAFARI_INFO.map((s) => (
                <li key={s} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold/60" aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-line pt-8">
          <p className="text-xs leading-relaxed text-stone/80">
            Ranthambhore Safariz is an independent travel assistance service. We are not the Forest Department, the
            Government of Rajasthan or the official authority of Ranthambore National Park. Zone allotment, permits,
            timings and rules are governed by the Forest Department and may change without notice. Zones 1–5 are our
            priority focus but are not guaranteed. Pricing, quotes and live seat availability are shared exclusively
            on WhatsApp.
          </p>
          <p className="mt-4 text-xs text-stone/80">
            &copy; {new Date().getFullYear()} Ranthambhore Safariz. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
