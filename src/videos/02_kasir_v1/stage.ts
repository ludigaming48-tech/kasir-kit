import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';

export {TOTAL, shotAt};
export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
};

export function stage(f: number): Stage {
  const s = shotAt(f);
  const lf = s.lf;
  const P: PersonP[] = [];
  const K: CarP[] = [];
  const Mt: MeterP[] = [];
  const carts: CartP[] = [];
  const extra: string[] = [];

  // Mobil patroli polisi parkir di tepi jalan depan toko saat babak investigasi & penangkapan
  if (s.name === 'reveal' || s.name === 'punchline') {
    K.push({p: [2.2, 0, 9.45], ry: Math.PI, col: '#26324e'});
  } else {
    K.push({p: [6.75, 0, 9.45], ry: Math.PI, col: '#2f4f6a'});
  }

  switch (s.name) {
    case 'hook': {
      // Kasir (youngman) di belakang meja kasir bingung mengecek laci & layar register (-2.6, 1.05, 1.6)
      P.push({
        who: 'youngman',
        p: [-2.55, 0, 0.75],
        ...seq(lf, [
          [0, 'think', 'worried'],
          [W('hook', 'uang'), 'shrug', 'shock'],
          [W('hook', 'terus'), 'tired', 'sad'],
        ]),
        gaze: [-2.6, 1.35, 1.6],
      });
      // Pengawas (banker) berdiri tenang di lorong sambil tersenyum licik
      P.push({
        who: 'banker',
        p: [0.15, 0, -0.4],
        ...seq(lf, [
          [0, 'idle', 'smug'],
          [W('hook', 'nol'), 'wink', 'grin'],
        ]),
        gaze: [-2.55, 1.1, 0.75],
      });
      carts.push({p: [1.85, 0, 1.9], ry: 0.4, fill: 0.35});
      break;
    }

    case 'setup': {
      // Pengawas (banker) santai di area dalam toko sambil memegang/menatap ke bawah (gaya main HP) & tertawa kecil
      P.push({
        who: 'banker',
        p: [0.35, 0, -1.2],
        ...seq(lf, [
          [0, 'idle', 'smug'],
          [W('setup', 'senyum'), 'proud', 'grin'],
          [W('setup', 'tenang'), 'present', 'happy'],
          [W('setup', 'sistem'), 'wink', 'smug'],
        ]),
        talk: lf >= W('setup', 'tenang'),
        gaze: 'cam',
      });
      // Kasir (youngman) gelisah melihat transaksi dan rak stok
      P.push({
        who: 'youngman',
        p: [-2.4, 0, 0.75],
        ...seq(lf, [
          [0, 'idle', 'worried'],
          [W('setup', 'tercatat'), 'lookSide', 'sad'],
        ]),
        gaze: [0.35, 1.1, -1.2],
      });
      break;
    }

    case 'herring': {
      // Mekanik (mechanic) mengecek mesin kasir lalu menunjuk layar seolah beres, sementara kasir membayar ongkos
      P.push({
        who: 'youngman',
        p: [-2.55, 0, 0.72],
        ...seq(lf, [
          [0, 'talk', 'worried'],
          [W('herring', 'keluar'), 'shrug', 'sad'],
          [W('herring', 'tekor'), 'slump', 'shock'],
        ]),
        gaze: [-1.15, 1.05, 1.45],
      });
      P.push({
        who: 'mechanic',
        p: [-1.15, 0, 1.45],
        ...seq(lf, [
          [0, 'think', 'neutral'],
          [W('herring', 'mesin'), 'point', 'smug'],
          [W('herring', 'layarnya'), 'proud', 'happy'],
        ]),
        talk: lf >= W('herring', 'layarnya'),
        gaze: [-2.6, 1.35, 1.6],
      });
      extra.push('coins');
      break;
    }

    case 'turn': {
      // Para pegawai (youngman, teacher, woman) berkumpul di lorong depan mencocokkan catatan & kaget menemukan pola jam yang sama
      P.push({
        who: 'youngman',
        p: [-0.95, 0, 1.8],
        ...seq(lf, [
          [0, 'idle', 'tired'],
          [W('turn', 'nyocokin'), 'present', 'worried'],
          [W('turn', 'jam'), 'eureka', 'shock'],
        ]),
        gaze: [0.25, 1.0, 1.95],
      });
      P.push({
        who: 'teacher',
        p: [0.25, 0, 1.95],
        ...seq(lf, [
          [0, 'think', 'neutral'],
          [W('turn', 'catatan'), 'point', 'surprised'],
          [W('turn', 'sama'), 'eureka', 'angry'],
        ]),
        gaze: [-0.95, 1.0, 1.8],
      });
      P.push({
        who: 'woman',
        p: [1.35, 0, 1.55],
        ...seq(lf, [
          [0, 'idle', 'worried'],
          [W('turn', 'ternyata'), 'eureka', 'shock'],
        ]),
        gaze: [-0.95, 1.0, 1.8],
      });
      break;
    }

    case 'reveal': {
      // Ruang bengkel belakang toko (x = 12, z = 0.85): polisi (cop) & kasir menemukan kotak sakelar & kabel rahasia!
      P.push({
        who: 'cop',
        p: [11.35, 0, 0.35],
        ...seq(lf, [
          [0, 'walk', 'stern' as any],
          [16, 'point', 'angry'],
          [W('reveal', 'kotak'), 'eureka', 'shock'],
        ]),
        pointUp: true,
        gaze: [11.35, 1.55, -1.42],
      });
      P.push({
        who: 'youngman',
        p: [12.55, 0, 0.55],
        ...seq(lf, [
          [0, 'idle', 'worried'],
          [W('reveal', 'rahasia'), 'cheer', 'surprised'],
        ]),
        gaze: [11.35, 1.55, -1.42],
      });
      extra.push('bulb');
      break;
    }

    case 'punchline': {
      // Kembali ke depan toko / area kasir: polisi mengawal pengawas yang panik berkeringat, pengawas nyengir mengulang alasan nol selisih
      P.push({
        who: 'cop',
        p: [-1.15, 0, 1.35],
        ...seq(lf, [
          [0, 'cross', 'angry'],
          [W('punchline', 'pengawas'), 'point', 'rage'],
        ]),
        gaze: [0.15, 1.05, 1.45],
      });
      P.push({
        who: 'banker',
        p: [0.15, 0, 1.45],
        sweat: true,
        ...seq(lf, [
          [0, 'shrug', 'shock'],
          [W('punchline', 'nyengir'), 'present', 'fake'],
          [W('punchline', 'nol'), 'wink', 'grin'],
        ]),
        talk: lf >= W('punchline', 'bilang'),
        gaze: 'cam',
      });
      P.push({
        who: 'youngman',
        p: [-2.45, 0, 0.8],
        ...seq(lf, [
          [0, 'idle', 'smug'],
          [W('punchline', 'selisih'), 'proud', 'grin'],
        ]),
        gaze: [0.15, 1.05, 1.45],
      });
      break;
    }
  }

  autoGaze(P, Mt);
  return {
    people: P,
    carts,
    extra,
    cars: K,
    meters: Mt,
    things: {},
    clock: 9 + f / 30 / 120,
    nStoryCars: K.length,
  };
}
