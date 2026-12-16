import { useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import orbVertex from '../../shaders/orb.vert?raw';
import orbFragment from '../../shaders/orb.frag?raw';
import swarmVertex from '../../shaders/swarm.vert?raw';
import swarmFragment from '../../shaders/swarm.frag?raw';
import type { StagePointer } from '../../lib/tempo';

interface Props { active: boolean; energy: number; impulse: number; pointer: MutableRefObject<StagePointer>; swirl: boolean; onDowngrade: () => void }

function palette(name: string) {
  const host = document.querySelector<HTMLElement>('.workflow-hero');
  return new THREE.Color(getComputedStyle(host ?? document.documentElement).getPropertyValue(`--${name}`).trim());
}

function OrbitSwarm({ tone, direction, energy }: { tone: 'plum' | 'lilac'; direction: number; energy: { current: number } }) {
  const material = useMemo(() => new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uEnergy: { value: .2 }, uTilt: { value: .38 * direction }, uColor: { value: new THREE.Color(1, 1, 1) } },
    vertexShader: swarmVertex, fragmentShader: swarmFragment, transparent: true, depthWrite: false,
  }), [direction]);
  const geometry = useMemo(() => {
    const count = 300;
    const positions = new Float32Array(count * 3);
    const phase = new Float32Array(count);
    const speed = new Float32Array(count);
    const size = new Float32Array(count);
    let seed = 8317 + direction * 97;
    const random = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 0x100000000; };
    for (let i = 0; i < count; i++) {
      positions[i * 3] = Math.cos(i / count * Math.PI * 2);
      positions[i * 3 + 1] = Math.sin(i / count * Math.PI * 2);
      positions[i * 3 + 2] = 0;
      phase[i] = random() * Math.PI * 2;
      speed[i] = .56 + random() * .36;
      size[i] = .8 + random() * 1.7;
    }
    const result = new THREE.BufferGeometry();
    result.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    result.setAttribute('aPhase', new THREE.BufferAttribute(phase, 1));
    result.setAttribute('aSpeed', new THREE.BufferAttribute(speed, 1));
    result.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
    return result;
  }, [direction]);
  useEffect(() => {
    material.uniforms.uColor.value.copy(palette(tone));
    return () => { geometry.dispose(); material.dispose(); };
  }, [geometry, material, tone]);
  useFrame(({ clock }) => {
    material.uniforms.uTime.value = clock.elapsedTime;
    material.uniforms.uEnergy.value = energy.current;
  });
  return <points geometry={geometry} material={material} frustumCulled={false}/>;
}

function OrbScene({ active, energyTarget, impulse, pointer, swirl, onDowngrade }: Omit<Props, 'energy'> & { energyTarget: number }) {
  const sphereRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const energy = useRef(.2);
  const velocity = useRef(0);
  const lastImpulse = useRef(impulse);
  const rippleAt = useRef(-10);
  const slowIntervals = useRef(0);
  const sampleStart = useRef(performance.now());
  const samples = useRef(0);
  const { size } = useThree();
  const material = useMemo(() => new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 }, uEnergy: { value: .2 }, uRipple: { value: 0 },
      uInk: { value: new THREE.Color(1, 1, 1) }, uPlum: { value: new THREE.Color(1, 1, 1) },
      uLilac: { value: new THREE.Color(1, 1, 1) }, uPearl: { value: new THREE.Color(1, 1, 1) }, uWhite: { value: new THREE.Color(1, 1, 1) },
    },
    vertexShader: orbVertex, fragmentShader: orbFragment, transparent: true,
  }), []);

  useEffect(() => {
    for (const name of ['ink', 'plum', 'lilac', 'pearl', 'white']) material.uniforms[`u${name[0].toUpperCase()}${name.slice(1)}`].value.copy(palette(name));
    return () => material.dispose();
  }, [material]);

  useEffect(() => {
    if (impulse !== lastImpulse.current) { lastImpulse.current = impulse; rippleAt.current = performance.now() / 1000; }
  }, [impulse]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, .05);
    const acceleration = (energyTarget - energy.current) * 120 - velocity.current * 14;
    velocity.current += acceleration * dt;
    energy.current += velocity.current * dt;
    material.uniforms.uTime.value = state.clock.elapsedTime;
    material.uniforms.uEnergy.value = energy.current;
    const ripple = state.clock.elapsedTime - rippleAt.current;
    material.uniforms.uRipple.value = ripple >= 0 && ripple < .85 ? ripple / .85 : 0;
    if (groupRef.current) {
      const fine = pointer.current.fine;
      const targetX = fine ? (pointer.current.x - .5) * .14 : 0;
      const targetY = fine ? (pointer.current.y - .5) * -.14 : 0;
      groupRef.current.position.x += (targetX - groupRef.current.position.x) * .08;
      groupRef.current.position.y += (targetY - groupRef.current.position.y) * .08;
      groupRef.current.rotation.y += ((swirl ? .34 : .035) - groupRef.current.rotation.y) * .025;
      groupRef.current.rotation.x += ((swirl ? -.22 : .03) - groupRef.current.rotation.x) * .025;
      const scale = 1 + Math.min(1.6, energy.current) * .0375;
      groupRef.current.scale.setScalar(scale);
    }
    if (active) {
      samples.current++;
      const elapsed = performance.now() - sampleStart.current;
      if (elapsed >= 1800) {
        const fps = samples.current * 1000 / elapsed;
        slowIntervals.current = fps < 45 ? slowIntervals.current + 1 : 0;
        samples.current = 0; sampleStart.current = performance.now();
        if (slowIntervals.current >= 2) onDowngrade();
      }
    }
  });

  return <group ref={groupRef}>
    <mesh ref={sphereRef}>
      <icosahedronGeometry args={[1, 64]}/>
      <primitive object={material} attach="material"/>
    </mesh>
    <OrbitSwarm tone="plum" direction={-1} energy={energy}/>
    <OrbitSwarm tone="lilac" direction={1} energy={energy}/>
  </group>;
}

export default function AiOrb(props: Props) {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const query = matchMedia('(max-width: 700px)');
    const sync = () => setMobile(query.matches);
    sync(); query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);
  return <Canvas className="workflow-orb__canvas" aria-hidden="true" dpr={mobile ? .75 : 1.25} frameloop={props.active ? 'always' : 'demand'} orthographic camera={{ position: [0, 0, 6], zoom: 102, near: .1, far: 20 }} gl={{ alpha: true, antialias: false, powerPreference: 'high-performance', stencil: false, depth: true }}>
    <OrbScene {...props} energyTarget={props.energy}/>
  </Canvas>;
}
