export const WHATSAPP_NUMBER = '916376078663';
export const DISPLAY_NUMBER = '+91 63760 78663';

export interface InquiryDetails {
  date?: string;
  zone?: string;
  vehicle?: string;
  guests?: number | string;
  shift?: string;
}

function formatDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function buildWhatsAppLink(details: InquiryDetails = {}): string {
  const date = details.date ? formatDate(details.date) : 'Flexible – please suggest';
  const zone = details.zone || 'Zones 1–5 (Priority)';
  const vehicle = details.vehicle || 'Open to suggestion';
  const guests = String(details.guests || 'To be confirmed');
  const shift = details.shift || 'Either';

  const message = [
    'Namaste Ranthambore Safariz! 🐅',
    'I would like to check safari availability.',
    '',
    `📅 Date: ${date}`,
    `📍 Zone Preference: ${zone}`,
    `🚙 Vehicle Type: ${vehicle}`,
    `👥 Guests: ${guests}`,
    `🌅 Shift: ${shift}`,
    '',
    'Please share live availability, quote and booking steps. Thank you!',
  ].join('\n');

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
