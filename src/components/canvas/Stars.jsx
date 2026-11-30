import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

const STAR_COUNT = 1600;
const RADIUS = 1.2;

// Evenly spread random points inside a sphere (3 values per star).
const createStars = () => {
  const positions = new Float32Array(STAR_COUNT * 3);
  for (let i = 0; i < STAR_COUNT; i += 1) {
    let x, y, z;
    do {
      x = Math.random() * 2 - 1;
      y = Math.random() * 2 - 1;
      z = Math.random() * 2 - 1;
    } while (x * x + y * y + z * z > 1);
    positions.set([x * RADIUS, y * RADIUS, z * RADIUS], i * 3);
  }
  return positions;
};

const Stars = ({ animate }) => {
  const ref = useRef(null);
  const [positions] = useState(createStars);

  useFrame((state, delta) => {
    if (!animate) return;
    ref.current.rotation.x -= delta / 30;
    ref.current.rotation.y -= delta / 45;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <points ref={ref}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={positions}
            count={STAR_COUNT}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          transparent
          color="#f272c8"
          size={0.0025}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
};

const StarCanvas = () => {
  const animate = !window.matchMedia("(prefers-reduced-motion: reduce)")
    .matches;

  return (
    <Canvas
      // The near plane hides stars that would show up as large squares.
      camera={{ position: [0, 0, 1], near: 0.4 }}
      dpr={[1, 1.5]}
      frameloop={animate ? "always" : "demand"}
    >
      <Stars animate={animate} />
    </Canvas>
  );
};

export default StarCanvas;
