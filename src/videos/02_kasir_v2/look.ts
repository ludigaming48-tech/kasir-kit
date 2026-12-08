import type {Tod} from '../../engine/look/look';

export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {
  shots: ['hook', 'screen_hook', 'modus', 'victim1', 'excuse', 'investigate', 'proof', 'reveal', 'mechanism', 'end'],
  centre: [-1.5, 1.5] as [number, number],
  pool: [-2.4, 0, 1.6] as [number, number, number],
  lamp: [-2.4, 2.7, 1.6] as [number, number, number],
  lampPt: [-2.4, 2.5, 1.6] as [number, number, number],
  cool: [-1.5, 2.2, 2.0] as [number, number, number],
  warm: [-2.4, 2.6, 1.6] as [number, number, number],
};
export const MOOD = (_f: number) => 0;
export const LAMPS: [number, number, number][] = [
  [-2.4, 2.95, 1.6],
  [0, 2.95, 1.5],
  [0, 2.95, -2],
];
export const SHAFTS: [number, number][] = [[-2.0, 2.2], [0.4, 2.5]];
