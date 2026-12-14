import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import particleVertex from '../../shaders/particles.vert?raw';
import particleFragment from '../../shaders/particles.frag?raw';
import ribbonVertex from '../../shaders/ribbon.vert?raw';
import ribbonFragment from '../../shaders/ribbon.frag?raw';
import type { LoomEvent } from '../../lib/loomPaths';
import type { LoomPointer } from './SignalLoomCanvas2D';

const COLORS = { ink: '#241A2B', plum: '#6B3F73', lilac: '#B79BB8', pearl: '#F4F1F3' } as const;
interface Props {
  active: boolean;
  pointer: MutableRefObject<LoomPointer>;
  events: MutableRefObject<LoomEvent[]>;
  scroll: MutableRefObject<number>;
  onReady: () => void;
  onDowngrade: () => void;
}

function makeCurve(index: number, viewWidth: number, viewHeight: number) {
  const input = viewHeight * (.28 + (index % 4) * .145);
  const center = viewHeight * (.49 + Math.sin(index * 1.71) * .14);
  const output = viewHeight * (.3 + (index % 4) * .14);
  const x = (ratio: number) => -viewWidth / 2 + viewWidth * ratio;
  const y = (ratio: number) => viewHeight / 2 - viewHeight * ratio;
  return new THREE.CatmullRomCurve3([
    new THREE.Vector3(x(.22), y(input), 0),
    new THREE.Vector3(x(.4), y(input + Math.cos(index * 2.1) * viewHeight * .1), .03),
    new THREE.Vector3(x(.51), y(center + Math.sin(index * 1.3) * viewHeight * .1), .06),
    new THREE.Vector3(x(.66), y(output + (center - output) * .34), .02),
    new THREE.Vector3(x(.84), y(output), 0),
    new THREE.Vector3(x(.96), y(output), 0),
  ], false, 'catmullrom', .48);
}

function Ribbon({ index, pointer, events, scroll, viewWidth, viewHeight }: Props & { index: number; viewWidth: number; viewHeight: number }) {
  const curve = useMemo(() => makeCurve(index, viewWidth, viewHeight), [index, viewWidth, viewHeight]);
  const haloGeometry = useMemo(() => new THREE.TubeGeometry(curve, 72, .019, 5, false), [curve]);
  const coreGeometry = useMemo(() => new THREE.TubeGeometry(curve, 72, .0065, 4, false), [curve]);
  const tint = index % 3 === 0 ? COLORS.lilac : COLORS.plum;
  const makeMaterial = (opacity: number) => new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 }, uPulse: { value: 0 }, uPulseStart: { value: 0 }, uPulseOn: { value: 0 }, uScroll: { value: 0 },
      uViewHeight: { value: viewHeight }, uPointer: { value: new THREE.Vector2(.5, 0) },
      uTint: { value: new THREE.Color(tint) }, uPearl: { value: new THREE.Color(COLORS.pearl) }, uOpacity: { value: opacity },
    },
    vertexShader: ribbonVertex,
    fragmentShader: ribbonFragment,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const halo = useMemo(() => makeMaterial(.16), [viewHeight, tint]);
  const core = useMemo(() => makeMaterial(.68), [viewHeight, tint]);
  useEffect(() => () => { haloGeometry.dispose(); coreGeometry.dispose(); halo.dispose(); core.dispose(); }, [haloGeometry, coreGeometry, halo, core]);

  useFrame(({ clock }) => {
    const now = performance.now();
    let pulse = 0, pulseStart = 0, pulseOn = 0;
    for (const event of events.current) {
      if (event.id % 7 === index) {
        const progress = Math.max(0, Math.min(1, (now - event.startedAt) / event.duration));
        const origin = event.origin ?? { x: .22, y: .5 };
        pulseStart = Math.max(0, Math.min(.82, (origin.x - .22) / .75));
        pulse = pulseStart + (1 - pulseStart) * progress;
        pulseOn = 1;
      }
    }
    for (const material of [halo, core]) {
      material.uniforms.uTime.value = clock.elapsedTime;
      material.uniforms.uPulse.value = pulse;
      material.uniforms.uPulseStart.value = pulseStart;
      material.uniforms.uPulseOn.value = pulseOn;
      material.uniforms.uScroll.value = scroll.current;
      material.uniforms.uPointer.value.set(pointer.current.x, pointer.current.y - .5);
    }
  });

  return <>
    <mesh geometry={haloGeometry} material={halo} />
    <mesh geometry={coreGeometry} material={core} />
  </>;
}

function ParticleField({ viewWidth, viewHeight }: { viewWidth: number; viewHeight: number }) {
  const points = useRef<THREE.Points>(null);
  const material = useMemo(() => new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uPointScale: { value: 210 }, uPlum: { value: new THREE.Color(COLORS.plum) } },
    vertexShader: particleVertex, fragmentShader: particleFragment, transparent: true, depthWrite: false,
  }), []);
  const geometry = useMemo(() => {
    const count = 1200;
    const positions = new Float32Array(count * 3), phase = new Float32Array(count), speed = new Float32Array(count), size = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - .5) * viewWidth;
      positions[i * 3 + 1] = (Math.random() - .5) * viewHeight;
      positions[i * 3 + 2] = (Math.random() - .5) * .24;
      phase[i] = Math.random() * Math.PI * 2;
      speed[i] = .04 + Math.random() * .18;
      size[i] = .6 + Math.random() * 2.6;
    }
    const result = new THREE.BufferGeometry();
    result.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    result.setAttribute('aPhase', new THREE.BufferAttribute(phase, 1));
    result.setAttribute('aSpeed', new THREE.BufferAttribute(speed, 1));
    result.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
    return result;
  }, [viewWidth, viewHeight]);
  useEffect(() => () => { geometry.dispose(); material.dispose(); }, [geometry, material]);
  useFrame(({ clock }) => { material.uniforms.uTime.value = clock.elapsedTime; });
  return <points ref={points} geometry={geometry} material={material} frustumCulled={false} />;
}

function Loom({ pointer, events, scroll, onDowngrade }: Props) {
  const { viewport, size } = useThree();
  const group = useRef<THREE.Group>(null);
  const samples = useRef(0);
  const sampleStart = useRef(performance.now());
  const slowIntervals = useRef(0);
  const { width, height } = viewport;

  useFrame((state, delta) => {
    if (group.current) {
      const targetX = pointer.current.fine ? (pointer.current.y - .5) * .07 : Math.sin(state.clock.elapsedTime * .12) * .018;
      const targetY = pointer.current.fine ? (pointer.current.x - .5) * .07 : Math.cos(state.clock.elapsedTime * .1) * .02;
      group.current.rotation.x += (targetX - group.current.rotation.x) * .045;
      group.current.rotation.y += (targetY - group.current.rotation.y) * .045;
    }
    samples.current++;
    const elapsed = performance.now() - sampleStart.current;
    if (elapsed >= 1800) {
      const fps = samples.current * 1000 / elapsed;
      slowIntervals.current = fps < 45 ? slowIntervals.current + 1 : 0;
      samples.current = 0; sampleStart.current = performance.now();
      if (slowIntervals.current >= 2) onDowngrade();
    }
    if (delta > .12) slowIntervals.current++;
  });

  const ribbons = useMemo(() => Array.from({ length: 7 }, (_, index) => index), [width, height, size.width, size.height]);
  return <group ref={group}>
    <ParticleField viewWidth={width} viewHeight={height} />
    {ribbons.map((index) => <Ribbon key={index} index={index} {...{ active: true, pointer, events, scroll, onReady: () => undefined, onDowngrade }} viewWidth={width} viewHeight={height} />)}
  </group>;
}

export default function SignalLoomScene({ active, pointer, events, scroll, onReady, onDowngrade }: Props) {
  const rendered = useRef(false);
  return <Canvas
    className="signal-loom__canvas signal-loom__canvas--webgl"
    aria-hidden="true"
    dpr={[1, 1.75]}
    frameloop={active ? 'always' : 'never'}
    orthographic
    camera={{ position: [0, 0, 9], zoom: 100, near: .1, far: 30 }}
    gl={{ alpha: true, antialias: false, powerPreference: 'high-performance', stencil: false, depth: true }}
    fallback={<span className="sr-only">WebGL is unavailable; the static signal loom illustration is shown.</span>}
    onCreated={({ gl }) => {
      if (rendered.current) return;
      rendered.current = true;
      gl.setClearColor(COLORS.pearl, 0);
      onReady();
    }}
  >
    <Loom {...{ active, pointer, events, scroll, onReady, onDowngrade }} />
  </Canvas>;
}
