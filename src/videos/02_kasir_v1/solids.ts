import {townSolids} from '../../engine/kits/downtown/townData';

type Box = [number, number, number, number, number, number, string];

// Kotak pembatas interior toko kelontong & ruang bengkel belakang (x = 12)
const STORE_SOLIDS: Box[] = [
  [-4.1, 4.1, 0, 3.6, -14.1, -13.9, 'store back wall'],
  [-4.1, -3.95, 0, 3.6, -14.0, 4.1, 'store left wall'],
  [3.95, 4.1, 0, 3.6, -14.0, 4.1, 'store right wall'],
  [-1.42, -1.18, 0, 2.0, -12.0, -2.2, 'aisle shelf left'],
  [1.18, 1.42, 0, 2.0, -12.0, -2.2, 'aisle shelf right'],
  [-3.26, -1.54, 0, 1.05, 1.18, 2.02, 'checkout counter'],
  [9.9, 14.1, 0, 3.2, -1.6, -1.45, 'workshop back wall'],
  [9.9, 10.05, 0, 3.2, -1.5, 4.0, 'workshop left wall'],
  [13.95, 14.1, 0, 3.2, -1.5, 4.0, 'workshop right wall'],
  [10.25, 12.55, 0, 0.92, -1.46, -0.74, 'workshop bench'],
];

export const SOLIDS: Box[] = [...townSolids(), ...STORE_SOLIDS];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0 && !b[6].startsWith('far car'));
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
