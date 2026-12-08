// Tata kamera dinamis: MS untuk interaksi kasir-pembeli, MCU untuk ekspresi, CU/ECU untuk layar kasir & bukti struk
// R3 restaging: kamera grup dipindah ke SAMPING (az ~55-60, dari sumbu +x) agar kamera tetap di dalam ruangan
// (dinding depan z 3.95; kamera MS head-on jatuh di luar). Shot grup lebar dipecah jadi MCU per karakter.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

// Koordinat layar monitor kasir HD yang dipasang di atas meja kasir (-2.6, 1.48, 1.62)
export const PROPS: Props = {
  kasirScreen: [[-2.6, 1.48, 1.62], 0.24],
  receiptProp: [[-0.7, 1.15, 1.85], 0.22],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'establishing meja kasir ramah + antrean (samping, woman digeser ke x -1.9, shopper2 ke kiri)',
    keys: [K(R.hook, ['youngman', 'woman'], 'MS', 60, 6, 62, {push: 1.06})],
  },
  {
    name: 'screen_hook',
    why: 'insert tajam ke layar digital kasir (angka janggal)',
    keys: [K(R.screen_hook, 'prop:kasirScreen', 'CU', 0, 4, 34, {push: 1.08, ecu: true})],
  },
  {
    name: 'modus',
    why: 'aksi tangan kasir cepat menekan tombol',
    keys: [
      K(R.modus, 'youngman', 'MCU', 22, 20, 52, {push: 1.05}),
      K(T('modus', 'enter.'), 'prop:kasirScreen', 'CU', -10, 4, 34, {ecu: true}),
    ],
  },
  {
    name: 'victim1',
    why: 'pembeli bingung berjalan keluar sambil berpikir',
    keys: [K(R.victim1, 'woman', 'MCU', 12, 8, 62, {push: 1.04})],
  },
  {
    name: 'excuse',
    why: 'kasir berdalih sistem error ke pembeli (samping, dua MCU)',
    keys: [
      K(R.excuse, 'shopper2', 'MCU', 55, 10, 52, {push: 1.04}),
      K(T('excuse', 'polos'), 'youngman', 'MCU', 60, 20, 52, {move: 'arc', lead: 0.25, dur: 0.65, push: 1.05}),
    ],
  },
  {
    name: 'investigate',
    why: 'pelanggan tetap mencatat & mendapat ide pembuktian',
    keys: [K(R.investigate, 'shopper', 'MCU', -18, 4, 38, {push: 1.07})],
  },
  {
    name: 'proof',
    why: 'pelanggan menunjukkan perbandingan struk ke pemilik toko (shot/reverse + struk)',
    keys: [
      K(R.proof, 'shopper', 'MCU', 55, 10, 52, {push: 1.05}),
      K(T('proof', 'satu,'), 'goldman', 'MCU', 55, 10, 52, {move: 'arc', lead: 0.25, dur: 0.6, push: 1.05}),
      K(T('proof', 'jelas.'), 'prop:receiptProp', 'CU', 0, 3, 34, {move: 'arc', lead: 0.2, dur: 0.5, ecu: true}),
    ],
  },
  {
    name: 'reveal',
    why: 'aliran pulsa cahaya void terbongkar di meja kasir (dua MCU)',
    keys: [
      K(R.reveal, 'youngman', 'MCU', 55, 20, 52, {push: 1.06}),
      K(T('reveal', 'diam-diam,'), 'shopper', 'MCU', 55, 10, 52, {move: 'arc', lead: 0.25, dur: 0.6, push: 1.05}),
    ],
  },
  {
    name: 'mechanism',
    why: 'layar kasir bermata googly menjelaskan logika manipulasi input',
    keys: [K(R.mechanism, 'prop:kasirScreen', 'CU', 0, 3, 32, {push: 1.08, ecu: true})],
  },
  {
    name: 'end',
    why: 'pemilik toko memergoki & punchline kasir cengengesan',
    keys: [
      K(R.end, 'goldman', 'MCU', 55, 10, 52, {push: 1.04}),
      K(T('end', 'receh,'), 'youngman', 'MCU', 55, 20, 52, {move: 'arc', lead: 0.25, dur: 0.6, push: 1.09}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
