// Penempatan karakter & properti per frame di dalam interior toko (grocery/store.tsx)
// Counter kasir berada di x: -2.4, z: 1.6 (lebar x: -3.2..-1.6, z: 1.25..1.95).
// Kasir berdiri di belakang meja (z = 0.85), pembeli berdiri di depan meja (z = 2.55) agar bebas benturan SOLIDS.
import {TOTAL, shotAt, ease, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';

export {TOTAL, shotAt};

export type KasirState = {
  totalRp: string;
  bayarRp: string;
  status: string;
  googly?: boolean;
  pulse?: number;
  showReceipt?: boolean;
};

export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
  kasir: KasirState;
};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf;
  const P: PersonP[] = [];
  const carts: CartP[] = [];
  let kasir: KasirState = {totalRp: '38.000', bayarRp: '50.000', status: 'LUNAS'};

  switch (s.name) {
    case 'hook':
      P.push(
        {who: 'youngman', p: [-2.4, 0, 0.85], act: 'wave', expr: 'happy', gaze: 'cam'},
        {who: 'woman', p: [-1.9, 0, 2.2], act: 'idle', expr: 'happy'},
        {who: 'shopper2', p: [-2.8, 0, 2.6], act: 'idle', expr: 'neutral'}
      );
      carts.push({p: [-1.3, 0, 2.1], ry: Math.PI / 2, fill: 0.7});
      kasir = {totalRp: '38.000', bayarRp: '50.000', status: 'KEMBALI 12.000'};
      break;

    case 'screen_hook':
      P.push(
        {who: 'youngman', p: [-2.4, 0, 0.85], act: 'present', expr: 'smug'},
        {who: 'woman', p: [-2.3, 0, 2.2], act: 'idle', expr: 'neutral'}
      );
      kasir = {totalRp: '43.000', bayarRp: '50.000', status: '+ITEM EKSTRA 5.000'};
      break;

    case 'modus':
      P.push(
        {who: 'youngman', p: [-2.4, 0, 0.85], ...seq(lf, [[0, 'point', 'smug'], [45, 'present', 'happy']])},
        {who: 'woman', p: [-3.0, 0, 2.2], act: 'idle', expr: 'happy'}
      );
      kasir = {totalRp: '43.000', bayarRp: '50.000', status: 'ENTER CEPAT!'};
      break;

    case 'victim1':
      P.push(
        {who: 'youngman', p: [-2.4, 0, 0.85], act: 'idle', expr: 'happy'},
        {who: 'woman', p: [-2.1 + 0.5 * ease(lf / 90), 0, 2.2 + 0.05 * ease(lf / 90)], ...seq(lf, [[0, 'think', 'worried'], [50, 'walk', 'sad']])}
      );
      kasir = {totalRp: '43.000', bayarRp: '50.000', status: 'SELISIH 5.000'};
      break;

    case 'excuse':
      P.push(
        {who: 'youngman', p: [-2.4, 0, 0.85], ...seq(lf, [[0, 'shrug', 'fake'], [45, 'point', 'worried']]), talk: true},
        {who: 'shopper2', p: [-2.3, 0, 2.2], act: 'point', expr: 'angry', talk: true}
      );
      kasir = {totalRp: 'ERR-04', bayarRp: '50.000', status: 'SISTEM ERROR'};
      break;

    case 'investigate':
      P.push(
        {who: 'shopper', p: [0.3, 0, 1.8], ...seq(lf, [[0, 'think', 'smirk'], [55, 'eureka', 'proud']]), gaze: 'cam'},
        {who: 'youngman', p: [-2.4, 0, 0.85], act: 'idle', expr: 'smug'}
      );
      kasir = {totalRp: '43.000', bayarRp: '50.000', status: 'TERCATAT', showReceipt: true};
      break;

    case 'proof':
      P.push(
        {who: 'shopper', p: [0.1, 0, 2.2], act: 'present', expr: 'proud'},
        {who: 'goldman', p: [1.1, 0, 2.2], act: 'think', expr: 'surprised'}
      );
      kasir = {totalRp: '38.000 vs 43.000', bayarRp: 'BUKTI STRUK', status: 'COCOK!', showReceipt: true};
      break;

    case 'reveal':
      P.push(
        {who: 'youngman', p: [-2.4, 0, 0.85], act: 'point', expr: 'smirk'},
        {who: 'shopper', p: [-3.0, 0, 2.2], act: 'point', expr: 'angry'}
      );
      kasir = {totalRp: 'VOID -5.000', bayarRp: 'MASUK SAKU', status: 'TERBONGKAR', pulse: (lf % 30) / 30};
      break;

    case 'mechanism':
      P.push(
        {who: 'youngman', p: [-2.4, 0, 0.85], act: 'idle', expr: 'worried', sweat: true}
      );
      kasir = {totalRp: 'VOID -5.000', bayarRp: '50.000', status: 'MANIPULASI INPUT', googly: true, pulse: (lf % 24) / 24};
      break;

    case 'end':
      P.push(
        {who: 'goldman', p: [-0.9, 0, 2.2], act: 'cross', expr: 'angry'},
        {who: 'shopper', p: [-3.0, 0, 2.2], act: 'point', expr: 'proud'},
        {who: 'youngman', p: [-2.4, 0, 0.85], ...seq(lf, [[0, 'shrug', 'worried'], [45, 'wink', 'fake']]), sweat: true, gaze: 'cam'}
      );
      kasir = {totalRp: 'VOID -5.000', bayarRp: 'TERTANGKAP', status: 'CUMA RECEH, BOS'};
      break;
  }

  autoGaze(P, []);
  return {
    people: P,
    carts,
    extra: [],
    cars: [],
    meters: [],
    things: {},
    clock: 10 + f / 30 / 120,
    nStoryCars: 0,
    kasir,
  };
}
