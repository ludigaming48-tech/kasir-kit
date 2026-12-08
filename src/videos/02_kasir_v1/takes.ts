import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  layarKasir: [[-2.05, 1.36, 1.62], [0.35, 0.22, 0.15]],
  kotakRahasia: [[11.35, 1.65, -1.38], [0.32, 0.25, 0.15]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'Mulai dari close-up layar kasir Rp 0 lalu pull-back & arc ke kasir yang kebingungan dan pengawas yang senyum',
    keys: [
      K(R.hook, 'prop:layarKasir', 'CU', 25, 4, 38, {push: 1.08}),
      K(T('hook', 'uang'), 'youngman', 'MS', 145, 6, 42, {move: 'pullpush', bump: 0.35, dur: 0.9, push: 1.06}),
      K(T('hook', 'menghilang'), ['youngman', 'banker'], 'FS', 165, 12, 46, {move: 'arc', dur: 1.0, push: 1.04}),
    ],
  },
  {
    name: 'setup',
    why: 'Push-in ke pengawas santai yang ngeles semuanya otomatis di sistem, lalu geser ke kasir yang curiga',
    keys: [
      K(R.setup, 'banker', 'MS', 15, 4, 40, {push: 1.08}),
      K(T('setup', 'tenang'), 'banker', 'MCU', -12, 3, 38, {move: 'arc', dur: 0.85, push: 1.1}),
      K(T('setup', 'tercatat'), 'youngman', 'MS', 150, 6, 42, {move: 'pan', dur: 0.9, push: 1.05}),
    ],
  },
  {
    name: 'herring',
    why: 'Mekanik memeriksa mesin kasir dan menunjuk layar, ditutup reaksi lemas kasir',
    keys: [
      K(R.herring, ['youngman', 'mechanic'], 'FS', 155, 8, 44, {push: 1.05}),
      K(T('herring', 'mesin'), 'mechanic', 'MCU', 160, 4, 38, {move: 'arc', dur: 0.8, push: 1.08}),
      K(T('herring', 'tekor'), 'youngman', 'MCU', 140, 5, 38, {move: 'arc', dur: 0.85, push: 1.08}),
    ],
  },
  {
    name: 'turn',
    why: 'Para pegawai mencocokkan catatan bareng dan serentak kaget saat sadar selisih muncul di jam yang sama',
    keys: [
      K(R.turn, ['youngman', 'teacher', 'woman'], 'FS', 15, 10, 46, {push: 1.05}),
      K(T('turn', 'nyocokin'), ['youngman', 'teacher'], 'MS', -18, 6, 42, {move: 'arc', dur: 0.9, push: 1.07}),
      K(T('turn', 'jam'), 'teacher', 'MCU', -22, 4, 38, {move: 'arc', dur: 0.75, push: 1.12}),
    ],
  },
  {
    name: 'reveal',
    why: 'Di ruang bengkel belakang, polisi menemukan kotak sakelar & kabel tersembunyi',
    keys: [
      K(R.reveal, ['cop', 'youngman'], 'FS', 18, 8, 44, {push: 1.06}),
      K(T('reveal', 'kotak'), 'prop:kotakRahasia', 'CU', 12, 2, 36, {move: 'arc', dur: 0.85, push: 1.14}),
      K(T('reveal', 'pengawas'), 'cop', 'MCU', 24, 4, 40, {move: 'pullpush', bump: 0.25, dur: 0.8, push: 1.08}),
    ],
  },
  {
    name: 'punchline',
    why: 'Konfrontasi akhir: polisi menyidang pengawas yang berkeringat lalu nyengir mengulang alasan nol selisih',
    keys: [
      K(R.punchline, ['cop', 'banker', 'youngman'], 'FS', 12, 10, 46, {push: 1.05}),
      K(T('punchline', 'pengawas'), ['cop', 'banker'], 'MS', 18, 6, 42, {move: 'arc', dur: 0.85, push: 1.07}),
      K(T('punchline', 'nyengir'), 'banker', 'MCU', -10, 3, 38, {move: 'arc', dur: 0.75, push: 1.12}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
