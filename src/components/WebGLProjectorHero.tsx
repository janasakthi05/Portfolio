import React, { useMemo, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function ProjectorCone({ pointer }: { pointer: React.MutableRefObject<{ x: number; y: number }> }) {
  const groupRef = useRef<THREE.Group>(null);
  const innerMatRef = useRef<THREE.ShaderMaterial>(null);

  const shaderArgs = useMemo(
    () => ({
      uniforms: {
        uTime: { value: 0 },
        uColorAmber: { value: new THREE.Color('#F5B041') },
        uColorTeal: { value: new THREE.Color('#2DD4BF') },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormal;
        void main() {
          vUv = uv;
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uColorAmber;
        uniform vec3 uColorTeal;
        varying vec2 vUv;
        varying vec3 vNormal;
        void main() {
          float verticalFade = smoothstep(0.0, 0.85, vUv.y) * smoothstep(1.0, 0.72, vUv.y);
          float edgeSoftness = pow(abs(vNormal.z), 1.4);
          float shimmer = 0.92 + 0.08 * sin(uTime * 1.1 + vUv.y * 5.0);
          vec3 col = mix(uColorTeal, uColorAmber, smoothstep(0.15, 0.85, vUv.y));
          float alpha = verticalFade * edgeSoftness * 0.14 * shimmer;
          gl_FragColor = vec4(col, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    }),
    []
  );

  useFrame(({ clock }) => {
    if (document.hidden) return;
    if (innerMatRef.current) {
      innerMatRef.current.uniforms.uTime.value = clock.getElapsedTime();
    }
    if (groupRef.current) {
      const targetRotZ = -pointer.current.x * 0.24;
      const targetRotX = 0.12 + pointer.current.y * 0.14;
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, targetRotZ, 0.04);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.04);
    }
  });

  return (
    <group ref={groupRef} position={[0, 3.2, -1.2]}>
      <mesh position={[0, -3.1, 0]}>
        <coneGeometry args={[3.4, 7.4, 40, 1, true]} />
        <shaderMaterial ref={innerMatRef} args={[shaderArgs]} />
      </mesh>
      <mesh position={[0, -2.9, 0]}>
        <coneGeometry args={[1.65, 6.8, 32, 1, true]} />
        <meshBasicMaterial
          color="#F5B041"
          transparent
          opacity={0.045}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

function DriftingDust({ pointer }: { pointer: React.MutableRefObject<{ x: number; y: number }> }) {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 220;

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const amber = new THREE.Color('#F5B041');
    const bone = new THREE.Color('#F2EEE6');
    const teal = new THREE.Color('#2DD4BF');

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 11;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 7;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 5;

      const pick = Math.random();
      const c = pick < 0.62 ? amber : pick < 0.88 ? bone : teal;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, []);

  useFrame(({ clock }) => {
    if (document.hidden || !pointsRef.current) return;
    const t = clock.getElapsedTime();
    pointsRef.current.rotation.y = t * 0.025 + pointer.current.x * 0.08;
    pointsRef.current.rotation.x = Math.sin(t * 0.15) * 0.03 + pointer.current.y * 0.05;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.042}
        vertexColors
        transparent
        opacity={0.72}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function VisibilityFrameloopController() {
  const { setFrameloop } = useThree();
  useEffect(() => {
    const handle = () => {
      setFrameloop(document.hidden ? 'never' : 'always');
    };
    handle();
    document.addEventListener('visibilitychange', handle);
    return () => document.removeEventListener('visibilitychange', handle);
  }, [setFrameloop]);
  return null;
}

const WebGLProjectorHero: React.FC = () => {
  const pointerRef = useRef({ x: 0, y: 0 });
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  if (webglFailed) return null;

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.2], fov: 46 }}
        gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            setWebglFailed(true);
          });
        }}
      >
        <VisibilityFrameloopController />
        <ProjectorCone pointer={pointerRef} />
        <DriftingDust pointer={pointerRef} />
        <Sparkles
          count={40}
          scale={[8, 4.5, 3]}
          size={1.3}
          speed={0.22}
          opacity={0.45}
          color="#F5B041"
        />
      </Canvas>
    </div>
  );
};

export default WebGLProjectorHero;
