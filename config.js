// ========== BMW M4 F82 Configuration Database ==========

export const VERSIONS = {
  standard: { name: 'Standard', price: 650000, horsepower: 430, torque: 550, describe: 'Bazowa wersja M4' },
  competition: { name: 'Competition', price: 750000, horsepower: 450, torque: 580, describe: 'Wersja Competition +20 KM' },
  cs: { name: 'M4 CS', price: 950000, horsepower: 460, torque: 600, describe: 'Limited Edition - 450 sztuk' },
  gts: { name: 'M4 GTS', price: 1200000, horsepower: 500, torque: 650, describe: 'Extreme Performance' },
};

export const LCI_VERSIONS = {
  'pre-lci': { name: 'Pre-LCI (2014-2019)', year: '2014-2019', changes: 'Oryginalne przedliftowe' },
  'lci': { name: 'LCI (2020+)', year: '2020+', changes: 'Nowe reflektory, zderzaki, światła' },
};

export const PAINT_COLORS = [
  // OEM BMW Colors
  { name: 'Czarny Metalik (Jet Black)', hex: '#151515', type: 'oem', price: 0 },
  { name: 'Czerwony BMW (Yas Marina)', hex: '#d41420', type: 'oem', price: 5000 },
  { name: 'Biały Alpine (Alpine White)', hex: '#eeeeee', type: 'oem', price: 3000 },
  { name: 'Niebieski M (M Blue)', hex: '#1466bd', type: 'oem', price: 4500 },
  { name: 'Szary Titanium (Titanium Silver)', hex: '#727780', type: 'oem', price: 2000 },
  { name: 'Złoty (Gold Opalescent)', hex: '#d5a22b', type: 'oem', price: 8000 },
  { name: 'Czarny Błyszczący (Sapphire Black)', hex: '#0a0a0a', type: 'oem', price: 2500 },
  
  // Custom Colors
  { name: 'Neon Green Custom', hex: '#39ff14', type: 'custom', price: 15000 },
  { name: 'Neon Pink Custom', hex: '#ff006e', type: 'custom', price: 15000 },
  { name: 'Electric Blue Custom', hex: '#0080ff', type: 'custom', price: 15000 },
];

export const WHEELS = [
  {
    name: 'M Performance 19"',
    desc: 'Koła sportowe lekkie, 575g',
    type: 'standard',
    size: '19"',
    weight: 575,
    offset: 'ET 32',
    price: 0,
    tires: 'Pirelli P Zero',
  },
  {
    name: 'M Forged 20" (370M)',
    desc: 'Koła kute, wysoka wydajność',
    type: 'sport',
    size: '20"',
    weight: 650,
    offset: 'ET 30',
    price: 12000,
    tires: 'Michelin Pilot Sport 4S',
  },
  {
    name: 'M Turbina 21"',
    desc: 'Nowoczesne, agresywny design',
    type: 'aggressive',
    size: '21"',
    weight: 750,
    offset: 'ET 28',
    price: 18000,
    tires: 'Bridgestone Potenza RE71',
  },
  {
    name: 'Rotiform Forged 20"',
    desc: 'Custom forged koła 3-piece',
    type: 'custom',
    size: '20"',
    weight: 600,
    offset: 'ET 20',
    price: 25000,
    tires: 'Toyo Proxes TQ',
  },
];

export const SUSPENSION = [
  {
    name: 'OEM Suspension',
    desc: 'Oryginalne zawieszenie adaptacyjne',
    price: 0,
    height: 0,
    camber: 'Stock',
    performance: 'Standard',
  },
  {
    name: 'Lowering Springs (-30mm)',
    desc: 'Niżej o 30mm, bardziej sportowe',
    price: 3500,
    height: -30,
    camber: 'Stock',
    performance: '+10% handling',
  },
  {
    name: 'Coilover Suspension (-50mm)',
    desc: 'Regulowane zawieszenie pneumatyczne',
    price: 8000,
    height: -50,
    camber: '-1.5°',
    performance: '+25% handling',
  },
  {
    name: 'Air Suspension Kit',
    desc: 'Zawieszenie pneumatyczne z pilotem',
    price: 15000,
    height: -60,
    camber: '-2.0°',
    performance: '+40% handling',
  },
];

export const BRAKES = [
  {
    name: 'OEM Steel Brakes',
    desc: 'Oryginalne hamulce stalowe',
    price: 0,
    type: 'steel',
    performance: 'Standard',
  },
  {
    name: 'Ceramic Brakes (OEM Upgrade)',
    desc: 'Hamulce ceramiczne BMW',
    price: 20000,
    type: 'ceramic',
    performance: '+20% stopping power',
  },
  {
    name: 'Carbon-Ceramic Brakes',
    desc: 'Hamulce węglowo-ceramiczne, ultra light',
    price: 35000,
    type: 'carbon-ceramic',
    performance: '+35% stopping power',
  },
];

export const BODY_KITS = [
  {
    name: 'OEM Bumper',
    desc: 'Oryginalne przednie zderzaki',
    category: 'bumper_front',
    price: 0,
    type: 'oem',
  },
  {
    name: 'Carbon Front Splitter',
    desc: 'Splitter przedni z włókna węglowego',
    category: 'bumper_front',
    price: 5000,
    type: 'carbon',
  },
  {
    name: 'M Performance Body Kit',
    desc: 'Kompletny body kit M Performance',
    category: 'bumper_front',
    price: 12000,
    type: 'body-kit',
  },
  {
    name: 'OEM Rear Bumper',
    desc: 'Oryginalne tylne zderzaki',
    category: 'bumper_rear',
    price: 0,
    type: 'oem',
  },
  {
    name: 'Carbon Rear Diffuser',
    desc: 'Dyfuzor tylny z węgla',
    category: 'bumper_rear',
    price: 8000,
    type: 'carbon',
  },
  {
    name: 'Carbon Trunk Spoiler',
    desc: 'Spojler bagażnika z włókna węglowego',
    category: 'spoiler',
    price: 7000,
    type: 'carbon',
  },
  {
    name: 'M Performance Spoiler',
    desc: 'Spojler M Performance',
    category: 'spoiler',
    price: 4000,
    type: 'body-kit',
  },
];

export const CARBON_PARTS = [
  {
    name: 'Carbon Mirror Caps',
    desc: 'Osłony lusterek z węgla',
    price: 2000,
    weight: 0.5,
  },
  {
    name: 'Carbon Roof',
    desc: 'Dach z włókna węglowego',
    price: 18000,
    weight: 15,
  },
  {
    name: 'Carbon Hood',
    desc: 'Maska z włókna węglowego',
    price: 12000,
    weight: 8,
  },
  {
    name: 'Carbon Fenders',
    desc: 'Błotniki z włókna węglowego (para)',
    price: 16000,
    weight: 12,
  },
  {
    name: 'Carbon Side Skirts',
    desc: 'Progi boczne z węgla',
    price: 10000,
    weight: 6,
  },
  {
    name: 'Carbon Interior Trim',
    desc: 'Oblewki wnętrza z węgla',
    price: 8000,
    weight: 3,
  },
];

export const INTERIOR = [
  {
    name: 'Black Leather',
    desc: 'Czarna tapicerka skórzana',
    price: 0,
  },
  {
    name: 'Red & Black Leather',
    desc: 'Skóra czarno-czerwona z wstawkami',
    price: 5000,
  },
  {
    name: 'Merino Leather Premium',
    desc: 'Premium skóra Merino',
    price: 8000,
  },
  {
    name: 'Alcantara Suede',
    desc: 'Alcantara na kierowcy i fotelu',
    price: 12000,
  },
];

export const HEADLIGHTS = [
  {
    name: 'OEM Halogen',
    desc: 'Oryginalne reflektory halogeny',
    price: 0,
    type: 'halogen',
  },
  {
    name: 'LED Adaptive Headlights',
    desc: 'Adaptacyjne reflektory LED',
    price: 8000,
    type: 'led',
  },
  {
    name: 'Laser Headlights',
    desc: 'Reflektory laserowe (LCI)',
    price: 15000,
    type: 'laser',
  },
];

export const TAIL_LIGHTS = [
  {
    name: 'OEM Halogen',
    desc: 'Oryginalne tylne światła',
    price: 0,
    type: 'halogen',
  },
  {
    name: 'LED OLED Taillights',
    desc: 'Nowoczesne tylne diody LED OLED',
    price: 6000,
    type: 'led',
  },
  {
    name: 'M Performance LED',
    desc: 'M Performance LED zestawienie',
    price: 5000,
    type: 'led-m',
  },
];

export const WINDOW_TINT = [
  {
    name: 'No Tint',
    desc: 'Oryginalne okna bez przyciemnienia',
    price: 0,
    tint: 0,
  },
  {
    name: 'Light Tint (20%)',
    desc: 'Lekkie przyciemnienie',
    price: 2000,
    tint: 20,
  },
  {
    name: 'Medium Tint (35%)',
    desc: 'Średnie przyciemnienie',
    price: 3500,
    tint: 35,
  },
  {
    name: 'Dark Tint (50%)',
    desc: 'Ciemne przyciemnienie',
    price: 5000,
    tint: 50,
  },
];

export const ENGINE_TUNING = [
  {
    name: 'Stock',
    desc: 'Oryginalne ustawienia fabryczne',
    price: 0,
    horsepower: 0,
    torque: 0,
    stage: 0,
  },
  {
    name: 'Stage 1 ECU Tune',
    desc: '+50 KM, +70 Nm - Bezpieczny tuning',
    price: 3500,
    horsepower: 50,
    torque: 70,
    stage: 1,
  },
  {
    name: 'Stage 2 ECU + Exhaust',
    desc: '+80 KM, +110 Nm - Wydech sportowy',
    price: 8500,
    horsepower: 80,
    torque: 110,
    stage: 2,
  },
  {
    name: 'Stage 3 Full Tuning',
    desc: '+120 KM, +150 Nm - Kompleksowy tuning',
    price: 15000,
    horsepower: 120,
    torque: 150,
    stage: 3,
  },
];

export const EXHAUST_SYSTEMS = [
  {
    name: 'OEM Exhaust',
    desc: 'Oryginalna linia wydechowa',
    price: 0,
    type: 'oem',
    sound: 'Standard',
  },
  {
    name: 'Akrapovic Titanium',
    desc: 'Wydech tytanowy, +15 KM',
    price: 8000,
    type: 'titanium',
    sound: '+25 dB',
  },
  {
    name: 'Eisenmann Performance',
    desc: 'Wydech sportowy z zaworami',
    price: 6500,
    type: 'sport',
    sound: '+20 dB',
  },
  {
    name: 'Milltek Catless',
    desc: 'Wydech bez katalizatora',
    price: 5000,
    type: 'catless',
    sound: '+30 dB',
  },
];

export const PRESETS = [
  {
    name: 'OEM Stock',
    desc: 'Oryginalna konfiguracja fabryczna',
    config: {
      version: 'standard',
      lci: 'pre-lci',
      paint: { hex: '#151515', name: 'Czarny Metalik' },
      wheels: 0,
      suspension: 0,
      brakes: 0,
      engineTuning: 0,
      exhaustSystem: 0,
    },
  },
  {
    name: 'Street Warrior',
    desc: 'Kompromis pomiędzy wygodą a wydajnością',
    config: {
      version: 'competition',
      lci: 'lci',
      paint: { hex: '#d41420', name: 'Czerwony BMW' },
      wheels: 1,
      suspension: 1,
      brakes: 1,
      engineTuning: 1,
      exhaustSystem: 1,
    },
  },
  {
    name: 'Track Beast',
    desc: 'Skrajnie dostrojony do torów wyścigowych',
    config: {
      version: 'cs',
      lci: 'lci',
      paint: { hex: '#0a0a0a', name: 'Czarny Błyszczący' },
      wheels: 2,
      suspension: 2,
      brakes: 2,
      engineTuning: 2,
      exhaustSystem: 0,
    },
  },
  {
    name: 'Drag Racer',
    desc: 'Maksymalna moc i przyspieszenie',
    config: {
      version: 'gts',
      lci: 'lci',
      paint: { hex: '#39ff14', name: 'Neon Green Custom' },
      wheels: 3,
      suspension: 3,
      brakes: 2,
      engineTuning: 3,
      exhaustSystem: 2,
    },
  },
  {
    name: 'Luxury Cruiser',
    desc: 'Komfort z odrobiną stylizacji',
    config: {
      version: 'standard',
      lci: 'lci',
      paint: { hex: '#eeeeee', name: 'Biały Alpine' },
      wheels: 0,
      suspension: 0,
      brakes: 0,
      engineTuning: 0,
      exhaustSystem: 0,
    },
  },
];

export const PERFORMANCE_TARGETS = {
  stock: { hp: 430, torque: 550, acceleration: 3.9, topSpeed: 300 },
  stage1: { hp: 480, torque: 620, acceleration: 3.5, topSpeed: 310 },
  stage2: { hp: 510, torque: 660, acceleration: 3.2, topSpeed: 320 },
  stage3: { hp: 550, torque: 700, acceleration: 3.0, topSpeed: 330 },
};

export const COMPATIBILITY = {
  // Sprawdzenie kompatybilności części
  wheels: { minSize: 19, maxSize: 21 },
  suspension: { minHeight: -60, maxHeight: 0 },
  brakes: { allCompatible: true },
  bodyKits: { allCompatible: true },
  engineTuning: { maxStage: 3 },
};
