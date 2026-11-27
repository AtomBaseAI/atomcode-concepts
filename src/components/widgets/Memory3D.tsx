import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { Orbit, Pause, Play, RotateCcw } from 'lucide-react';
import type { Memory3DSection, Mem3DScript } from '../../lib/types';

const ACCENT = 0x8b5cf6;
const NEUTRAL = 0xb3b8d2;
const PLATE = 0xcdd1e2;

interface Engine {
  reset: () => void;
  apply: (step: Mem3DScript) => void;
  setSpin: (on: boolean) => void;
  dispose: () => void;
  scriptLength: number;
}

/* ---------------- tiny rAF tween helper (no new deps) ---------------- */
type Ease = (k: number) => number;
interface Tween {
  t0: number;
  dur: number;
  from: number;
  to: number;
  ease: Ease;
  apply: (v: number) => void;
  done?: () => void;
}
const easeOutCubic: Ease = (k) => 1 - Math.pow(1 - k, 3);
const easeInCubic: Ease = (k) => k * k * k;
const easeOutBack: Ease = (k) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2);
};

/* ---------------- labels ---------------- */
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

/* cheap soft contact shadow: radial-gradient canvas texture on a plane */
function makeShadowTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(128, 128, 8, 128, 128, 122);
  g.addColorStop(0, 'rgba(43,46,61,0.34)');
  g.addColorStop(0.55, 'rgba(43,46,61,0.14)');
  g.addColorStop(1, 'rgba(43,46,61,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  return t;
}

function buildEngine(container: HTMLDivElement, section: Memory3DSection, onNote: (n: string) => void): Engine | null {
  try {
    return buildEngineInner(container, section, onNote);
  } catch {
    /* remove any partially-added canvas so the failed state renders cleanly */
    const canvas = container.querySelector('canvas');
    if (canvas) canvas.remove();
    return null;
  }
}

function buildEngineInner(container: HTMLDivElement, section: Memory3DSection, onNote: (n: string) => void): Engine {
  let W = container.clientWidth || 600;
  let H = 360;

  const scene = new THREE.Scene();
  /* transparent canvas -> the CSS gradient backdrop shows through */
  scene.background = null;
  scene.fog = new THREE.Fog(0xe9ebf4, 17, 38);

  const camera = new THREE.PerspectiveCamera(42, W / H, 0.1, 100);
  camera.position.set(7.5, 6.5, 10.5);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(W, H);
  container.appendChild(renderer.domElement);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xb8bcd4, 1.15));
  const dir = new THREE.DirectionalLight(0xffffff, 1.6);
  dir.position.set(6, 10, 6);
  scene.add(dir);
  const rim = new THREE.DirectionalLight(0xd7ccff, 0.5);
  rim.position.set(-7, 4, -6);
  scene.add(rim);

  const grid = new THREE.GridHelper(16, 16, 0xc3c7dc, 0xd6d9e8);
  (grid.material as THREE.Material).opacity = 0.5;
  (grid.material as THREE.Material).transparent = true;
  scene.add(grid);

  /* soft contact shadow plane */
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(8.5, 8.5),
    new THREE.MeshBasicMaterial({ map: makeShadowTexture(), transparent: true, depthWrite: false }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.02;
  scene.add(shadow);

  /* ---------------- controls + auto-rotate ---------------- */
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 1.1;
  controls.target.set(0, 1.4, 0);
  controls.minDistance = 5;
  controls.maxDistance = 24;
  controls.maxPolarAngle = 1.45;

  let spinEnabled = true;
  controls.addEventListener('start', () => {
    controls.autoRotate = false; /* pause while dragging */
  });
  controls.addEventListener('end', () => {
    controls.autoRotate = spinEnabled;
  });

  /* ---------------- state ---------------- */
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

  /* tween manager, driven by the render loop */
  const tweens: Tween[] = [];
  let clockNow = 0;
  function tween(
    from: number,
    to: number,
    dur: number,
    apply: (v: number) => void,
    ease: Ease = easeOutCubic,
    delay = 0,
    done?: () => void,
  ) {
    tweens.push({ t0: clockNow + delay, dur: Math.max(dur, 0.001), from, to, ease, apply, done });
  }

  /* bobbing sprite labels */
  type Bobber = { obj: THREE.Object3D; baseY: number; phase: number };
  const bobbers: Bobber[] = [];
  function registerBob(obj: THREE.Object3D) {
    bobbers.push({ obj, baseY: obj.position.y, phase: Math.random() * Math.PI * 2 });
  }
  function unregisterBob(obj: THREE.Object3D) {
    const i = bobbers.findIndex((b) => b.obj === obj);
    if (i >= 0) bobbers.splice(i, 1);
  }

  const plate = new THREE.Mesh(
    new THREE.BoxGeometry(3.4, 0.35, 3.4),
    new THREE.MeshStandardMaterial({ color: PLATE, roughness: 0.82, metalness: 0.02 }),
  );
  geoms.push(plate.geometry);
  mats.push(plate.material as THREE.Material);
  plate.position.y = 0.18;
  scene.add(plate);

  function box(w: number, h: number, d: number, color: number, roughness = 0.55): THREE.Mesh {
    const g = new THREE.BoxGeometry(w, h, d);
    const m = new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.08 });
    geoms.push(g);
    mats.push(m);
    return new THREE.Mesh(g, m);
  }

  /* color lerp instead of instant swap */
  function colorTo(mesh: THREE.Mesh, hex: number, dur = 0.4) {
    const m = mesh.material as THREE.MeshStandardMaterial;
    if (!m || !('color' in m)) return;
    const from = m.color.clone();
    const to = new THREE.Color(hex);
    tween(0, 1, dur, (v) => m.color.copy(from).lerp(to, v));
  }

  function scalePulse(mesh: THREE.Object3D, amt = 0.15, dur = 0.45) {
    const base = Math.max(mesh.scale.x, 0.001);
    tween(
      0,
      1,
      dur,
      (v) => mesh.scale.setScalar(base * (1 + Math.sin(Math.PI * v) * amt)),
      easeOutCubic,
      0,
      () => mesh.scale.setScalar(base),
    );
  }

  /* flash a mesh then revert to its original color */
  function flash(mesh: THREE.Mesh, hex: number) {
    if (!mesh.parent) return;
    const m = mesh.material as THREE.MeshStandardMaterial;
    if (!m || !('color' in m)) return;
    const orig = m.color.getHex();
    colorTo(mesh, hex, 0.3);
    scalePulse(mesh);
    window.setTimeout(() => {
      if (mesh.parent) colorTo(mesh, orig, 0.5);
    }, 950);
  }

  /* expanding ground ring for write / highlight moments */
  function ringPulse(x: number, z: number, y = 0.37) {
    const g = new THREE.RingGeometry(0.55, 0.72, 40);
    const m = new THREE.MeshBasicMaterial({
      color: ACCENT,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const ring = new THREE.Mesh(g, m);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, y, z);
    geoms.push(g);
    mats.push(m);
    scene.add(ring);
    tween(0.4, 2.2, 0.75, (v) => ring.scale.setScalar(v), easeOutCubic);
    tween(0.85, 0, 0.75, (v) => {
      m.opacity = v;
    }, easeOutCubic, 0.05, () => scene.remove(ring));
  }

  /* staggered bounce-in entrance for blocks / frames / cells */
  function entrance() {
    const objs = [...frames, ...cells, ...targets];
    if (pointerVar) objs.push(pointerVar);
    objs.forEach((o, i) => {
      const fy = o.position.y;
      o.scale.setScalar(0.01);
      o.position.y = fy + 1.9;
      tween(fy + 1.9, fy, 0.55, (v) => {
        o.position.y = v;
      }, easeOutCubic, i * 0.07);
      tween(0.01, 1, 0.6, (v) => o.scale.setScalar(v), easeOutBack, 0.05 + i * 0.07);
    });
    const labs = [...frameLabels, ...cellLabels, ...targetLabels];
    labs.forEach((l, i) => {
      const m = l.material as THREE.SpriteMaterial;
      m.opacity = 0;
      tween(0, 1, 0.4, (v) => {
        m.opacity = v;
      }, easeOutCubic, 0.28 + i * 0.07);
    });
    if (arrow) {
      const parts = arrow.children;
      parts.forEach((p) => {
        const m = (p as THREE.Mesh).material as THREE.MeshStandardMaterial;
        if (!m) return;
        m.transparent = true;
        m.opacity = 0;
        tween(0, 1, 0.5, (v) => {
          m.opacity = v;
        }, easeOutCubic, 0.4);
      });
    }
  }

  function disposeGroupChildren() {
    while (group.children.length) {
      const ch = group.children.pop()!;
      if ((ch as THREE.Sprite).isSprite) {
        const m = (ch as THREE.Sprite).material as THREE.SpriteMaterial;
        m.map?.dispose();
        m.dispose();
        unregisterBob(ch);
      }
      group.remove(ch);
    }
  }

  function reset() {
    disposeGroupChildren();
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
          const f = box(2.7, 0.8, 2.7, i === labels.length - 1 ? ACCENT : NEUTRAL, i === labels.length - 1 ? 0.38 : 0.6);
          f.position.y = 0.36 + i * 0.9 + 0.4;
          group.add(f);
          frames.push(f);
          const lab = makeLabel(labels[i]);
          lab.position.set(0, f.position.y + 0.85, 0);
          group.add(lab);
          frameLabels.push(lab);
          registerBob(lab);
        }
      }
    } else if (section.preset === 'array') {
      const labels = section.labels ?? ['10', '20', '30', '40', '50', '60'];
      const n = labels.length;
      for (let i = 0; i < n; i++) {
        const c = box(1.7, 0.95, 1.7, NEUTRAL, 0.45 + (i % 3) * 0.12);
        c.position.set((i - (n - 1) / 2) * 2.1, 0.48, 0);
        group.add(c);
        cells.push(c);
        const lab = makeLabel(String(labels[i]));
        lab.position.set(c.position.x, c.position.y + 1.0, 0);
        group.add(lab);
        cellLabels.push(lab);
        registerBob(lab);
        const idx = makeLabel(`[${i}]`, { bg: 'rgba(232,234,243,0.85)', color: '#6d28d9' });
        idx.position.set(c.position.x, 0.12, 1.3);
        idx.scale.set(1.35, 0.47, 1);
        group.add(idx);
      }
    } else {
      /* pointer preset */
      pointerVar = box(1.9, 1.3, 1.9, ACCENT, 0.35);
      pointerVar.position.set(-3, 0.95, 0);
      group.add(pointerVar);
      const vLab = makeLabel('ptr', { bg: 'rgba(139,92,246,0.14)', color: '#4c1d95' });
      vLab.position.set(-3, 2.1, 0);
      group.add(vLab);
      registerBob(vLab);

      const tNames = section.labels ?? ['x = 42', 'y = 17'];
      for (let i = 0; i < tNames.length; i++) {
        const t = box(1.9, 1.3, 1.9, NEUTRAL, 0.6);
        t.position.set(3, 0.95, i === 0 ? -1.6 : 1.6);
        group.add(t);
        targets.push(t);
        const tl = makeLabel(tNames[i]);
        tl.position.set(3, 2.1, i === 0 ? -1.6 : 1.6);
        group.add(tl);
        targetLabels.push(tl);
        registerBob(tl);
      }

      /* arrow from pointerVar toward first target */
      arrow = new THREE.Group();
      const shaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.06, 0.06, 2.4, 12),
        new THREE.MeshStandardMaterial({ color: 0x2b2e3d, roughness: 0.5 }),
      );
      const head = new THREE.Mesh(
        new THREE.ConeGeometry(0.18, 0.5, 12),
        new THREE.MeshStandardMaterial({ color: ACCENT, roughness: 0.4 }),
      );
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

    entrance();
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

  /* nicer pop: color shift, then fall + fade away */
  function popAway(f: THREE.Mesh, lab?: THREE.Sprite) {
    const m = f.material as THREE.MeshStandardMaterial;
    if (m) {
      m.transparent = true;
      m.needsUpdate = true;
    }
    colorTo(f, 0xdc6a6a, 0.25);
    const y0 = f.position.y;
    tween(y0, y0 - 2.4, 0.65, (v) => {
      f.position.y = v;
    }, easeInCubic, 0.08);
    tween(1, 0.01, 0.65, (v) => f.scale.setScalar(v), easeInCubic, 0.08, () => group.remove(f));
    if (m) {
      tween(1, 0, 0.5, (v) => {
        m.opacity = v;
      }, easeInCubic, 0.16);
    }
    if (lab) {
      unregisterBob(lab);
      const lm = lab.material as THREE.SpriteMaterial;
      lm.transparent = true;
      tween(lab.position.y, lab.position.y - 1.6, 0.55, (v) => {
        lab.position.y = v;
      }, easeInCubic, 0.05);
      tween(1, 0, 0.5, (v) => {
        lm.opacity = v;
      }, easeInCubic, 0.1, () => group.remove(lab));
    }
  }

  function apply(step: Mem3DScript) {
    onNote(step.note);
    if (step.action === 'push') {
      const i = frames.length;
      const f = box(2.7, 0.8, 2.7, ACCENT, 0.38);
      const fy = 0.36 + i * 0.9 + 0.4;
      f.position.y = fy + 1.4;
      f.scale.setScalar(0.01);
      group.add(f);
      frames.forEach((fr) => colorTo(fr, NEUTRAL, 0.45));
      frames.push(f);
      tween(fy + 1.4, fy, 0.5, (v) => {
        f.position.y = v;
      }, easeOutCubic, 0.02);
      tween(0.01, 1, 0.6, (v) => f.scale.setScalar(v), easeOutBack, 0.05);
      if (step.value) {
        const lab = makeLabel(step.value);
        lab.position.set(0, fy + 0.85, 0);
        group.add(lab);
        frameLabels.push(lab);
        registerBob(lab);
        const lm = lab.material as THREE.SpriteMaterial;
        lm.opacity = 0;
        tween(0, 1, 0.4, (v) => {
          lm.opacity = v;
        }, easeOutCubic, 0.2);
      }
    } else if (step.action === 'pop') {
      const f = frames.pop();
      const lab = frameLabels.pop();
      if (f) popAway(f, lab);
      if (frames.length) colorTo(frames[frames.length - 1], ACCENT, 0.5);
    } else if (step.action === 'write') {
      const i = step.index ?? 0;
      if (section.preset === 'array' && cells[i] && cellLabels[i]) {
        if (step.value !== undefined) updateLabel(cellLabels[i], step.value);
        flash(cells[i], 0xa78bfa);
        ringPulse(cells[i].position.x, cells[i].position.z);
      } else if (section.preset === 'stack' && frameLabels[i] && frames[i]) {
        if (step.value !== undefined) updateLabel(frameLabels[i], step.value);
        flash(frames[i], 0xa78bfa);
        ringPulse(frames[i].position.x, frames[i].position.z);
      }
    } else if (step.action === 'highlight') {
      const i = step.index ?? 0;
      if (cells[i]) {
        flash(cells[i], 0xa78bfa);
        ringPulse(cells[i].position.x, cells[i].position.z);
      }
      if (frames[i]) {
        flash(frames[i], 0xa78bfa);
        ringPulse(frames[i].position.x, frames[i].position.z);
      }
    } else if (step.action === 'point') {
      aimArrow(step.index ?? 0);
      const t = targets[step.index ?? 0];
      if (t) {
        flash(t, 0xa78bfa);
        ringPulse(t.position.x, t.position.z);
      }
    }
  }

  reset();

  let raf = 0;
  const clock = new THREE.Clock();
  function tick() {
    clockNow += clock.getDelta();
    for (let i = tweens.length - 1; i >= 0; i--) {
      const tw = tweens[i];
      if (clockNow < tw.t0) continue;
      const k = Math.min(1, (clockNow - tw.t0) / tw.dur);
      tw.apply(tw.from + (tw.to - tw.from) * tw.ease(k));
      if (k >= 1) {
        tweens.splice(i, 1);
        tw.done?.();
      }
    }
    for (const b of bobbers) {
      b.obj.position.y = b.baseY + Math.sin(clockNow * 1.7 + b.phase) * 0.045;
    }
    controls.update();
    renderer.render(scene, camera);
    raf = requestAnimationFrame(tick);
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
    setSpin: (on: boolean) => {
      spinEnabled = on;
      controls.autoRotate = on;
    },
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
  const [spin, setSpin] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    let eng: Engine | null = null;
    try {
      eng = buildEngine(el, section, setNote);
    } catch {
      eng = null;
    }
    if (!eng) {
      setFailed(true);
      return;
    }
    engineRef.current = eng;
    return () => {
      eng?.dispose();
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

  function toggleSpin() {
    const next = !spin;
    setSpin(next);
    engineRef.current?.setSpin(next);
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
              <Pause size={14} strokeWidth={2.4} aria-hidden={true} />
            ) : (
              <Play size={14} strokeWidth={2.4} aria-hidden={true} />
            )}
            {playing ? 'Pause' : 'Play'}
          </button>
          <button className="nm-btn" onClick={reset} aria-label="Reset memory scene">
            <RotateCcw size={14} strokeWidth={2.2} aria-hidden={true} />
            Reset
          </button>
          <button
            className={`nm-btn${spin ? ' is-active' : ''}`}
            onClick={toggleSpin}
            aria-pressed={spin}
            aria-label={spin ? 'Disable auto-rotate' : 'Enable auto-rotate'}
          >
            <Orbit size={14} strokeWidth={2.2} aria-hidden={true} />
            Auto-rotate
          </button>
        </div>
      )}
      <div className="mem3d-note" aria-live="polite">{note}</div>
    </div>
  );
}
