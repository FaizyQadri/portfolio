import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";

const MODEL = `${process.env.PUBLIC_URL}/planet/scene.gltf`;

const Earth = () => {
  const earth = useGLTF(MODEL);
  return <primitive object={earth.scene} scale={2.6} />;
};

const EarthCanvas = () => {
  const autoRotate = !window.matchMedia("(prefers-reduced-motion: reduce)")
    .matches;

  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 2]}
      camera={{ fov: 45, near: 0.1, far: 200, position: [-4, 3, 6] }}
    >
      <Suspense fallback={null}>
        <OrbitControls
          autoRotate={autoRotate}
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
        <Earth />
      </Suspense>
    </Canvas>
  );
};

export default EarthCanvas;
