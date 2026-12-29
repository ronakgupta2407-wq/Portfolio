export const PALETTES = [
  {
    id: 'crimson',
    name: 'Crimson',
    swatch: '#FF334B',
    secondary: '#C8CFD8',
    bg: '#050506',
    codePrimary: '#FF4D62',
    codeSecondary: '#9FB3CC',
    accentVec: [1.0, 0.2, 0.294],
    chromeVec: [0.76, 0.79, 0.85],
    bgVec: [0.02, 0.02, 0.024],
  },
  {
    id: 'emerald',
    name: 'Emerald',
    swatch: '#00E5A0',
    secondary: '#A6D8C8',
    bg: '#040706',
    codePrimary: '#00E5A0',
    codeSecondary: '#62E7FF',
    accentVec: [0.0, 0.898, 0.627],
    chromeVec: [0.65, 0.85, 0.79],
    bgVec: [0.016, 0.027, 0.024],
  },
  {
    id: 'arctic',
    name: 'Arctic',
    swatch: '#4D9FFF',
    secondary: '#BDD4F5',
    bg: '#04060A',
    codePrimary: '#4D9FFF',
    codeSecondary: '#9DD2FF',
    accentVec: [0.302, 0.624, 1.0],
    chromeVec: [0.74, 0.83, 0.96],
    bgVec: [0.016, 0.024, 0.039],
  },
];

export function getPaletteConfig(id) {
  return PALETTES.find((p) => p.id === id) || PALETTES[0];
}
