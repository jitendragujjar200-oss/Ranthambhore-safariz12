export interface Wildlife {
  name: string;
  note: string;
  icon: 'tiger' | 'leopard' | 'bear' | 'crocodile' | 'deer' | 'bird' | 'nilgai' | 'hyena';
}

export const WILDLIFE: Wildlife[] = [
  { name: 'Royal Bengal Tiger', note: '50+ across the park', icon: 'tiger' },
  { name: 'Leopard', note: 'Elusive ridge-dweller', icon: 'leopard' },
  { name: 'Sloth Bear', note: 'Shy forest forager', icon: 'bear' },
  { name: 'Marsh Crocodile', note: 'Basking at the lakes', icon: 'crocodile' },
  { name: 'Sambar', note: 'Largest Indian deer', icon: 'deer' },
  { name: 'Chital', note: 'Spotted deer herds', icon: 'deer' },
  { name: 'Nilgai', note: "Asia's largest antelope", icon: 'nilgai' },
  { name: 'Striped Hyena', note: 'Night-time scavenger', icon: 'hyena' },
  { name: 'Birds', note: '300+ species recorded', icon: 'bird' },
];
