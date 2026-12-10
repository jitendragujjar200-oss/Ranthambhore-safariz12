export interface Zone {
  number: number;
  tier: 'priority' | 'extended';
  areas: string[];
  distance: string;
  weeklyClosure: string;
}

export const ZONES: Zone[] = [
  { number: 1, tier: 'priority', areas: ['Singhdwar', 'Raipur', 'Sultanpur', 'Kalapani'], distance: '~20 km', weeklyClosure: 'Closed Wednesdays' },
  { number: 2, tier: 'priority', areas: ['Jogimahal', 'Phuta Kot', 'Nal Ghati', 'Jhalra'], distance: '~20 km', weeklyClosure: 'Closed Wednesdays' },
  { number: 3, tier: 'priority', areas: ['Jogimahal', 'Padam Talab', 'Rajbagh'], distance: '~18 km', weeklyClosure: 'Closed Wednesdays' },
  { number: 4, tier: 'priority', areas: ['Lakarda', 'Berda', 'Malik Talao', 'Adidaant'], distance: '~27 km', weeklyClosure: 'Closed Wednesdays' },
  { number: 5, tier: 'priority', areas: ['Jokha', 'Kachida Valley', 'Bagdah', 'Bakaula'], distance: '~18 km', weeklyClosure: 'Closed Wednesdays' },
  { number: 6, tier: 'extended', areas: ['Kundal', 'Mansarovar', 'Guda'], distance: '~27 km', weeklyClosure: 'Closed Tuesdays' },
  { number: 7, tier: 'extended', areas: ['Chidikho', 'Kushalidarra'], distance: '~12 km', weeklyClosure: 'Closed Tuesdays' },
  { number: 8, tier: 'extended', areas: ['Balas', 'Kalibhat', 'Mahakho'], distance: '~16 km', weeklyClosure: 'Closed Tuesdays' },
  { number: 9, tier: 'extended', areas: ['Qualji', 'Ghati ka Tiraha', 'Pandu Kho'], distance: '~22 km', weeklyClosure: 'Closed Tuesdays' },
  { number: 10, tier: 'extended', areas: ['Halonda', 'Kailashpuri', 'Devpura / Aantri'], distance: '~20 km', weeklyClosure: 'Closed Tuesdays' },
];

export function zoneLabel(zone: Zone): string {
  return `Zone ${zone.number} (${zone.areas.join(', ')})`;
}
