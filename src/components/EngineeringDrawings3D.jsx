import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  ArrowUpRight,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  X,
} from 'lucide-react';

const s = (inches) => inches / 48;
const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const segProgress = (t, a, b) => clamp((t - a) / (b - a));
const easeInOutCubic = (x) =>
  x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

const EDGE_COLOR = new THREE.Color('#013366');
const METAL_EDGE_MUTED = new THREE.Color('#8FA1B5');

class PartBuilder {
  constructor() {
    this.meshes = [];
    this.lines = [];
    this.reach = 0;
  }

  add(geom, mat = 'concrete') {
    this.meshes.push({ geom, mat });
    const edges = new THREE.EdgesGeometry(geom, 25);
    const pos = edges.attributes.position.array;
    for (let i = 0; i < pos.length; i += 1) this.lines.push(pos[i]);
    edges.dispose();
    geom.computeBoundingBox();
    const box = geom.boundingBox;
    if (box && mat !== 'pipe') {
      this.reach = Math.max(
        this.reach,
        box.max.x,
        -box.min.x,
        0.6 * box.max.z,
        -0.6 * box.min.z
      );
    }
  }

  seg(a, b) {
    this.lines.push(a[0], a[1], a[2], b[0], b[1], b[2]);
  }

  circle(r, y, segs = 64) {
    for (let i = 0; i < segs; i += 1) {
      const a0 = (i / segs) * Math.PI * 2;
      const a1 = ((i + 1) / segs) * Math.PI * 2;
      this.seg(
        [r * Math.cos(a0), y, r * Math.sin(a0)],
        [r * Math.cos(a1), y, r * Math.sin(a1)]
      );
    }
  }

  rectXZ(x0, z0, x1, z1, y) {
    this.seg([x0, y, z0], [x1, y, z0]);
    this.seg([x1, y, z0], [x1, y, z1]);
    this.seg([x1, y, z1], [x0, y, z1]);
    this.seg([x0, y, z1], [x0, y, z0]);
  }

  done(id, label, spec, yIn, hIn, metal = false) {
    const edgeGeom = new THREE.BufferGeometry();
    edgeGeom.setAttribute('position', new THREE.Float32BufferAttribute(this.lines, 3));
    return {
      id,
      label,
      spec,
      y: s(yIn),
      h: s(hIn),
      reach: this.reach,
      metal,
      meshes: this.meshes,
      edges: edgeGeom,
    };
  }
}

function addRing(pb, opts, mat = 'concrete') {
  const rOut = s(opts.rOut);
  const rIn = s(opts.rIn);
  const rOutTop = s(opts.rOutTop ?? opts.rOut);
  const rInTop = s(opts.rInTop ?? opts.rIn);
  const h = s(opts.h);
  const y0 = s(opts.y0 ?? 0);
  const place = (g) => g.translate(0, y0 + h / 2, 0);

  pb.add(place(new THREE.CylinderGeometry(rOutTop, rOut, h, 56, 1, true)), mat);
  pb.add(place(new THREE.CylinderGeometry(rInTop, rIn, h, 56, 1, true)), mat);
  pb.add(new THREE.RingGeometry(rIn, rOut, 56).rotateX(Math.PI / 2).translate(0, y0, 0), mat);
  pb.add(
    new THREE.RingGeometry(rInTop, rOutTop, 56).rotateX(-Math.PI / 2).translate(0, y0 + h, 0),
    mat
  );

  for (let i = 0; i < 4; i += 1) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const c = Math.cos(a);
    const sn = Math.sin(a);
    pb.seg([rOut * c, y0, rOut * sn], [rOutTop * c, y0 + h, rOutTop * sn]);
  }
  const courses = opts.courses ?? 0;
  for (let i = 1; i < courses; i += 1) {
    pb.circle(rOut + 0.002, y0 + (h * i) / courses, 56);
  }
}

function addDisc(pb, rIn, hIn, y0In = 0, mat = 'concrete') {
  pb.add(
    new THREE.CylinderGeometry(s(rIn), s(rIn), s(hIn), 56).translate(
      0,
      s(y0In) + s(hIn) / 2,
      0
    ),
    mat
  );
}

function addBox(pb, w, d, h, y0 = 0, mat = 'concrete', x0 = 0, z0 = 0) {
  pb.add(
    new THREE.BoxGeometry(s(w), s(h), s(d)).translate(s(x0), s(y0) + s(h) / 2, s(z0)),
    mat
  );
}

function rectShape(w, d) {
  const sh = new THREE.Shape();
  sh.moveTo(-w / 2, -d / 2);
  sh.lineTo(w / 2, -d / 2);
  sh.lineTo(w / 2, d / 2);
  sh.lineTo(-w / 2, d / 2);
  sh.lineTo(-w / 2, -d / 2);
  return sh;
}

function addHollowBox(pb, wOut, dOut, wIn, dIn, h, y0 = 0, mat = 'concrete') {
  const outer = rectShape(s(wOut), s(dOut));
  const inner = rectShape(s(wIn), s(dIn));
  outer.holes.push(new THREE.Path(inner.getPoints()));
  const g = new THREE.ExtrudeGeometry(outer, { depth: s(h), bevelEnabled: false });
  g.rotateX(-Math.PI / 2).translate(0, s(y0), 0);
  pb.add(g, mat);
}

function addPipe(pb, axis, r, start, end, y) {
  const len = Math.abs(end - start);
  const mid = (start + end) / 2;
  const g = new THREE.CylinderGeometry(s(r), s(r), s(len), 36, 1, true);
  if (axis === 'x') g.rotateZ(Math.PI / 2).translate(s(mid), s(y), 0);
  else g.rotateX(Math.PI / 2).translate(0, s(y), s(mid));
  pb.add(g, 'pipe');
}

const DRAWING_STRUCTURES = [
  {
    id: 'catch-basin',
    tab: 'Catch Basin',
    code: 'CD-602-4.2',
    name: 'Catch Basin',
    standard: 'ASTM C478',
    round: false,
    sheet: '/images/drawings/peg-template-4-blue.webp',
    facts: 'ASTM C478 · 6" walls · Ø14" circular drainage outlets · heavy-duty grate assembly — straight from the drawing.',
    build: () => {
      const basin = new PartBuilder();
      addHollowBox(basin, 60, 43, 48, 31, 80);
      addBox(basin, 48, 31, 8);
      addPipe(basin, 'x', 7, 24, 42, 15);
      addPipe(basin, 'x', 7, -24, -42, 15);

      const frame = new PartBuilder();
      addHollowBox(frame, 54, 36, 48, 22, 5, 0, 'metal');
      addBox(frame, 54, 8, 8, 5, 'metal', 0, -14);

      const grate = new PartBuilder();
      addBox(grate, 47.75, 21.75, 2, 0, 'metal');
      const yTop = s(2.05);
      const cw = s(47.75) / 4;
      const cd = s(21.75) / 10;
      for (let r = 0; r < 4; r += 1) {
        for (let c = 0; c < 10; c += 1) {
          const x = -s(47.75) / 2 + r * cw + 0.12 * cw;
          const z = -s(21.75) / 2 + c * cd + 0.25 * cd;
          grate.rectXZ(x, z, x + 0.76 * cw, z + 0.5 * cd, yTop);
        }
      }

      return [
        basin.done('basin', 'Catch Basin', '48" × 31" inside · 72" deep', 0, 80),
        frame.done('frame', 'Frame & Hood', '54" × 36" frame · 22" × 48" access', 80, 13, true),
        grate.done('grate', 'Grate', '47.75" × 21.75" heavy-duty grate', 83, 2, true),
      ];
    },
  },
  {
    id: 'manhole',
    tab: 'Manhole',
    code: 'PE-MH-24',
    name: 'Concrete Manhole',
    standard: 'ASTM C478',
    round: true,
    sheet: '/images/drawings/temp-04.webp',
    facts: 'ASTM C478 · 6" min. thickness · 4,000 psi · ASTM A615 Grade 60 — straight from the drawing.',
    build: () => {
      const base = new PartBuilder();
      addRing(base, { rOut: 33, rIn: 24, h: 44, courses: 5 });
      addDisc(base, 24, 12);
      addPipe(base, 'z', 15, 24, 45, 27);
      addPipe(base, 'z', 15, -24, -45, 27);

      const riser = new PartBuilder();
      addRing(riser, { rOut: 30, rIn: 24, h: 47, courses: 6 });
      addPipe(riser, 'x', 6, -24, -40, 30);

      const cone = new PartBuilder();
      addRing(cone, { rOut: 30, rIn: 24, rOutTop: 18, rInTop: 12, h: 24 });

      const cover = new PartBuilder();
      addRing(cover, { rOut: 19, rIn: 12, h: 5 }, 'metal');
      addDisc(cover, 12, 4, 1, 'metal');
      const rGrid = s(11);
      const yTop = s(5.05);
      for (let e = -rGrid + s(2.2); e < rGrid; e += s(2.2)) {
        const chord = Math.sqrt(Math.max(0, rGrid * rGrid - e * e));
        cover.seg([e, yTop, -chord], [e, yTop, chord]);
        cover.seg([-chord, yTop, e], [chord, yTop, e]);
      }

      return [
        base.done('lower', 'Base Section', 'Max. pipe opening 30" dia. · 8" min. bench', 0, 44),
        riser.done('middle', 'Riser Section', "4' min. inside · keyways in cement mortar", 44, 47),
        cone.done('cone', 'Cone', '6" min. wall · 24" dia. opening', 91, 24),
        cover.done('cover', 'Cover & Frame', 'Access opening 24" dia. · max. depth 9 ft', 115, 5, true),
      ];
    },
  },
  {
    id: 'drainage-basin',
    tab: 'Drainage Basin',
    code: 'PCD-24-18',
    name: '24" Drainage Basin',
    standard: 'ASTM C913',
    round: false,
    sheet: '/images/drawings/temp-08-1.webp',
    facts: 'ASTM C913 · reinforced precast · 24" × 24" inside · 18" × 18" grate — straight from the drawing.',
    build: () => {
      const base = new PartBuilder();
      addHollowBox(base, 31.5, 31.5, 24, 24, 30.5);
      addBox(base, 24, 24, 3.5);
      const halfFace = s(31.5) / 2 + 0.002;
      for (const inset of [3, 4.5]) {
        const x0 = -s(31.5) / 2 + s(inset);
        const x1 = s(31.5) / 2 - s(inset);
        const y0 = s(inset);
        const y1 = s(30.5) - s(inset);
        for (let i = 0; i < 4; i += 1) {
          const ang = (i * Math.PI) / 2;
          const rot = (lx, ly) => [
            lx * Math.cos(ang) - halfFace * Math.sin(ang),
            ly,
            lx * Math.sin(ang) + halfFace * Math.cos(ang),
          ];
          base.seg(rot(x0, y0), rot(x1, y0));
          base.seg(rot(x1, y0), rot(x1, y1));
          base.seg(rot(x1, y1), rot(x0, y1));
          base.seg(rot(x0, y1), rot(x0, y0));
        }
      }

      const top = new PartBuilder();
      addHollowBox(top, 31.5, 31.5, 19.75, 19.75, 5);

      const frame = new PartBuilder();
      addHollowBox(frame, 19.75, 19.75, 18, 18, 2, 0, 'metal');

      const grate = new PartBuilder();
      addBox(grate, 18, 18, 1.5, 0, 'metal');
      const halfG = s(18) / 2;
      const gy = s(1.55);
      for (let i = 1; i <= 7; i += 1) {
        const r = (1.9 * halfG * i) / 7;
        const a = Math.max(0, r - halfG);
        const b = Math.min(r / 2, halfG);
        if (b <= a) continue;
        for (let q = 0; q < 4; q += 1) {
          const ang = (q * Math.PI) / 2;
          const rot = (lx, lz) => [
            lx * Math.cos(ang) - lz * Math.sin(ang),
            gy,
            lx * Math.sin(ang) + lz * Math.cos(ang),
          ];
          grate.seg(rot(a, -(r - a)), rot(b, -(r - b)));
          grate.seg(rot(-a, -(r - a)), rot(-b, -(r - b)));
        }
      }

      return [
        base.done('base', 'Base', '24" × 24" inside · 1½" panel recess', 0, 30.5),
        top.done('top', 'Top Section', '5" top section', 30.5, 5),
        frame.done('frame', 'Frame', '19¾" frame · 2" deep', 33.5, 2, true),
        grate.done('grate', 'Grate', '18" × 18" chevron grate', 34, 1.5, true),
      ];
    },
  },
  {
    id: 'drop-inlet',
    tab: 'Drop Inlet',
    code: 'DI-TC-40',
    name: 'Drop Inlet Type C',
    standard: 'ASTM C478',
    round: true,
    sheet: '/images/drawings/temp-10.webp',
    facts: "4'-0\" dia. min. · 6\" min. wall · 8\" min. cone · 7'-6\" standard depth — straight from the drawing.",
    build: () => {
      const slab = new PartBuilder();
      addDisc(slab, 32, 4);

      const barrel = new PartBuilder();
      addRing(barrel, { rOut: 30, rIn: 24, h: 51, courses: 6 });
      addPipe(barrel, 'x', 8, -24, -42, 29);
      const rDot = s(2);
      const zFace = s(30) + 0.003;
      for (let i = 0; i < 24; i += 1) {
        const a0 = (i / 24) * Math.PI * 2;
        const a1 = ((i + 1) / 24) * Math.PI * 2;
        barrel.seg(
          [rDot * Math.cos(a0), s(44) + rDot * Math.sin(a0), zFace],
          [rDot * Math.cos(a1), s(44) + rDot * Math.sin(a1), zFace]
        );
      }

      const cone = new PartBuilder();
      addRing(cone, { rOut: 30, rIn: 22, rOutTop: 19, rInTop: 11, h: 21 });

      const collar = new PartBuilder();
      addHollowBox(collar, 38, 38, 22, 22, 10);

      const frame = new PartBuilder();
      addHollowBox(frame, 28, 28, 22, 22, 4, 0, 'metal');
      addBox(frame, 21.75, 21.75, 3, 1, 'metal');
      const fy = s(4.05);
      for (let i = 1; i < 10; i += 1) {
        const x = -s(21.75) / 2 + (s(21.75) * i) / 10;
        frame.seg([x, fy, -s(21.75) / 2 + s(1.5)], [x, fy, s(21.75) / 2 - s(1.5)]);
      }

      return [
        slab.done('slab', 'Base Slab', '4" base slab', 0, 4),
        barrel.done('barrel', 'Barrel', "4'-0\" dia. min. · 6\" min. wall", 4, 51),
        cone.done('cone', 'Cone', "1'-6\" to 2' · 8\" min. wall", 55, 21),
        collar.done('collar', 'Top Collar', "10\" collar · 1'-10\" opening", 76, 10),
        frame.done('frame', 'Frame & Grate', '21¾" throat · square frame & grate', 86, 4, true),
      ];
    },
  },
];

const VIEW_MODES = [
  { id: 'build', label: 'Build', target: 0.25 },
  { id: 'open', label: 'Open', target: 0.42 },
  { id: 'parts', label: 'Parts', target: 0.58 },
  { id: 'drawing', label: 'Drawing', target: 0.92 },
];

const CYCLE_DURATION_MS = 12000;

function modeFromProgress(t) {
  if (t < 0.30) return 'build';
  if (t < 0.46) return 'open';
  if (t < 0.77) return 'parts';
  return 'drawing';
}

function makeConcreteTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#c8ccc6';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 4500; i += 1) {
      const shade = 172 + Math.floor(56 * Math.random());
      ctx.fillStyle = `rgba(${shade},${shade},${shade - 5},${0.22 + 0.28 * Math.random()})`;
      const sz = Math.random() < 0.08 ? 2 : 1;
      ctx.fillRect(Math.random() * 256, Math.random() * 256, sz, sz);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function EngineeringDrawings3D({ onOpenQuote, liteMode = false }) {
  const [productIdx, setProductIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [activeMode, setActiveMode] = useState('parts');
  const [webglFailed, setWebglFailed] = useState(liteMode);
  const [sheetOpen, setSheetOpen] = useState(false);

  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const labelRefs = useRef([]);
  const progressBarRef = useRef(null);
  const sheetOverlayRef = useRef(null);

  // Live animation refs (avoids React re-renders every animation frame)
  const progressRef = useRef(0.56); // start on exploded Parts view like reference
  const targetRef = useRef(null);
  const pausedRef = useRef(false);
  const dragYawRef = useRef(0);
  const dragStateRef = useRef({ active: false, startX: 0, startYaw: 0 });
  const activeModeRef = useRef('parts');

  const product = DRAWING_STRUCTURES[productIdx];

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const onEsc = (e) => {
      if (e.key === 'Escape') setSheetOpen(false);
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, []);

  // Three.js scene lifecycle per selected precast structure
  useEffect(() => {
    const stageEl = stageRef.current;
    const canvasEl = canvasRef.current;
    if (!stageEl || !canvasEl || webglFailed) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvasEl,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);

    // Balanced studio CAD lighting
    scene.add(new THREE.HemisphereLight('#ffffff', '#bfd0e2', 1.35));
    const keyLight = new THREE.DirectionalLight('#ffffff', 1.15);
    keyLight.position.set(6, 10, 8);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight('#dce8f5', 0.65);
    rimLight.position.set(-7, 5, -6);
    scene.add(rimLight);

    const concreteTex = makeConcreteTexture();
    const parts = product.build();
    setPartMeta(parts.map((p) => ({ id: p.id, label: p.label, spec: p.spec })));
    const totalH = parts.reduce((m, p) => Math.max(m, p.y + p.h), 0);
    const maxReach = parts.reduce((m, p) => Math.max(m, p.reach), 0);
    const explodeGap = Math.max(0.16 * totalH, 0.48);

    const groups = [];
    const rotGroups = [];
    const mats = [];

    parts.forEach((part) => {
      const mSet = {
        concrete: new THREE.MeshStandardMaterial({
          map: concreteTex,
          roughness: 0.9,
          side: THREE.DoubleSide,
          transparent: true,
        }),
        metal: new THREE.MeshStandardMaterial({
          color: '#252B33',
          roughness: 0.42,
          metalness: 0.68,
          side: THREE.DoubleSide,
          transparent: true,
        }),
        pipe: new THREE.MeshStandardMaterial({
          color: '#0B437D',
          roughness: 0.36,
          side: THREE.DoubleSide,
          transparent: true,
        }),
        edge: new THREE.LineBasicMaterial({
          color: EDGE_COLOR.clone(),
          transparent: true,
        }),
      };
      mats.push(mSet);

      const outer = new THREE.Group();
      const inner = new THREE.Group();
      part.meshes.forEach((m) => {
        inner.add(new THREE.Mesh(m.geom, mSet[m.mat]));
      });
      inner.add(new THREE.LineSegments(part.edges, mSet.edge));
      outer.add(inner);
      scene.add(outer);
      groups.push(outer);
      rotGroups.push(inner);
    });

    const resize = () => {
      const rect = stageEl.getBoundingClientRect();
      const w = Math.max(1, rect.width);
      const h = Math.max(1, rect.height);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(stageEl);

    const isoDir = new THREE.Vector3(6.8, 4.6, 9.2).normalize();
    const frontDir = new THREE.Vector3(0, 0.05, 1).normalize();
    const camDir = new THREE.Vector3();
    const lookTarget = new THREE.Vector3();
    const projVec = new THREE.Vector3();

    let rafId = 0;
    let lastTs = performance.now();
    let elapsed = 0;
    let advancing = false;

    const tick = (now) => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      elapsed += dt;

      // Advance timeline either toward clicked target or continuously (auto-advances tab on completion)
      if (targetRef.current !== null) {
        const diff = targetRef.current - progressRef.current;
        if (Math.abs(diff) < 0.002) {
          progressRef.current = targetRef.current;
          targetRef.current = null;
        } else {
          progressRef.current += diff * Math.min(1, dt * 6.5);
        }
      } else if (!pausedRef.current && !advancing) {
        const nextProgress = progressRef.current + (dt * 1000) / CYCLE_DURATION_MS;
        if (nextProgress >= 1) {
          advancing = true;
          progressRef.current = 0.01;
          dragYawRef.current = 0;
          activeModeRef.current = 'build';
          setActiveMode('build');
          setProductIdx((curr) => (curr + 1) % DRAWING_STRUCTURES.length);
          return;
        }
        progressRef.current = nextProgress;
      }

      const t = progressRef.current;
      const modeNow = modeFromProgress(t);
      if (modeNow !== activeModeRef.current) {
        activeModeRef.current = modeNow;
        setActiveMode(modeNow);
      }

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${t})`;
      }

      const assemblePhase = segProgress(t, 0, 0.28);
      const explodePhase =
        easeInOutCubic(segProgress(t, 0.28, 0.45)) *
        (1 - easeInOutCubic(segProgress(t, 0.72, 0.80)));
      const bpPhase = easeInOutCubic(segProgress(t, 0.68, 0.79));
      const sheetOpacity = easeInOutCubic(segProgress(t, 0.78, 0.86));

      const rect = stageEl.getBoundingClientRect();
      const viewW = Math.max(1, rect.width);
      const viewH = Math.max(1, rect.height);
      const isNarrow = viewW < 430;

      const count = parts.length;
      const stagger = 0.6 / count;
      const baseYaw = (1 - bpPhase) * (0.28 * Math.sin(elapsed * 0.45) + 0.35) + dragYawRef.current;

      const currentTotalH = totalH + explodePhase * explodeGap * (count - 1);
      const dist = Math.max(currentTotalH, 2.25 * maxReach) * (isNarrow ? 2.55 : 2.28);

      camDir.copy(isoDir).lerp(frontDir, bpPhase).normalize().multiplyScalar(dist);
      const midY = currentTotalH / 2;
      camera.position.set(camDir.x, camDir.y + midY, camDir.z);
      lookTarget.set(0, midY, 0);
      camera.lookAt(lookTarget);

      // Shift model slightly left so callouts sit cleanly on the right side (matching screenshot)
      const offsetX = isNarrow ? 0 : 0.16 * viewW;
      camera.setViewOffset(viewW, viewH, offsetX, 0, viewW, viewH);

      // Update each precast component transform & material opacity
      const projected = [];
      parts.forEach((part, idx) => {
        const gOuter = groups[idx];
        const gInner = rotGroups[idx];
        const mSet = mats[idx];

        const pieceProg = clamp((assemblePhase - idx * stagger) / 0.4);
        const dropEase = 1 - (1 + 2.2 * Math.pow(pieceProg - 1, 3) + 1.2 * Math.pow(pieceProg - 1, 2));
        const yPos = part.y + dropEase * (totalH + 2.2) + explodePhase * idx * explodeGap;

        gOuter.position.y = yPos;
        gOuter.visible = pieceProg > 0.005;
        gInner.rotation.y =
          baseYaw + (product.round ? (1 - bpPhase) * explodePhase * (idx % 2 ? 0.32 : -0.32) : 0);

        const fadeIn = Math.min(1, pieceProg * 3);
        const solidOp = fadeIn * (1 - 0.92 * bpPhase);
        mSet.concrete.opacity = solidOp;
        mSet.metal.opacity = solidOp;
        mSet.pipe.opacity = solidOp;
        mSet.concrete.depthWrite = bpPhase < 0.5;
        mSet.metal.depthWrite = bpPhase < 0.5;
        mSet.edge.opacity = fadeIn * ((part.metal ? 0.65 : 0.22) + bpPhase * 0.72);
        if (part.metal) mSet.edge.color.copy(METAL_EDGE_MUTED).lerp(EDGE_COLOR, bpPhase);

        // Compute screen position of right-side leader anchor
        projVec.set(part.reach + 0.08, yPos + part.h / 2, 0);
        projVec.project(camera);
        const sx = (projVec.x * 0.5 + 0.5) * viewW;
        const sy = (-projVec.y * 0.5 + 0.5) * viewH;
        const labelOp =
          segProgress(t, 0.42 + idx * 0.015, 0.48 + idx * 0.015) *
          (1 - segProgress(t, 0.72, 0.78));
        projected.push({ idx, sx, sy, labelOp });
      });

      // Prevent thin adjacent parts (e.g. Frame & Grate) from overlapping vertically
      const minGap = 54;
      for (let i = 1; i < projected.length; i += 1) {
        const prev = projected[i - 1];
        const curr = projected[i];
        // Parts are ordered bottom -> top, so curr.sy should sit above prev.sy
        if (prev.sy - curr.sy < minGap) {
          curr.sy = prev.sy - minGap;
        }
      }
      // Keep top label comfortably inside stage frame
      if (projected.length > 0 && projected[projected.length - 1].sy < 40) {
        const pushDown = 40 - projected[projected.length - 1].sy;
        projected.forEach((p) => {
          p.sy += pushDown;
        });
      }

      projected.forEach(({ idx, sx, sy, labelOp }) => {
        const el = labelRefs.current[idx];
        if (!el) return;
        const clampedX = Math.min(viewW * 0.56, Math.max(viewW * 0.26, sx));
        el.style.opacity = String(isNarrow ? 0 : labelOp);
        el.style.transform = `translate3d(${clampedX + (1 - labelOp) * 14}px, ${sy}px, 0) translateY(-50%)`;
      });

      if (sheetOverlayRef.current) {
        sheetOverlayRef.current.style.opacity = String(sheetOpacity);
        sheetOverlayRef.current.style.pointerEvents = sheetOpacity > 0.5 ? 'auto' : 'none';
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      parts.forEach((part) => {
        part.edges.dispose();
        part.meshes.forEach((m) => m.geom.dispose());
      });
      mats.forEach((mSet) => {
        Object.values(mSet).forEach((m) => m.dispose());
      });
      concreteTex.dispose();
      renderer.dispose();
    };
  }, [product, webglFailed]);

  const jumpToMode = (mode) => {
    setPaused(true);
    setActiveMode(mode.id);
    if (mode.id === 'build') {
      // Replay the drop-in assembly animation cleanly from frame 0
      progressRef.current = 0.01;
      targetRef.current = 0.28;
    } else {
      targetRef.current = mode.target;
    }
  };

  const handleSelectProduct = (idx) => {
    setProductIdx(idx);
    dragYawRef.current = 0;
    // Start fresh from exploded Parts view when switching tabs manually
    progressRef.current = 0.56;
    targetRef.current = null;
    activeModeRef.current = 'parts';
    setActiveMode('parts');
  };

  const handlePointerDown = (e) => {
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startYaw: dragYawRef.current,
    };
  };

  const handlePointerMove = (e) => {
    if (!dragStateRef.current.active) return;
    const dx = e.clientX - dragStateRef.current.startX;
    dragYawRef.current = dragStateRef.current.startYaw + dx * 0.01;
  };

  const handlePointerUp = () => {
    dragStateRef.current.active = false;
  };

  const [partMeta, setPartMeta] = useState([]);

  return (
    <section
      id="engineering-drawings"
      aria-label="Interactive 3D Precast Engineering Drawings"
      className="w-full bg-white border-b border-[#013366]/8 py-8 sm:py-10 md:py-11 scroll-mt-16"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(1,51,102,0.032) 1px, transparent 1px), linear-gradient(to bottom, rgba(1,51,102,0.032) 1px, transparent 1px)',
        backgroundSize: '2.5rem 2.5rem',
      }}
    >
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center">
          {/* LEFT: Editorial Title & Metrics */}
          <div className="md:col-span-5 space-y-4">
            <div className="pe-eyebrow-light">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C90B17] animate-pulse" />
              Dedicated Drawing Desk · Precast Engineers
            </div>

            <h2 className="font-display text-3xl sm:text-4xl md:text-[2.85rem] font-bold uppercase tracking-tight leading-[0.96] text-[#013366]">
              Precast Engineering
              <br />
              <span className="text-[#C90B17]">Drawings</span>
            </h2>

            <p className="text-xs sm:text-sm text-[#013366]/75 leading-relaxed max-w-md">
              Interactive 3D assemblies across 4 core precast structures. Watch each section{' '}
              <strong className="text-[#013366]">build</strong>,{' '}
              <strong className="text-[#013366]">open</strong>, explode into labeled{' '}
              <strong className="text-[#013366]">parts</strong>, or crossfade straight into the stamped CAD{' '}
              <strong className="text-[#013366]">drawing</strong> sheet.
            </p>

            {/* Compact KPI rail matching screenshot rhythm */}
            <div className="grid grid-cols-3 border-y border-[#013366]/10 py-3 max-w-sm">
              {[
                { val: '4', label: 'Structures' },
                { val: '16', label: '3D Parts' },
                { val: '4', label: 'CAD Sheets' },
              ].map((stat, i) => (
                <div
                  key={stat.label}
                  className={i > 0 ? 'pl-3.5 border-l border-[#013366]/12' : 'pr-2'}
                >
                  <div className="font-display text-2xl font-bold leading-none text-[#013366]">
                    {stat.val}
                  </div>
                  <div className="font-mono text-[0.5625rem] font-bold uppercase tracking-wider text-[#C90B17] mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <button
                type="button"
                onClick={() => setSheetOpen(true)}
                className="h-9 px-4 rounded-[0.25rem] bg-[#013366] hover:bg-[#C90B17] text-white font-mono text-[0.625rem] font-bold uppercase tracking-[0.14em] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                Open CAD Sheet
              </button>
              <button
                type="button"
                onClick={() =>
                  onOpenQuote?.({
                    code: product.code,
                    name: product.name,
                    categoryLabel: 'Engineering Drawing',
                  })
                }
                className="h-9 px-4 rounded-[0.25rem] border border-[#013366]/18 bg-white hover:bg-[#F4F8FC] text-[#013366] font-mono text-[0.625rem] font-bold uppercase tracking-[0.14em] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                Quote {product.code}
                <ArrowUpRight className="w-3.5 h-3.5 text-[#C90B17]" />
              </button>
            </div>
          </div>

          {/* RIGHT: Interactive 3D Exploded Viewer Card */}
          <div className="md:col-span-7">
            <div className="rounded-[0.375rem] border border-[#013366]/14 bg-white shadow-[0_0.875rem_2.25rem_rgba(1,51,102,0.08)] overflow-hidden">
              {/* Top 4-Structure Tabs */}
              <div className="grid grid-cols-4 bg-[#013366] divide-x divide-white/12">
                {DRAWING_STRUCTURES.map((item, idx) => {
                  const active = idx === productIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectProduct(idx)}
                      className={`py-2.5 px-2 font-display text-[0.6875rem] sm:text-xs font-bold uppercase tracking-wide transition-colors cursor-pointer truncate ${
                        active
                          ? 'bg-[#C90B17] text-white'
                          : 'text-white/85 hover:bg-[#002247] hover:text-white'
                      }`}
                    >
                      {item.tab}
                    </button>
                  );
                })}
              </div>

              {/* Interactive 3D Stage */}
              <div
                ref={stageRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerLeave={handlePointerUp}
                className="relative h-[22rem] sm:h-[25rem] md:h-[26rem] w-full bg-[#EDF4FB] overflow-hidden select-none cursor-grab active:cursor-grabbing"
              >
                {/* Top-left subtle sheet badge */}
                <div className="pointer-events-none absolute top-3 left-3 z-20 flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded-[0.1875rem] bg-white/90 border border-[#013366]/10 font-mono text-[0.5625rem] font-bold uppercase tracking-wider text-[#013366]">
                    {product.code}
                  </span>
                  <span className="hidden sm:inline px-2 py-0.5 rounded-[0.1875rem] bg-[#013366]/90 font-mono text-[0.5625rem] font-bold uppercase tracking-wider text-white">
                    {activeMode === 'drawing' ? 'CAD Sheet' : 'Drag To Rotate'}
                  </span>
                </div>

                {/* Reset drag orbit button */}
                {activeMode !== 'drawing' && (
                  <button
                    type="button"
                    onClick={() => {
                      dragYawRef.current = 0;
                    }}
                    title="Reset 3D angle"
                    aria-label="Reset 3D rotation"
                    className="absolute top-3 right-3 z-20 w-7 h-7 rounded-[0.25rem] bg-white/90 border border-[#013366]/12 hover:bg-[#013366] text-[#013366] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}

                {webglFailed ? (
                  <img
                    src={product.sheet}
                    alt={`${product.name} engineering drawing`}
                    className="w-full h-full object-contain p-3 bg-white"
                  />
                ) : (
                  <canvas
                    ref={canvasRef}
                    className="absolute inset-0 w-full h-full block"
                  />
                )}

                {/* Projected 3D part callout labels (Parts mode) */}
                {!webglFailed && (
                  <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
                    {partMeta.map((part, idx) => (
                      <div
                        key={`${product.id}-${part.id}`}
                        ref={(el) => {
                          labelRefs.current[idx] = el;
                        }}
                        style={{ opacity: 0 }}
                        className="absolute top-0 left-0 flex items-center gap-2 whitespace-nowrap transition-opacity duration-150"
                      >
                        <span className="block w-9 h-[1px] bg-[#C90B17]" />
                        <span className="block w-1.5 h-1.5 rounded-full bg-[#C90B17] -ml-2 shrink-0" />
                        <div className="leading-tight">
                          <div className="font-mono text-[0.5625rem] font-bold text-[#C90B17] tracking-widest">
                            0{idx + 1}
                          </div>
                          <div className="font-display text-[0.75rem] font-bold uppercase tracking-wide text-[#013366]">
                            {part.label}
                          </div>
                          <div className="font-mono text-[0.5625rem] text-[#013366]/70">
                            {part.spec}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Smoothly crossfaded CAD Drawing Sheet Overlay */}
                <div
                  ref={sheetOverlayRef}
                  style={{ opacity: 0, pointerEvents: 'none' }}
                  onClick={() => setSheetOpen(true)}
                  className="absolute inset-0 z-30 bg-white flex items-center justify-center p-2 sm:p-3 cursor-zoom-in transition-opacity duration-200"
                >
                  <img
                    src={product.sheet}
                    alt={`${product.name} CAD submittal sheet ${product.code}`}
                    className="max-w-full max-h-full object-contain"
                  />
                  <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-[0.25rem] bg-[#013366]/90 text-white font-mono text-[0.5625rem] font-bold uppercase tracking-wider inline-flex items-center gap-1">
                    <Maximize2 className="w-3 h-3" />
                    Expand Sheet
                  </span>
                </div>

                {/* Hairline cycle progress bar */}
                <div className="pointer-events-none absolute bottom-0 inset-x-0 h-[0.125rem] bg-[#013366]/10 z-30">
                  <div
                    ref={progressBarRef}
                    className="h-full w-full bg-[#C90B17] origin-left"
                    style={{ transform: 'scaleX(0.56)' }}
                  />
                </div>
              </div>

              {/* Bottom Mode Switcher Bar: [||] | Build | Open | Parts | Drawing */}
              <div className="flex items-stretch bg-[#013366] text-white border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    targetRef.current = null;
                    setPaused((p) => !p);
                  }}
                  aria-label={paused ? 'Play animation' : 'Pause animation'}
                  className="w-11 shrink-0 flex items-center justify-center border-r border-white/12 hover:bg-[#002247] transition-colors cursor-pointer"
                >
                  {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                </button>

                <div className="flex-1 grid grid-cols-4 divide-x divide-white/12">
                  {VIEW_MODES.map((m) => {
                    const active = activeMode === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => jumpToMode(m)}
                        className={`py-2.5 font-display text-[0.6875rem] sm:text-xs font-bold uppercase tracking-wide transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#C90B17] text-white'
                            : 'text-white/80 hover:bg-[#002247] hover:text-white'
                        }`}
                      >
                        {m.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Compact ASTM Spec Footer */}
              <div className="px-4 py-2.5 bg-white border-t border-[#013366]/8 flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-[0.625rem] sm:text-[0.6875rem] font-semibold text-[#013366]">
                  {product.facts}
                </p>
              </div>
            </div>

            {/* Mobile compact parts list (labels hide on very narrow canvas) */}
            <div className="sm:hidden mt-2.5 grid grid-cols-2 gap-1.5">
              {partMeta.map((part, idx) => (
                <div
                  key={`m-${part.id}`}
                  className="rounded-[0.25rem] border border-[#013366]/10 bg-[#F4F8FC] px-2.5 py-1.5"
                >
                  <div className="font-mono text-[0.5rem] font-bold text-[#C90B17]">
                    0{idx + 1} · {part.label}
                  </div>
                  <div className="font-mono text-[0.5rem] text-[#013366]/70 truncate">
                    {part.spec}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen CAD Drawing Lightbox */}
      {sheetOpen && (
        <div
          className="fixed inset-0 z-[180] bg-[#001833]/85 backdrop-blur-[0.125rem] flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSheetOpen(false)}
        >
          <div
            className="relative w-full max-w-6xl bg-white rounded-[0.375rem] border border-[#013366]/15 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-2.5 bg-[#013366] text-white">
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase">
                <span className="px-1.5 py-0.5 bg-[#C90B17] text-[0.625rem]">
                  {product.code}
                </span>
                <span>{product.name} — Submittal Drawing</span>
              </div>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                aria-label="Close drawing modal"
                className="w-7 h-7 rounded-[0.25rem] bg-white/10 hover:bg-[#C90B17] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-2 sm:p-4 bg-[#F4F8FC] max-h-[82vh] overflow-auto flex items-center justify-center">
              <img
                src={product.sheet}
                alt={`${product.name} full engineering drawing sheet`}
                className="w-full h-auto max-h-[76vh] object-contain bg-white border border-[#013366]/10"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
