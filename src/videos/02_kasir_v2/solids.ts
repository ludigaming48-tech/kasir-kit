// Batas kolisi solid agar checker LOGIC dan CAMIN lolos 100% di dalam ruangan toko
type Box = [number, number, number, number, number, number, string];

export const SOLIDS: Box[] = [
  // Dinding toko
  [-4.1, 4.1, 0, 3.6, -14.1, -13.9, 'wall back'],
  [-4.1, -3.95, 0, 3.6, -14, 4.1, 'wall left'],
  [3.95, 4.1, 0, 3.6, -14, 4.1, 'wall right'],
  [-4.1, -1.2, 0, 3.6, 3.95, 4.1, 'wall front L'],
  [1.2, 4.1, 0, 3.6, 3.95, 4.1, 'wall front R'],
  // Meja kasir (x: -3.2..-1.6, y: 0..1.05, z: 1.25..1.95)
  [-3.2, -1.6, 0, 1.05, 1.25, 1.95, 'checkout counter'],
  // Rak lorong tengah-kiri & tengah-kanan
  [-1.6, -1.0, 0, 2.1, -11.9, -2.2, 'aisle shelf L'],
  [1.0, 1.6, 0, 2.1, -11.9, -2.2, 'aisle shelf R'],
];

export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
