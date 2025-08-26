import React, { Suspense, useState } from "react";
import {
  ContactShadows,
  Html,
  useGLTF,
  Plane,
} from "@react-three/drei";

/* 3D model */
function Ferrari(props) {
  const { scene } = useGLTF("/models/ferrari.glb");
  
  // Optimize the model for better performance
  React.useEffect(() => {
    if (scene) {
      scene.traverse((child) => {
        if (child.isMesh) {
          child.frustumCulled = true;
          child.castShadow = true;
          child.receiveShadow = true;
        }
      });
    }
  }, [scene]);

  return (
    <primitive
      object={scene}
      position={[0, -0.35, 0]}
      rotation={[0, Math.PI / 7, 0]}
      scale={1}
      {...props}
    />
  );
}

/* Garage overhead lights */
function GarageLights() {
  return (
    <group>
      {/* Main overhead light - directly above car */}
      <pointLight
        position={[0, 8, 0]}
        intensity={3}
        color="#ff4444"
        distance={15}
        castShadow
        shadow-mapSize={[512, 512]}
      />
      
      {/* Additional red lights above car */}
      <pointLight
        position={[0, 10, 0]}
        intensity={2.5}
        color="#ff0000"
        distance={12}
        castShadow
      />
      
      <pointLight
        position={[0, 12, 0]}
        intensity={2}
        color="#ff2222"
        distance={10}
        castShadow
      />
      
      {/* Side garage lights */}
      <pointLight
        position={[-4, 6, 0]}
        intensity={1.5}
        color="#ff6666"
        distance={12}
        castShadow
      />
      
      <pointLight
        position={[4, 6, 0]}
        intensity={1.5}
        color="#ff6666"
        distance={12}
        castShadow
      />
      
      {/* Red accent lights */}
      <pointLight
        position={[0, 4, -6]}
        intensity={0.8}
        color="#ff0000"
        distance={8}
      />
      
      <pointLight
        position={[0, 4, 6]}
        intensity={0.8}
        color="#ff0000"
        distance={8}
      />
      
      {/* Additional red highlights above car */}
      <pointLight
        position={[-2, 9, 0]}
        intensity={1.8}
        color="#ff3333"
        distance={8}
        castShadow
      />
      
      <pointLight
        position={[2, 9, 0]}
        intensity={1.8}
        color="#ff3333"
        distance={8}
        castShadow
      />
    </group>
  );
}

/* Small black circle hotspot with side popup */
function Hotspot({ position = [0, 0, 0], carPart, resumeSection, targetId }) {
  const [hover, setHover] = useState(false);

  const go = () =>
    document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });

  return (
    <Html
      position={position}
      center
      distanceFactor={8}
      billboard
      occlude
      style={{ pointerEvents: "none" }}
    >
      <div
        className="relative"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{ pointerEvents: "auto" }}
      >
        {/* Small black circle */}
        <button
          onClick={go}
          className="relative z-10 h-3 w-3 rounded-full bg-black border border-white/30 shadow-lg hover:scale-110 transition-transform duration-200"
          aria-label={`Go to ${resumeSection}`}
        />
        
                   {/* Side popup with car part name and resume section - always faces camera */}
           {hover && (
             <div className="absolute left-6 top-1/2 -translate-y-1/2 whitespace-nowrap">
               <div className="bg-black/90 border border-white/20 rounded-lg px-3 py-2 shadow-xl">
                 <div className="text-xs font-semibold text-red-400 mb-1">{carPart} - {resumeSection}</div>
            </div>
          </div>
        )}
      </div>
    </Html>
  );
}

/* Ferrari logo on garage wall */
function FerrariLogo() {
  return (
    <group position={[0, 7, -14.9]}>
      {/* Logo background circle */}
      <mesh>
        <cylinderGeometry args={[2, 2, 0.1, 32]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      
      {/* Ferrari horse logo (simplified) */}
      <group position={[0, 0, 0.06]}>
        {/* Horse body */}
        <mesh>
          <boxGeometry args={[0.8, 1.2, 0.05]} />
          <meshStandardMaterial color="#000000" />
        </mesh>
        
        {/* Horse head */}
        <mesh position={[0, 0.8, 0]}>
          <boxGeometry args={[0.4, 0.6, 0.05]} />
          <meshStandardMaterial color="#000000" />
        </mesh>
        
        {/* Horse legs */}
        <mesh position={[-0.3, -0.6, 0]}>
          <boxGeometry args={[0.1, 0.8, 0.05]} />
          <meshStandardMaterial color="#000000" />
        </mesh>
        
        <mesh position={[0.3, -0.6, 0]}>
          <boxGeometry args={[0.1, 0.8, 0.05]} />
          <meshStandardMaterial color="#000000" />
        </mesh>
        
        {/* Horse tail */}
        <mesh position={[0, -1.1, 0]}>
          <boxGeometry args={[0.2, 0.4, 0.05]} />
          <meshStandardMaterial color="#000000" />
        </mesh>
      </group>
      
      {/* Logo text */}
      <Html position={[0, -2.5, 0.1]} center>
        <div className="text-center">
          <div className="text-black font-bold text-lg tracking-wider">FERRARI</div>
        </div>
      </Html>
    </group>
  );
}

export default function Showroom() {
  return (
    <>
      <Suspense fallback={null}>
        <Ferrari />
        
        {/* Much brighter lighting setup for better car visibility */}
        <ambientLight intensity={2.0} color="#ffffff" />
        
        {/* Main directional light for car highlights */}
        <directionalLight
          position={[3, 3, 2]}
          intensity={3.0}
          color="#ffffff"
          castShadow
          shadow-mapSize={[512, 512]}
        />
        
        {/* Additional bright light behind the car */}
        <directionalLight
          position={[-3, 2, -2]}
          intensity={2.0}
          color="#ffffff"
          castShadow
        />
        
        {/* Red accent lighting above car */}
        <pointLight
          position={[0, 8, 0]}
          intensity={2.0}
          color="#ff4444"
          distance={15}
          castShadow
        />
        
        {/* Additional red lights */}
        <pointLight
          position={[0, 10, 0]}
          intensity={1.5}
          color="#ff6666"
          distance={10}
        />
        
        <pointLight
          position={[-3, 6, 0]}
          intensity={1.2}
          color="#ff3333"
          distance={8}
        />
        
        <pointLight
          position={[3, 6, 0]}
          intensity={1.2}
          color="#ff3333"
          distance={8}
        />
        
        {/* Much lighter garage floor */}
        <Plane
          args={[20, 20]}
          position={[0, -1.5, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          receiveShadow
        >
          <meshStandardMaterial color="#3a3a3a" />
        </Plane>
        
        {/* Hotspots with car part names and resume sections */}
        <Hotspot 
          position={[1.15, 0.45, 0.35]} 
          carPart="Front Wheel" 
          resumeSection="Experience" 
          targetId="experience" 
        />
        <Hotspot 
          position={[-0.9, 0.9, -0.2]} 
          carPart="Cockpit" 
          resumeSection="Projects" 
          targetId="projects" 
        />
        <Hotspot 
          position={[0.6, 0.35, -1.2]} 
          carPart="Rear Wing" 
          resumeSection="Leadership" 
          targetId="leadership" 
        />

        {/* Simple Ferrari logo */}
        <Html position={[0, 7, -8]} center>
          <div className="text-center">
            <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center border-4 border-red-600">
              <div className="text-black font-bold text-sm tracking-wider">FERRARI</div>
            </div>
          </div>
        </Html>
      </Suspense>


    </>
  );
}

useGLTF.preload("/models/ferrari.glb");
