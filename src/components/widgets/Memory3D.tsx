import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import type { Memory3DSection, Mem3DScript } from '../../lib/types';

const ACCENT = 0x8b5cf6;
const NEUTRAL = 0xb3b8d2;
const PLATE = 0xcdd1e2;

interface Engine {
  reset: () => void;
  apply: (step: Mem3DScript) => void;
  dispose: () => void;
  scriptLength: number;
}

function makeLabel(text: string, opts?: { color?: string; bg?: string }): THREE.Sprite {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 88;
  const ctx = c.getContext('2d')!;
  const r = 18;
  ctx.beginPath();
  ctx.roundRect(4, 4, c.width - 8, c.height - 8, r);
  ctx.fillStyle = opts?.bg ?? 'rgba(255,255,255,0.92)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(139,92,246,0.35)';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = opts?.color ?? '#2b2e3d';
  ctx.font = '700 40px ui-sans-serif, system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, c.width / 2, c.height / 2 + 2, c.width - 30);
  const tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 4;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
  sprite.scale.set(2.3, 0.79, 1);
  return sprite;
}

function updateLabel(sprite: THREE.Sprite, text: string) {
  const mat = sprite.material as THREE.SpriteMaterial;
  const old = mat.map;
  const fresh = makeLabel(text);
  mat.map = (fresh.material as THREE.SpriteMaterial).map;
  mat.needsUpdate = true;
  old?.dispose();
}

function pulse(mesh: THREE.Mesh | THREE.Sprite, color = 0xffd166) {
  const m = (mesh as THREE.Mesh).material as THREE.MeshStandardMaterial;
  if (m && 'color' in m && m.isMeshStandardMaterial) {
    const orig = m.color.getHex();
    m.color.setHex(color);
    window.setTimeout(() => m.color.setHex(orig), 550);
  }
}

function buildEngine(container: HTMLDivElement, section: Memory3DSection, onNote: (n: string) => void): Engine | null {
  let W = container.clientWidth || 600;
  let H = 360;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#e9ebf4');

  const camera = new THREE.PerspectiveCamera(42, W / H, 0.1, 100);
  camera.position.set(7.5, 6.5, 10.5);

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true });
  } catch {
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(W, H);
  container.appendChild(renderer.domElement);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xb8bcd4, 1.15));
  const dir = new THREE.DirectionalLight(0xffffff, 1.5);
  dir.position.set(6, 10, 6);
  scene.add(dir);

  const grid = new THREE.GridHelper(16, 16, 0xc3c7dc, 0xd6d9e8);
  (grid.material as THREE.Material).opacity = 0.55;
  (grid.material as THREE.Material).transparent = true;
  scene.add(grid);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 1.1;
  controls.target.set(0, 1.4, 0);
  controls.minDistance = 5;
  controls.maxDistance = 24;
  controls.maxPolarAngle = 1.45;

  /* ---- state ---- */
  const group = new THREE.Group();
  scene.add(group);
  const geoms: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];
  const texs: THREE.Texture[] = [];
  let frames: THREE.Mesh[] = [];
  let frameLabels: THREE.Sprite[] = [];
  let cells: THREE.Mesh[] = [];
  let cellLabels: THREE.Sprite[] = [];
  let arrow: THREE.Group | null = null;
  let pointerVar: THREE.Mesh | null = null;
  let targets: THREE.Mesh[] = [];
  let targetLabels: THREE.Sprite[] = [];

  const plate = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.35, 3.4), new THREE.MeshStandardMaterial({ color: PLATE, roughness: 0.7 }));
  geoms.push(plate.geometry);
  mats.push(plate.material as THREE.Material);
  plate.position.y = 0.18;
  scene.add(plate);

  function box(w: number, h: number, d: number, color: number): THREE.Mesh {
    const g = new THREE.BoxGeometry(w, h, d);
    const m = new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.05 });
    geoms.push(g);
    mats.push(m);
    return new THREE.Mesh(g, m);
  }

  function reset() {
    while (group.children.length) {
      const ch = group.children.pop()!;
      group.remove(ch);
    }
    frames = [];
    frameLabels = [];
    cells = [];
    cellLabels = [];
    arrow = null;
    pointerVar = null;
    targets = [];
    targetLabels = [];

    if (section.preset === 'stack') {
      const labels = section.labels ?? [];
      if (labels.length) {
        for (let i = 0; i < labels.length; i++) {
          const f = box(2.7, 0.8, 2.7, i === labels.length - 1 ? ACCENT : NEUTRAL);
          f.position.y = 0.36 + i * 0.9 + 0.4;
          group.add(f);
          frames.push(f);
          const lab = makeLabel(labels[i]);
          lab.position.set(0, f.position.y + 0.85, 0);
          group.add(lab);
          frameLabels.push(lab);
        }
      }
    } else if (section.preset === 'array') {
      const labels = section.labels ?? ['10', '20', '30', '40', '50', '60'];
      const n = labels.length;
      for (let i = 0; i < n; i++) {
        const c = box(1.7, 0.95, 1.7, NEUTRAL);
        c.position.set((i - (n - 1) / 2) * 2.1, 0.48, 0);
        group.add(c);
        cells.push(c);
        const lab = makeLabel(String(labels[i]));
        lab.position.set(c.position.x, c.position.y + 1.0, 0);
        group.add(lab);
        cellLabels.push(lab);
        const idx = makeLabel(`[${i}]`, { bg: 'rgba(232,234,243,0.85)', color: '#6d28d9' });
        idx.position.set(c.position.x, 0.12, 1.3);
        idx.scale.set(1.35, 0.47, 1);
        group.add(idx);
      }
    } else {
      /* pointer preset */
      pointerVar = box(1.9, 1.3, 1.9, ACCENT);
      pointerVar.position.set(-3, 0.95, 0);
      group.add(pointerVar);
      const vLab = makeLabel('ptr', { bg: 'rgba(139,92,246,0.14)', color: '#4c1d95' });
      vLab.position.set(-3, 2.1, 0);
      group.add(vLab);

      const tNames = section.labels ?? ['x = 42', 'y = 17'];
      for (let i = 0; i < tNames.length; i++) {
        const t = box(1.9, 1.3, 1.9, NEUTRAL);
        t.position.set(3, 0.95, i === 0 ? -1.6 : 1.6);
        group.add(t);
        targets.push(t);
        const tl = makeLabel(tNames[i]);
        tl.position.set(3, 2.1, i === 0 ? -1.6 : 1.6);
        group.add(tl);
        targetLabels.push(tl);
      }

      /* arrow from pointerVar toward first target */
      arrow = new THREE.Group();
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.4, 12), new THREE.MeshStandardMaterial({ color: 0x2b2e3d }));
      const head = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.5, 12), new THREE.MeshStandardMaterial({ color: ACCENT }));
      head.rotation.z = -Math.PI / 2;
      head.position.x = 1.45;
      shaft.rotation.z = Math.PI / 2;
      shaft.position.x = 0;
      arrow.add(shaft);
      arrow.add(head);
      geoms.push(shaft.geometry, head.geometry);
      mats.push(shaft.material as THREE.Material, head.material as THREE.Material);
      aimArrow(0);
      group.add(arrow);
    }
  }

  function aimArrow(targetIdx: number) {
    if (!arrow || !pointerVar || !targets[targetIdx]) return;
    const from = pointerVar.position.clone();
    const to = targets[targetIdx].position.clone();
    const dirv = to.clone().sub(from);
    const len = dirv.length();
    arrow.position.copy(from);
    arrow.lookAt(to);
    arrow.rotateX(Math.PI / 2);
    /* scale shaft */
    arrow.scale.set(1, len / 2.4, 1);
    (arrow.userData as { len: number }).len = len;
  }

  function apply(step: Mem3DScript) {
    onNote(step.note);
    if (step.action === 'push') {
      const i = frames.length;
      const f = box(2.7, 0.8, 2.7, ACCENT);
      f.position.y = 0.36 + i * 0.9 + 0.4;
      f.scale.set(0.4, 0.4, 0.4);
      group.add(f);
      frames.forEach((fr) => {
        const m = fr.material as THREE.MeshStandardMaterial;
        m.color.setHex(NEUTRAL);
      });
      frames.push(f);
      pulse(f, 0xa78bfa);
      if (step.value) {
        const lab = makeLabel(step.value);
        lab.position.set(0, f.position.y + 0.85, 0);
        group.add(lab);
        frameLabels.push(lab);
      }
    } else if (step.action === 'pop') {
      const f = frames.pop();
      const lab = frameLabels.pop();
      if (f) {
        const m = f.material as THREE.MeshStandardMaterial;
        m.color.setHex(0xdc6a6a);
        pulse(f, 0xff9c9c);
        const target = f.scale.clone();
        const shrink = () => {
          f.scale.multiplyScalar(0.82);
          if (lab) lab.scale.multiplyScalar(0.82);
          if (f.scale.x > 0.08) requestAnimationFrame(shrink);
          else {
            group.remove(f);
            if (lab) group.remove(lab);
          }
          void target;
        };
        requestAnimationFrame(shrink);
      }
      if (frames.length) {
        const m = frames[frames.length - 1].material as THREE.MeshStandardMaterial;
        m.color.setHex(ACCENT);
      }
    } else if (step.action === 'write') {
      const i = step.index ?? 0;
      if (section.preset === 'array' && cells[i] && cellLabels[i]) {
        if (step.value !== undefined) updateLabel(cellLabels[i], step.value);
        pulse(cells[i], 0xa78bfa);
      } else if (section.preset === 'stack' && frameLabels[i]) {
        if (step.value !== undefined) updateLabel(frameLabels[i], step.value);
        pulse(frames[i], 0xa78bfa);
      }
    } else if (step.action === 'highlight') {
      const i = step.index ?? 0;
      if (cells[i]) pulse(cells[i], 0xa78bfa);
      if (frames[i]) pulse(frames[i], 0xa78bfa);
    } else if (step.action === 'point') {
      aimArrow(step.index ?? 0);
      const t = targets[step.index ?? 0];
      if (t) pulse(t, 0xa78bfa);
    }
  }

  reset();

  let raf = 0;
  const clock = new THREE.Clock();
  function tick() {
    controls.update();
    renderer.render(scene, camera);
    raf = requestAnimationFrame(tick);
    void clock;
  }
  tick();

  const ro = new ResizeObserver(() => {
    W = container.clientWidth || W;
    H = container.clientHeight || H;
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    renderer.setSize(W, H);
  });
  ro.observe(container);

  return {
    scriptLength: section.script?.length ?? 0,
    reset: () => {
      reset();
      onNote('Scene reset. Press Play to watch memory in action.');
    },
    apply: (s) => apply(s),
    dispose: () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      controls.dispose();
      geoms.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
      texs.forEach((t) => t.dispose());
      renderer.dispose();
      if (renderer.domElement.parentElement === container) container.removeChild(renderer.domElement);
    },
  };
}

export default function Memory3D({ section }: { section: Memory3DSection }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<Engine | null>(null);
  const stepRef = useRef(-1);
  const timerRef = useRef<number | null>(null);
  const [note, setNote] = useState('Drag to orbit the scene. Press Play to watch memory in action.');
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const eng = buildEngine(el, section, setNote);
    if (!eng) {
      setFailed(true);
      return;
    }
    engineRef.current = eng;
    return () => {
      eng.dispose();
      engineRef.current = null;
    };
  }, [section]);

  function play() {
    const eng = engineRef.current;
    if (!eng || !section.script?.length) return;
    if (playing) {
      setPlaying(false);
      if (timerRef.current) window.clearInterval(timerRef.current);
      return;
    }
    if (stepRef.current >= eng.scriptLength - 1) {
      eng.reset();
      stepRef.current = -1;
    }
    setPlaying(true);
    timerRef.current = window.setInterval(() => {
      const next = stepRef.current + 1;
      if (!section.script || next >= section.script.length) {
        setPlaying(false);
        if (timerRef.current) window.clearInterval(timerRef.current);
        return;
      }
      eng.apply(section.script[next]);
      stepRef.current = next;
    }, 1700);
  }

  function reset() {
    if (timerRef.current) window.clearInterval(timerRef.current);
    stepRef.current = -1;
    setPlaying(false);
    engineRef.current?.reset();
  }

  useEffect(() => () => { if (timerRef.current) window.clearInterval(timerRef.current); }, []);

  const hasScript = !!section.script?.length;

  return (
    <div>
      <div className="mem3d-wrap" ref={wrapRef} style={{ height: 380 }} role="img" aria-label={`${section.title} 3D visualization`}>
        {failed && (
          <div style={{ display: 'grid', placeItems: 'center', height: '100%', color: 'var(--ink-faint)', fontSize: '0.9rem' }}>
            3D preview unavailable on this device.
          </div>
        )}
      </div>
      {hasScript && (
        <div className="toolbar">
          <button className="nm-btn nm-btn-primary" onClick={play} aria-label={playing ? 'Pause memory animation' : 'Play memory animation'}>
            {playing ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1" /><rect x="14" y="4" width="4" height="16" rx="1" /></svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7L8 5Z" /></svg>
            )}
            {playing ? 'Pause' : 'Play'}
          </button>
          <button className="nm-btn" onClick={reset} aria-label="Reset memory scene">Reset</button>
        </div>
      )}
      <div className="mem3d-note" aria-live="polite">{note}</div>
    </div>
  );
}
