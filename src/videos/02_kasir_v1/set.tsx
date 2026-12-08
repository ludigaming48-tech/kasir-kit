import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, Cart, Extras, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();

type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

// Tekstur papan indikator digital & kotak sakelar rahasia bergaya kartun ink
function makeDisplayTex(title: string, bigNum: string, accent: string) {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#1b2638';
  g.fillRect(0, 0, 512, 256);
  g.lineWidth = 12;
  g.strokeStyle = '#241726';
  g.strokeRect(6, 6, 500, 244);
  g.fillStyle = '#f6e7b4';
  g.font = '900 34px "Archivo Black", Impact, sans-serif';
  g.textAlign = 'center';
  g.fillText(title, 256, 66);
  g.fillStyle = accent;
  g.font = '900 84px "Archivo Black", Impact, sans-serif';
  g.fillText(bigNum, 256, 178);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const StoryProps: React.FC<{f: number}> = ({f}) => {
  const s = shotAt(f);
  const mats = useMemo(() => {
    const regTex = makeDisplayTex('SELISIH KAS', 'Rp 0', '#58e07a');
    const stampTex = makeDisplayTex('REKAP HARIAN', 'SAH ✓', '#f2b234');
    return {
      reg: regTex ? new THREE.MeshBasicMaterial({map: regTex}) : new THREE.MeshBasicMaterial({color: '#1b2638'}),
      stamp: stampTex ? new THREE.MeshBasicMaterial({map: stampTex}) : new THREE.MeshBasicMaterial({color: '#1b2638'}),
      box: new THREE.MeshToonMaterial({color: '#2b3240'}),
      wire: new THREE.MeshBasicMaterial({color: '#241726'}),
      pulse: new THREE.MeshBasicMaterial({color: '#58f2ff'}),
      ledRed: new THREE.MeshBasicMaterial({color: '#ff4238'}),
      ledGreen: new THREE.MeshBasicMaterial({color: '#48f57a'}),
    };
  }, []);

  // Animasi pulsa sinyal mengalir di kabel rahasia pada babak reveal & punchline
  const pulseT = (f * 0.045) % 1;

  return (
    <group>
      {/* Layar monitor tambahan di atas meja kasir (-2.05, 1.38, 1.62) */}
      <group position={[-2.05, 1.36, 1.62]} rotation={[0, -0.35, 0]}>
        <mesh material={mats.box} position={[0, 0, -0.03]}>
          <boxGeometry args={[0.56, 0.32, 0.05]} />
        </mesh>
        <mesh material={mats.reg} position={[0, 0, 0.002]}>
          <planeGeometry args={[0.5, 0.26]} />
        </mesh>
      </group>

      {/* Papan rekap harian bertanda SAH saat babak turn */}
      {s.name === 'turn' && (
        <group position={[-0.35, 1.28, 2.35]} rotation={[0, 0, 0.06]}>
          <mesh material={mats.stamp}>
            <planeGeometry args={[0.62, 0.34]} />
          </mesh>
        </group>
      )}

      {/* Kotak sakelar rahasia & kabel pulsa sinyal di dinding ruang bengkel belakang (x = 11.35, z = -1.38) */}
      <group position={[11.35, 1.65, -1.38]}>
        <mesh material={mats.box}>
          <boxGeometry args={[0.42, 0.3, 0.12]} />
        </mesh>
        <mesh material={mats.ledRed} position={[-0.1, 0.05, 0.065]}>
          <sphereGeometry args={[0.028, 12, 12]} />
        </mesh>
        <mesh material={mats.ledGreen} position={[0.0, 0.05, 0.065]}>
          <sphereGeometry args={[0.028, 12, 12]} />
        </mesh>
        <mesh material={mats.pulse} position={[0.1, 0.05, 0.065]}>
          <sphereGeometry args={[0.028, 12, 12]} />
        </mesh>
        {/* Kabel penghubung + titik cahaya pulsa berjalan */}
        <mesh material={mats.wire} position={[0, -0.55, 0.02]}>
          <cylinderGeometry args={[0.014, 0.014, 0.9, 8]} />
        </mesh>
        <mesh material={mats.pulse} position={[0, -0.15 - pulseT * 0.75, 0.035]}>
          <sphereGeometry args={[0.032, 10, 10]} />
        </mesh>
      </group>
    </group>
  );
};

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => (
  <>
    <Set m={d} f={f} />
    <Town tod={tod} />
    <StreetClock hours={st.clock} />
    {st.cars.map((c, i) => (
      <Car key={i} c={c} />
    ))}
    {st.carts.map((ct, i) => (
      <Cart key={i} m={d} c={ct} f={f} />
    ))}
    <Extras m={d} f={f} x={st.extra} />
    <StoryProps f={f} />
  </>
);

export const SetAfter: React.FC<P> = () => null;
