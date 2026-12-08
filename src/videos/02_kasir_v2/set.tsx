// Set interior toko + Layar Kasir Digital HD, Googly Eyes, Pulsa Cahaya Void, dan Bukti Struk
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, Cart, type Mats} from '../../engine/kits/grocery/store';
import type {Stage, KasirState} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();

const FONT = '"Archivo Black", Impact, sans-serif';

function makeKasirScreenTex(k: KasirState): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 320;
  const g = c.getContext('2d')!;
  g.fillStyle = '#0d1b3e';
  g.fillRect(0, 0, 512, 320);

  g.strokeStyle = '#38bdf8';
  g.lineWidth = 8;
  g.strokeRect(8, 8, 496, 304);

  g.fillStyle = '#93c5fd';
  g.font = `900 28px ${FONT}`;
  g.textAlign = 'left';
  g.fillText('TOTAL RP', 24, 56);
  g.fillText('BAYAR RP', 24, 150);

  g.fillStyle = '#fde047';
  g.textAlign = 'right';
  g.font = `900 64px ${FONT}`;
  g.fillText(k.totalRp, 486, 68);

  g.fillStyle = '#ffffff';
  g.font = `900 54px ${FONT}`;
  g.fillText(k.bayarRp, 486, 156);

  const isAlert = k.status.includes('VOID') || k.status.includes('ERROR') || k.status.includes('EKSTRA');
  g.fillStyle = isAlert ? '#ef4444' : '#10b981';
  g.fillRect(24, 210, 464, 78);
  g.fillStyle = '#ffffff';
  g.textAlign = 'center';
  g.font = `900 38px ${FONT}`;
  g.fillText(k.status, 256, 262);

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function makeReceiptTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 384;
  c.height = 512;
  const g = c.getContext('2d')!;
  g.fillStyle = '#fdf8e8';
  g.fillRect(0, 0, 384, 512);
  g.strokeStyle = '#241726';
  g.lineWidth = 6;
  g.strokeRect(10, 10, 364, 492);

  g.fillStyle = '#241726';
  g.textAlign = 'center';
  g.font = `900 32px ${FONT}`;
  g.fillText('BUKTI STRUK', 192, 58);

  g.textAlign = 'left';
  g.font = `900 24px ${FONT}`;
  g.fillText('1. BERAS & GULA   38.000', 28, 130);
  g.fillStyle = '#dc2626';
  g.fillText('2. ITEM EKSTRA     5.000', 28, 185);
  g.fillText('   [VOID SHIFT]   -5.000', 28, 235);

  g.strokeStyle = '#dc2626';
  g.lineWidth = 8;
  g.strokeRect(24, 290, 336, 95);
  g.textAlign = 'center';
  g.font = `900 44px ${FONT}`;
  g.fillText('SELISIH +5.000', 192, 352);

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

const KasirProps: React.FC<{k: KasirState}> = ({k}) => {
  const screenTex = useMemo(
    () => makeKasirScreenTex(k),
    [k.totalRp, k.bayarRp, k.status]
  );
  const receiptTex = useMemo(() => makeReceiptTex(), []);

  return (
    <group>
      {/* Monitor Digital Kasir HD menghadap pembeli (+z) */}
      <group position={[-2.6, 1.48, 1.62]}>
        <mesh position={[0, -0.24, 0]}>
          <cylinderGeometry args={[0.03, 0.05, 0.24, 12]} />
          <meshToonMaterial color="#1f2937" />
        </mesh>
        <mesh>
          <boxGeometry args={[0.56, 0.36, 0.05]} />
          <meshToonMaterial color="#111827" />
        </mesh>
        <mesh position={[0, 0, 0.028]}>
          <planeGeometry args={[0.52, 0.32]} />
          <meshBasicMaterial map={screenTex} />
        </mesh>

        {/* Googly eyes pada layar saat adegan penjelasan mekanisme (ala video acuan) */}
        {k.googly && (
          <group position={[0, 0.25, 0.02]}>
            {[-0.1, 0.1].map((ex, idx) => (
              <group key={idx} position={[ex, 0, 0]}>
                <mesh>
                  <circleGeometry args={[0.065, 20]} />
                  <meshBasicMaterial color="#ffffff" />
                </mesh>
                <mesh position={[0.015, -0.01, 0.005]}>
                  <circleGeometry args={[0.03, 16]} />
                  <meshBasicMaterial color="#111827" />
                </mesh>
              </group>
            ))}
          </group>
        )}
      </group>

      {/* Efek aliran pulsa cahaya saat bongkar trik void */}
      {k.pulse !== undefined && (
        <group>
          {[0, 1, 2, 3].map((i) => {
            const u = (k.pulse! + i / 4) % 1;
            const px = -2.6 + u * 0.45;
            const py = 1.45 - u * 0.45;
            const pz = 1.62 - u * 0.65;
            return (
              <mesh key={i} position={[px, py, pz]}>
                <sphereGeometry args={[0.035, 12, 12]} />
                <meshBasicMaterial color="#38bdf8" />
              </mesh>
            );
          })}
        </group>
      )}

      {/* Papan Bukti Struk saat investigasi pelanggan & bos */}
      {k.showReceipt && (
        <mesh position={[-0.7, 1.15, 1.85]} rotation={[0, -0.25, 0]}>
          <boxGeometry args={[0.34, 0.45, 0.02]} />
          <meshBasicMaterial map={receiptTex} />
        </mesh>
      )}
    </group>
  );
};

type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f, st}) => (
  <>
    <Set m={d} f={f} />
    {st.carts.map((c, i) => (
      <Cart key={i} m={d} c={c} f={f} />
    ))}
    <KasirProps k={st.kasir} />
  </>
);

export const SetAfter: React.FC<P> = () => null;
