import type {Tod} from '../../engine/look/look';
import {SHOT_START} from './timeline';

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [SHOT_START.reveal / 30, 'workshop'],
  [SHOT_START.punchline / 30, 'day'],
];

export const INTERIOR = {
  shots: ['reveal'],
  centre: [12, 0.6] as [number, number],
  pool: [11.6, 0, -0.2] as [number, number, number],
  lamp: [11.7, 2.35, 0.5] as [number, number, number],
  lampPt: [11.7, 2.25, 0.5] as [number, number, number],
  cool: [12.0, 2.2, 2.8] as [number, number, number],
  warm: [11.7, 2.6, 0.4] as [number, number, number],
};

/** night mood 0..1 (0 = none) */
export const MOOD = (_f: number) => 0;
