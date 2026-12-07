import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { ExplodablePart, BondCylinder, AtomSphere } from "./SharedPrimitives";

export function EcosystemModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  const sunRef = useRef();
  useFrame((state, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.2;
    if (isPlaying && sunRef.current) sunRef.current.rotation.z += delta * 0.6;
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="sun" label="Quyosh energiyasi" basePosition={[-1.3, 1.35, -0.5]} explodeOffset={[-0.6, 0.8, -0.3]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <group ref={sunRef}>
          <AtomSphere radius={0.38} color="#FACC15" emissive="#F59E0B" />
        </group>
      </ExplodablePart>

      <ExplodablePart id="producers" label="Produtsentlar (O'simliklar)" basePosition={[-0.7, -0.2, 0]} explodeOffset={[-0.8, 0.4, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0, 1.15, 0]}>
        <mesh position={[0, -0.25, 0]} castShadow>
          <cylinderGeometry args={[0.12, 0.16, 0.9, 12]} />
          <meshStandardMaterial color="#78350F" />
        </mesh>
        <mesh position={[0, 0.45, 0]} castShadow>
          <coneGeometry args={[0.62, 1.1, 16]} />
          <meshStandardMaterial color="#22C55E" />
        </mesh>
        <mesh position={[0.6, 0.25, 0.45]} castShadow>
          <coneGeometry args={[0.4, 0.75, 16]} />
          <meshStandardMaterial color="#16A34A" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="consumers" label="Konsumentlar (Hayvonlar)" basePosition={[0.85, 0.1, 0.35]} explodeOffset={[0.9, 0.5, 0.4]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh castShadow>
          <boxGeometry args={[0.65, 0.38, 0.35]} />
          <meshStandardMaterial color="#F97316" />
        </mesh>
        <AtomSphere position={[0.38, 0.2, 0]} radius={0.18} color="#EA580C" />
      </ExplodablePart>

      <ExplodablePart id="decomposers" label="Redutsentlar (Tuproq)" basePosition={[0, -0.95, 0]} explodeOffset={[0, -0.75, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0, 0.35, 0]}>
        <mesh receiveShadow>
          <cylinderGeometry args={[1.7, 1.8, 0.25, 32]} />
          <meshStandardMaterial color="#8B5CF6" />
        </mesh>
      </ExplodablePart>
    </group>
  );
}

export function LivingOrganismsModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.24;
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="bacteria" label="Bakteriya" basePosition={[-1.4, 0, 0]} explodeOffset={[-0.9, 0.5, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <capsuleGeometry args={[0.2, 0.55, 8, 16]} />
          <meshStandardMaterial color="#06B6D4" />
        </mesh>
        <BondCylinder start={[0.4, 0, 0]} end={[0.85, 0.18, 0.1]} radius={0.025} color="#0891B2" />
      </ExplodablePart>

      <ExplodablePart id="fungi" label="Zamburug'" basePosition={[-0.45, 0, 0.5]} explodeOffset={[-0.3, 0.6, 0.7]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh position={[0, -0.2, 0]} castShadow>
          <cylinderGeometry args={[0.12, 0.15, 0.6, 14]} />
          <meshStandardMaterial color="#FEF3C7" />
        </mesh>
        <mesh position={[0, 0.18, 0]} castShadow>
          <sphereGeometry args={[0.42, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#F59E0B" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="plant" label="O'simlik" basePosition={[0.5, 0, -0.4]} explodeOffset={[0.4, 0.6, -0.6]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh position={[0, -0.15, 0]}>
          <cylinderGeometry args={[0.07, 0.09, 0.75, 12]} />
          <meshStandardMaterial color="#16A34A" />
        </mesh>
        <mesh position={[0.22, 0.15, 0]} rotation={[0, 0, -0.6]} scale={[1.3, 0.25, 0.7]}>
          <sphereGeometry args={[0.25, 16, 16]} />
          <meshStandardMaterial color="#22C55E" />
        </mesh>
        <mesh position={[-0.22, 0.25, 0]} rotation={[0, 0, 0.6]} scale={[1.3, 0.25, 0.7]}>
          <sphereGeometry args={[0.25, 16, 16]} />
          <meshStandardMaterial color="#22C55E" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="animal" label="Hayvon" basePosition={[1.4, 0, 0.2]} explodeOffset={[0.9, 0.5, 0.4]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh castShadow>
          <capsuleGeometry args={[0.24, 0.5, 8, 16]} />
          <meshStandardMaterial color="#EF4444" />
        </mesh>
        <AtomSphere position={[0.28, 0.35, 0]} radius={0.2} color="#DC2626" />
      </ExplodablePart>
    </group>
  );
}

export function PlantAnatomyModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.22;
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="root" label="Ildiz tizimi" basePosition={[0, -1.05, 0]} explodeOffset={[0, -0.8, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh rotation={[Math.PI, 0, 0]} castShadow>
          <coneGeometry args={[0.22, 0.9, 12]} />
          <meshStandardMaterial color="#A16207" />
        </mesh>
        <BondCylinder start={[0, 0.1, 0]} end={[0.5, -0.35, 0.2]} radius={0.05} color="#92400E" />
        <BondCylinder start={[0, 0.05, 0]} end={[-0.5, -0.4, -0.15]} radius={0.05} color="#92400E" />
      </ExplodablePart>

      <ExplodablePart id="stem" label="Poya" basePosition={[0, 0, 0]} explodeOffset={[0, 0, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh castShadow>
          <cylinderGeometry args={[0.1, 0.14, 1.5, 16]} />
          <meshStandardMaterial color="#15803D" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="leaf" label="Barglar" basePosition={[0, 0.15, 0]} explodeOffset={[0.85, 0.15, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0.7, 0.45, 0]}>
        <mesh position={[0.45, 0.1, 0]} rotation={[0, 0, -0.35]} scale={[1.5, 0.18, 0.7]} castShadow>
          <sphereGeometry args={[0.35, 18, 18]} />
          <meshStandardMaterial color="#22C55E" />
        </mesh>
        <mesh position={[-0.45, -0.15, 0]} rotation={[0, 0, 0.35]} scale={[1.5, 0.18, 0.7]} castShadow>
          <sphereGeometry args={[0.35, 18, 18]} />
          <meshStandardMaterial color="#22C55E" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="flower" label="Gul" basePosition={[0, 1.0, 0]} explodeOffset={[0, 0.85, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere radius={0.22} color="#FACC15" />
        {[0, 1, 2, 3, 4].map((i) => {
          const a = (i / 5) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 0.34, 0, Math.sin(a) * 0.34]} scale={[1, 0.25, 0.8]}>
              <sphereGeometry args={[0.22, 16, 16]} />
              <meshStandardMaterial color="#EC4899" />
            </mesh>
          );
        })}
      </ExplodablePart>
    </group>
  );
}

export function RootSystemModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.24;
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="taproot" label="Asosiy o'q ildiz" explode={explode} explodeOffset={[0, 0.4, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0, 1.1, 0]}>
        <mesh rotation={[Math.PI, 0, 0]} castShadow>
          <coneGeometry args={[0.28, 2.2, 16]} />
          <meshStandardMaterial color="#92400E" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="lateral" label="Yon ildizlar" explode={explode} explodeOffset={[0.85, 0, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[1.0, 0.3, 0]}>
        <BondCylinder start={[0, 0.45, 0]} end={[0.9, 0.05, 0.25]} radius={0.06} color="#B45309" />
        <BondCylinder start={[0, 0.2, 0]} end={[-0.95, -0.25, 0.1]} radius={0.055} color="#B45309" />
        <BondCylinder start={[0, -0.2, 0]} end={[0.75, -0.65, -0.3]} radius={0.05} color="#B45309" />
        <BondCylinder start={[0, -0.4, 0]} end={[-0.7, -0.8, -0.25]} radius={0.045} color="#B45309" />
      </ExplodablePart>

      <ExplodablePart id="hairs" label="Ildiz tukchalari" basePosition={[0, -0.45, 0]} explodeOffset={[-0.7, -0.2, 0.6]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const a = (i / 6) * Math.PI * 2;
          return (
            <BondCylinder
              key={i}
              start={[0, (i % 3) * 0.2 - 0.2, 0]}
              end={[Math.cos(a) * 0.55, (i % 3) * 0.2 - 0.28, Math.sin(a) * 0.55]}
              radius={0.018}
              color="#FDE047"
            />
          );
        })}
      </ExplodablePart>

      <ExplodablePart id="cap" label="Ildiz qini" basePosition={[0, -1.15, 0]} explodeOffset={[0, -0.7, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh rotation={[Math.PI, 0, 0]} castShadow>
          <coneGeometry args={[0.17, 0.35, 16]} />
          <meshStandardMaterial color="#F97316" />
        </mesh>
      </ExplodablePart>
    </group>
  );
}

export function StemLeafModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.22;
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="bark" label="Po'stloq va floema" basePosition={[-0.4, 0, 0]} explodeOffset={[-0.75, 0, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0, 1.05, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.72, 0.72, 1.3, 24, 1, true]} />
          <meshStandardMaterial color="#78350F" side={2} />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="cambium" label="Kambiy" basePosition={[-0.4, 0.05, 0]} explodeOffset={[0, 0.65, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0, 0.9, 0]}>
        <mesh>
          <cylinderGeometry args={[0.58, 0.58, 1.34, 24]} />
          <meshStandardMaterial color="#84CC16" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="xylem" label="Yog'ochlik (Yillik halqalar)" basePosition={[-0.4, 0.1, 0]} explodeOffset={[0, -0.65, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh>
          <cylinderGeometry args={[0.42, 0.42, 1.4, 24]} />
          <meshStandardMaterial color="#FDE68A" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="leaf-blade" label="Barg plastinkasi" basePosition={[0.85, 0.35, 0]} explodeOffset={[0.9, 0.4, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <BondCylinder start={[-0.65, -0.2, 0]} end={[0.1, 0, 0]} radius={0.05} color="#16A34A" />
        <mesh position={[0.45, 0.05, 0]} rotation={[0.2, 0, 0.1]} scale={[1.6, 0.12, 0.85]} castShadow>
          <sphereGeometry args={[0.52, 24, 24]} />
          <meshStandardMaterial color="#22C55E" />
        </mesh>
      </ExplodablePart>
    </group>
  );
}

export function PhotosynthesisModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  const beamRef = useRef();
  useFrame((state, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.22;
    if (isPlaying && beamRef.current) {
      beamRef.current.position.y = 1.15 + Math.sin(state.clock.elapsedTime * 3) * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="sunlight" label="Quyosh nuri" basePosition={[-0.9, 1.15, 0]} explodeOffset={[-0.6, 0.7, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <group ref={beamRef}>
          <AtomSphere radius={0.36} color="#FACC15" emissive="#F59E0B" />
          <BondCylinder start={[0, -0.3, 0]} end={[0.6, -1.0, 0]} radius={0.06} color="#FDE047" />
        </group>
      </ExplodablePart>

      <ExplodablePart id="chloroplast" label="Xloroplast (Xlorofill)" explode={explode} explodeOffset={[0, 0, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0, 0.7, 0]}>
        <mesh scale={[1.8, 0.55, 1.1]} castShadow>
          <sphereGeometry args={[0.85, 32, 32]} />
          <meshStandardMaterial color="#22C55E" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="inputs" label="H₂O va CO₂ kirishi" basePosition={[-1.35, -0.45, 0.45]} explodeOffset={[-0.8, -0.5, 0.5]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere position={[0, 0, 0]} radius={0.2} color="#38BDF8" />
        <AtomSphere position={[0.35, -0.2, 0.25]} radius={0.18} color="#64748B" />
      </ExplodablePart>

      <ExplodablePart id="outputs" label="O₂ va Glyukoza" basePosition={[1.3, 0.35, 0]} explodeOffset={[0.9, 0.5, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere position={[0, 0.35, 0]} radius={0.22} color="#38BDF8" emissive="#0284C7" />
        <mesh position={[0.15, -0.3, 0]}>
          <cylinderGeometry args={[0.28, 0.28, 0.14, 6]} />
          <meshStandardMaterial color="#F97316" />
        </mesh>
      </ExplodablePart>
    </group>
  );
}

export function FlowerStructureModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.24;
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="pistil" label="Urug'chi" basePosition={[0, 0.25, 0]} explodeOffset={[0, 0.95, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0, 0.85, 0]}>
        <AtomSphere position={[0, -0.2, 0]} radius={0.32} color="#84CC16" />
        <mesh position={[0, 0.25, 0]} castShadow>
          <cylinderGeometry args={[0.08, 0.12, 0.7, 16]} />
          <meshStandardMaterial color="#84CC16" />
        </mesh>
        <AtomSphere position={[0, 0.65, 0]} radius={0.14} color="#65A30D" />
      </ExplodablePart>

      <ExplodablePart id="stamen" label="Changchilar" explode={explode} explodeOffset={[0, 0.55, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0.8, 0.9, 0]}>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const a = (i / 6) * Math.PI * 2;
          const x = Math.cos(a) * 0.55;
          const z = Math.sin(a) * 0.55;
          return (
            <group key={i} position={[x, 0.2, z]}>
              <BondCylinder start={[0, -0.25, 0]} end={[0, 0.35, 0]} radius={0.03} color="#FEF08A" />
              <AtomSphere position={[0, 0.38, 0]} radius={0.11} color="#FACC15" />
            </group>
          );
        })}
      </ExplodablePart>

      <ExplodablePart id="petals" label="Tojbarglar" explode={explode} explodeOffset={[0.7, -0.1, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[1.3, 0.3, 0]}>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const a = (i / 6) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(a) * 1.0, 0.1, Math.sin(a) * 1.0]}
              rotation={[0, -a, 0.35]}
              scale={[1.4, 0.14, 0.85]}
              castShadow
            >
              <sphereGeometry args={[0.5, 20, 20]} />
              <meshStandardMaterial color="#EC4899" />
            </mesh>
          );
        })}
      </ExplodablePart>

      <ExplodablePart id="sepals" label="Kosachabarglar" basePosition={[0, -0.4, 0]} explodeOffset={[0, -0.75, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {[0, 1, 2, 3, 4].map((i) => {
          const a = (i / 5) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(a) * 0.55, 0, Math.sin(a) * 0.55]}
              rotation={[0, -a, -0.25]}
              scale={[1.2, 0.14, 0.45]}
            >
              <sphereGeometry args={[0.35, 14, 14]} />
              <meshStandardMaterial color="#16A34A" />
            </mesh>
          );
        })}
      </ExplodablePart>
    </group>
  );
}

export function InvertebratesModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.25;
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="head" label="Bosh va mo'ylovlar" basePosition={[1.05, 0.1, 0]} explodeOffset={[0.8, 0.2, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere radius={0.32} color="#F59E0B" />
        <BondCylinder start={[0.2, 0.2, 0.1]} end={[0.65, 0.55, 0.3]} radius={0.025} color="#78350F" />
        <BondCylinder start={[0.2, 0.2, -0.1]} end={[0.65, 0.55, -0.3]} radius={0.025} color="#78350F" />
      </ExplodablePart>

      <ExplodablePart id="thorax" label="Ko'krak bo'limi" basePosition={[0.3, 0.05, 0]} explodeOffset={[0, 0.4, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <capsuleGeometry args={[0.32, 0.45, 8, 16]} />
          <meshStandardMaterial color="#EA580C" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="abdomen" label="Qorin bo'limi" basePosition={[-0.85, -0.05, 0]} explodeOffset={[-0.8, 0, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh rotation={[0, 0, Math.PI / 2]} scale={[1, 1.35, 1]} castShadow>
          <capsuleGeometry args={[0.34, 0.85, 8, 16]} />
          <meshStandardMaterial color="#78350F" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="wings" label="Qanotlar va 6 oyoq" basePosition={[0.1, 0.3, 0]} explodeOffset={[0, 0.85, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh position={[-0.2, 0.25, 0.65]} rotation={[0.3, 0.2, 0]} scale={[1.6, 0.05, 0.65]}>
          <sphereGeometry args={[0.6, 16, 16]} />
          <meshStandardMaterial color="#38BDF8" transparent opacity={0.6} />
        </mesh>
        <mesh position={[-0.2, 0.25, -0.65]} rotation={[-0.3, -0.2, 0]} scale={[1.6, 0.05, 0.65]}>
          <sphereGeometry args={[0.6, 16, 16]} />
          <meshStandardMaterial color="#38BDF8" transparent opacity={0.6} />
        </mesh>
        {[-0.2, 0.2, 0.55].map((x, idx) => (
          <group key={idx}>
            <BondCylinder start={[x, -0.25, 0.2]} end={[x, -0.85, 0.7]} radius={0.03} color="#451A03" />
            <BondCylinder start={[x, -0.25, -0.2]} end={[x, -0.85, -0.7]} radius={0.03} color="#451A03" />
          </group>
        ))}
      </ExplodablePart>
    </group>
  );
}

export function SkeletonModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart, isHuman = false }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.22;
  });

  const skullKey = isHuman ? "skull" : "skull";
  const ribsKey = isHuman ? "ribcage" : "ribs";

  return (
    <group ref={groupRef}>
      <ExplodablePart id={skullKey} label={isHuman ? "Bosh suyagi" : "Bosh skeleti"} basePosition={[0, 1.35, 0]} explodeOffset={[0, 0.8, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere radius={0.36} color="#F8FAFC" />
      </ExplodablePart>

      <ExplodablePart id="spine" label="Umurtqa pog'onasi" explode={explode} explodeOffset={[0, 0, -0.6]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0, 0.6, -0.3]}>
        {[-0.6, -0.3, 0, 0.3, 0.6, 0.9].map((y, idx) => (
          <mesh key={idx} position={[0, y, Math.sin(idx * 0.7) * 0.06]} castShadow>
            <cylinderGeometry args={[0.11, 0.11, 0.2, 12]} />
            <meshStandardMaterial color="#E2E8F0" />
          </mesh>
        ))}
      </ExplodablePart>

      <ExplodablePart id={ribsKey} label="Ko'krak qafasi" basePosition={[0, 0.55, 0.1]} explodeOffset={[0, 0.2, 0.7]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {[-0.25, 0, 0.25].map((y, idx) => (
          <mesh key={idx} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.42 - idx * 0.03, 0.045, 10, 24]} />
            <meshStandardMaterial color="#CBD5E1" />
          </mesh>
        ))}
      </ExplodablePart>

      <ExplodablePart id="limbs" label="Oyoq-qo'l kamarlari" explode={explode} explodeOffset={[0.85, -0.2, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0.9, -0.9, 0]}>
        <BondCylinder start={[-0.45, 0.8, 0]} end={[-0.75, -0.1, 0]} radius={0.055} color="#94A3B8" />
        <BondCylinder start={[0.45, 0.8, 0]} end={[0.75, -0.1, 0]} radius={0.055} color="#94A3B8" />
        <BondCylinder start={[-0.25, -0.65, 0]} end={[-0.3, -1.65, 0]} radius={0.07} color="#94A3B8" />
        <BondCylinder start={[0.25, -0.65, 0]} end={[0.3, -1.65, 0]} radius={0.07} color="#94A3B8" />
      </ExplodablePart>
    </group>
  );
}

export function FishAnatomyModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.25;
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="body" label="Tana va suzgichlar" explode={explode} explodeOffset={[0, -0.45, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0, 0.95, 0]}>
        <mesh scale={[1.9, 0.75, 0.55]} castShadow>
          <sphereGeometry args={[0.9, 28, 28]} />
          <meshStandardMaterial color="#0EA5E9" transparent opacity={0.3} />
        </mesh>
        <mesh position={[-1.75, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <coneGeometry args={[0.48, 0.65, 4]} />
          <meshStandardMaterial color="#0284C7" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="gills" label="Jabralar" basePosition={[0.75, 0, 0.25]} explodeOffset={[0.6, 0.4, 0.65]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {[-0.1, 0, 0.1].map((x, idx) => (
          <mesh key={idx} position={[x, 0, 0]} rotation={[0, 0.4, 0]}>
            <torusGeometry args={[0.22, 0.04, 10, 20, Math.PI]} />
            <meshStandardMaterial color="#EF4444" />
          </mesh>
        ))}
      </ExplodablePart>

      <ExplodablePart id="swim-bladder" label="Suzgich pufagi" basePosition={[-0.15, 0.18, 0]} explodeOffset={[0, 0.85, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh scale={[1.6, 0.75, 0.75]}>
          <sphereGeometry args={[0.28, 20, 20]} />
          <meshStandardMaterial color="#E0F2FE" roughness={0.15} />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="heart" label="2 kamerali yurak" basePosition={[0.65, -0.22, 0]} explodeOffset={[0.6, -0.65, 0.3]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere radius={0.16} color="#DC2626" />
      </ExplodablePart>
    </group>
  );
}

export function BirdAnatomyModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.24;
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="wings" label="Qanot va patlar" explode={explode} explodeOffset={[0, 0.8, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[1.3, 0.5, 0]}>
        <mesh position={[0, 0.25, 1.05]} rotation={[0.25, 0, 0]} scale={[0.9, 0.08, 1.8]} castShadow>
          <sphereGeometry args={[0.6, 18, 18]} />
          <meshStandardMaterial color="#3B82F6" />
        </mesh>
        <mesh position={[0, 0.25, -1.05]} rotation={[-0.25, 0, 0]} scale={[0.9, 0.08, 1.8]} castShadow>
          <sphereGeometry args={[0.6, 18, 18]} />
          <meshStandardMaterial color="#3B82F6" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="keel" label="Toj suyagi va skelet" explode={explode} explodeOffset={[0, -0.65, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh scale={[1.4, 0.75, 0.7]} castShadow>
          <sphereGeometry args={[0.65, 24, 24]} />
          <meshStandardMaterial color="#F1F5F9" transparent opacity={0.45} />
        </mesh>
        <mesh position={[0.1, -0.42, 0]} scale={[1.2, 0.5, 0.15]}>
          <boxGeometry args={[0.8, 0.45, 0.4]} />
          <meshStandardMaterial color="#E2E8F0" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="air-sacs" label="O'pka va havo xaltachalari" basePosition={[-0.2, 0.1, 0]} explodeOffset={[-0.85, 0.4, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere position={[0.15, 0.1, 0.2]} radius={0.2} color="#38BDF8" />
        <AtomSphere position={[0.15, 0.1, -0.2]} radius={0.2} color="#38BDF8" />
        <AtomSphere position={[-0.3, 0, 0.18]} radius={0.18} color="#BAE6FD" />
        <AtomSphere position={[-0.3, 0, -0.18]} radius={0.18} color="#BAE6FD" />
      </ExplodablePart>

      <ExplodablePart id="heart" label="4 kamerali yurak" basePosition={[0.45, -0.1, 0]} explodeOffset={[0.8, -0.2, 0.4]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere radius={0.18} color="#EF4444" />
      </ExplodablePart>
    </group>
  );
}

export function MammalAnatomyModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  const diaphRef = useRef();
  useFrame((state, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.22;
    if (isPlaying && diaphRef.current) {
      diaphRef.current.position.y = -0.55 + Math.sin(state.clock.elapsedTime * 2.5) * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="brain" label="Bosh miya" basePosition={[0, 1.15, 0]} explodeOffset={[0, 0.85, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh scale={[1.15, 0.85, 1.25]} castShadow>
          <sphereGeometry args={[0.38, 24, 24]} />
          <meshStandardMaterial color="#F472B6" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="lungs" label="Alveolali o'pka" basePosition={[0, 0.15, 0]} explodeOffset={[0.85, 0.2, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh position={[-0.45, 0, 0]} scale={[0.8, 1.25, 0.8]} castShadow>
          <sphereGeometry args={[0.45, 20, 20]} />
          <meshStandardMaterial color="#FB7185" />
        </mesh>
        <mesh position={[0.45, 0, 0]} scale={[0.8, 1.25, 0.8]} castShadow>
          <sphereGeometry args={[0.45, 20, 20]} />
          <meshStandardMaterial color="#FB7185" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="heart" label="4 kamerali yurak" basePosition={[0.12, 0.05, 0.35]} explodeOffset={[0, 0.2, 0.85]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere radius={0.22} color="#DC2626" />
      </ExplodablePart>

      <ExplodablePart id="diaphragm" label="Diafragma" explode={explode} explodeOffset={[0, -0.75, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0, -0.95, 0]}>
        <mesh ref={diaphRef} position={[0, -0.55, 0]} scale={[1.15, 0.35, 0.9]}>
          <sphereGeometry args={[0.7, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#F59E0B" />
        </mesh>
      </ExplodablePart>
    </group>
  );
}

export function HeartCirculatoryModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  const pulseRef = useRef();
  useFrame((state, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.24;
    if (isPlaying && pulseRef.current) {
      const s = 1 + Math.sin(state.clock.elapsedTime * 5) * 0.045;
      pulseRef.current.scale.setScalar(s);
    }
  });

  return (
    <group ref={groupRef}>
      <group ref={pulseRef}>
        <ExplodablePart id="chambers" label="Qorinchalar" basePosition={[0, -0.25, 0]} explodeOffset={[0, -0.65, 0.3]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
          <mesh position={[-0.25, 0, 0]} scale={[0.9, 1.35, 0.85]} castShadow>
            <sphereGeometry args={[0.48, 24, 24]} />
            <meshStandardMaterial color="#DC2626" />
          </mesh>
          <mesh position={[0.25, -0.05, 0]} scale={[1, 1.45, 0.9]} castShadow>
            <sphereGeometry args={[0.52, 24, 24]} />
            <meshStandardMaterial color="#B91C1C" />
          </mesh>
        </ExplodablePart>

        <ExplodablePart id="atria" label="Bo'lmachalar" basePosition={[0, 0.45, 0]} explodeOffset={[0, 0.65, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
          <AtomSphere position={[-0.36, 0, 0]} radius={0.34} color="#F87171" />
          <AtomSphere position={[0.36, 0, 0]} radius={0.34} color="#EF4444" />
        </ExplodablePart>

        <ExplodablePart id="aorta" label="Aorta ravog'i" basePosition={[0.1, 0.95, 0]} explodeOffset={[0.45, 0.85, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
          <mesh rotation={[0, 0, 0]}>
            <torusGeometry args={[0.45, 0.12, 16, 32, Math.PI]} />
            <meshStandardMaterial color="#EF4444" />
          </mesh>
        </ExplodablePart>

        <ExplodablePart id="veins" label="Kovak venalar" basePosition={[-0.65, 0.55, -0.15]} explodeOffset={[-0.8, 0.5, -0.3]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
          <BondCylinder start={[0, -0.45, 0]} end={[0, 0.75, 0]} radius={0.11} color="#2563EB" />
        </ExplodablePart>
      </group>
    </group>
  );
}

export function RespiratorySystemModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  const lungsRef = useRef();
  useFrame((state, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.2;
    if (isPlaying && lungsRef.current) {
      const breathe = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.05;
      lungsRef.current.scale.set(breathe, breathe, breathe);
    }
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="trachea" label="Traxeya" basePosition={[0, 1.0, 0]} explodeOffset={[0, 0.8, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh castShadow>
          <cylinderGeometry args={[0.15, 0.15, 1.0, 18]} />
          <meshStandardMaterial color="#CBD5E1" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="bronchi" label="Bronx daraxti" basePosition={[0, 0.35, 0]} explodeOffset={[0, 0.4, 0.5]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <BondCylinder start={[0, 0.25, 0]} end={[-0.55, -0.25, 0]} radius={0.09} color="#60A5FA" />
        <BondCylinder start={[0, 0.25, 0]} end={[0.55, -0.25, 0]} radius={0.09} color="#60A5FA" />
      </ExplodablePart>

      <group ref={lungsRef}>
        <ExplodablePart id="lungs" label="O'pka bo'laklari" basePosition={[0, -0.1, 0]} explodeOffset={[0.8, 0, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0, 0.85, 0]}>
          <mesh position={[-0.7, 0, 0]} scale={[0.85, 1.35, 0.8]} castShadow>
            <sphereGeometry args={[0.58, 24, 24]} />
            <meshStandardMaterial color="#FB7185" transparent opacity={0.85} />
          </mesh>
          <mesh position={[0.7, 0, 0]} scale={[0.78, 1.3, 0.78]} castShadow>
            <sphereGeometry args={[0.55, 24, 24]} />
            <meshStandardMaterial color="#FB7185" transparent opacity={0.85} />
          </mesh>
        </ExplodablePart>
      </group>

      <ExplodablePart id="diaphragm" label="Diafragma" basePosition={[0, -1.0, 0]} explodeOffset={[0, -0.7, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh scale={[1.5, 0.32, 0.85]}>
          <sphereGeometry args={[0.75, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#F59E0B" />
        </mesh>
      </ExplodablePart>
    </group>
  );
}

export function DigestiveSystemModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.22;
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="esophagus" label="Qizilo'ngach" basePosition={[0, 1.15, 0]} explodeOffset={[0, 0.8, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh castShadow>
          <cylinderGeometry args={[0.1, 0.1, 0.95, 16]} />
          <meshStandardMaterial color="#F97316" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="stomach" label="Oshqozon" basePosition={[0.35, 0.4, 0.1]} explodeOffset={[0.8, 0.4, 0.3]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh rotation={[0, 0, -0.4]} scale={[1.25, 0.8, 0.7]} castShadow>
          <sphereGeometry args={[0.45, 24, 24]} />
          <meshStandardMaterial color="#EF4444" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="liver" label="Jigar" basePosition={[-0.45, 0.5, 0.2]} explodeOffset={[-0.85, 0.4, 0.3]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh rotation={[0, 0, 0.3]} scale={[1.2, 0.75, 0.7]} castShadow>
          <coneGeometry args={[0.5, 0.9, 12]} />
          <meshStandardMaterial color="#991B1B" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="intestines" label="Ichaklar" basePosition={[0, -0.55, 0]} explodeOffset={[0, -0.7, 0.4]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[0.62, 0.16, 16, 36]} />
          <meshStandardMaterial color="#FB923C" />
        </mesh>
        <mesh>
          <torusKnotGeometry args={[0.32, 0.09, 64, 12]} />
          <meshStandardMaterial color="#FDBA74" />
        </mesh>
      </ExplodablePart>
    </group>
  );
}

export function NervousSystemModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.24;
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="soma" label="Neyron tanasi" basePosition={[-1.15, 0, 0]} explodeOffset={[-0.75, 0.3, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere radius={0.45} color="#8B5CF6" />
        <AtomSphere position={[0, 0, 0.22]} radius={0.18} color="#4C1D95" />
      </ExplodablePart>

      <ExplodablePart id="dendrites" label="Dendritlar" basePosition={[-1.35, 0, 0]} explodeOffset={[-0.95, 0.5, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[-0.5, 0.8, 0]}>
        {[0, 1, 2, 3, 4].map((i) => {
          const a = (i - 2) * 0.6;
          return (
            <BondCylinder
              key={i}
              start={[0, 0, 0]}
              end={[-0.75, Math.sin(a) * 0.85, Math.cos(a) * 0.4]}
              radius={0.04}
              color="#06B6D4"
            />
          );
        })}
      </ExplodablePart>

      <ExplodablePart id="myelin" label="Akson va miyelin qobiq" basePosition={[0.15, 0, 0]} explodeOffset={[0, 0.5, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <BondCylinder start={[-0.9, 0, 0]} end={[1.1, 0, 0]} radius={0.05} color="#A78BFA" />
        {[-0.55, 0, 0.55].map((x, idx) => (
          <mesh key={idx} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <capsuleGeometry args={[0.14, 0.24, 8, 16]} />
            <meshStandardMaterial color="#FACC15" />
          </mesh>
        ))}
      </ExplodablePart>

      <ExplodablePart id="synapse" label="Sinaps uchlari" basePosition={[1.35, 0, 0]} explodeOffset={[0.85, 0, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {[-0.35, 0, 0.35].map((y, idx) => (
          <group key={idx}>
            <BondCylinder start={[-0.25, 0, 0]} end={[0.25, y, 0]} radius={0.03} color="#F472B6" />
            <AtomSphere position={[0.28, y, 0]} radius={0.11} color="#EC4899" />
          </group>
        ))}
      </ExplodablePart>
    </group>
  );
}

export function EvolutionModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.25;
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="ancestor" label="Umumiy ajdod" basePosition={[0, -1.0, 0]} explodeOffset={[0, -0.7, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh castShadow>
          <cylinderGeometry args={[0.18, 0.26, 0.85, 16]} />
          <meshStandardMaterial color="#92400E" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="branches" label="Divergensiya shoxlari" explode={explode} explodeOffset={[0, 0.2, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <BondCylinder start={[0, -0.6, 0]} end={[-0.85, 0.35, 0.2]} radius={0.09} color="#22C55E" />
        <BondCylinder start={[0, -0.6, 0]} end={[0.85, 0.35, -0.2]} radius={0.09} color="#16A34A" />
        <BondCylinder start={[-0.85, 0.35, 0.2]} end={[-1.25, 1.15, 0.5]} radius={0.06} color="#4ADE80" />
        <BondCylinder start={[0.85, 0.35, -0.2]} end={[1.2, 1.15, -0.5]} radius={0.06} color="#4ADE80" />
        <BondCylinder start={[0.85, 0.35, -0.2]} end={[0.2, 1.15, 0.4]} radius={0.06} color="#4ADE80" />
      </ExplodablePart>

      <ExplodablePart id="selection" label="Tabiiy tanlanish" explode={explode} explodeOffset={[0, 0.5, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere position={[-0.85, 0.35, 0.2]} radius={0.18} color="#F59E0B" />
        <AtomSphere position={[0.85, 0.35, -0.2]} radius={0.18} color="#F59E0B" />
      </ExplodablePart>

      <ExplodablePart id="modern" label="Zamonaviy turlar" basePosition={[0, 1.15, 0]} explodeOffset={[0, 0.8, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere position={[-1.25, 0, 0.5]} radius={0.22} color="#3B82F6" />
        <AtomSphere position={[0.2, 0, 0.4]} radius={0.22} color="#3B82F6" />
        <AtomSphere position={[1.2, 0, -0.5]} radius={0.22} color="#3B82F6" />
      </ExplodablePart>
    </group>
  );
}

export function PopulationGeneticsModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.24;
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="p2" label="Dominant (p²)" basePosition={[-1.0, 0, 0]} explodeOffset={[-0.7, 0.4, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0, 1.1, 0]}>
        <mesh position={[0, 0.2, 0]} castShadow>
          <boxGeometry args={[0.65, 1.6, 0.65]} />
          <meshStandardMaterial color="#2563EB" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="2pq" label="Geterozigota (2pq)" basePosition={[0, 0, 0]} explodeOffset={[0, 0.6, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0, 1.2, 0]}>
        <mesh position={[0, 0.35, 0]} castShadow>
          <boxGeometry args={[0.65, 1.9, 0.65]} />
          <meshStandardMaterial color="#8B5CF6" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="q2" label="Retsessiv (q²)" basePosition={[1.0, -0.35, 0]} explodeOffset={[0.7, 0.2, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh castShadow>
          <boxGeometry args={[0.65, 0.9, 0.65]} />
          <meshStandardMaterial color="#10B981" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="drift" label="Genlar dreyfi" basePosition={[0, -0.95, 0.95]} explodeOffset={[0, -0.4, 0.8]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {[-0.6, 0, 0.6].map((x, i) => (
          <AtomSphere key={i} position={[x, 0, 0]} radius={0.16} color="#F97316" />
        ))}
      </ExplodablePart>
    </group>
  );
}

export function EcosystemsEnergyModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.25;
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="tier-1" label="1-pog'ona: 100%" basePosition={[0, -0.9, 0]} explodeOffset={[0, -0.7, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh castShadow>
          <boxGeometry args={[2.8, 0.45, 2.8]} />
          <meshStandardMaterial color="#16A34A" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="tier-2" label="2-pog'ona: 10%" basePosition={[0, -0.35, 0]} explodeOffset={[0, -0.2, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh castShadow>
          <boxGeometry args={[2.0, 0.45, 2.0]} />
          <meshStandardMaterial color="#84CC16" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="tier-3" label="3-pog'ona: 1%" basePosition={[0, 0.2, 0]} explodeOffset={[0, 0.35, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh castShadow>
          <boxGeometry args={[1.25, 0.45, 1.25]} />
          <meshStandardMaterial color="#F59E0B" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="tier-4" label="4-pog'ona: 0,1%" basePosition={[0, 0.75, 0]} explodeOffset={[0, 0.85, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh castShadow>
          <coneGeometry args={[0.55, 0.6, 4]} />
          <meshStandardMaterial color="#EF4444" />
        </mesh>
      </ExplodablePart>
    </group>
  );
}

export function BiosphereModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  const ringRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.25;
    if (isPlaying && ringRef.current) ringRef.current.rotation.z += delta * 0.4;
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="hydrosphere" label="Gidrosfera (Okeanlar)" explode={explode} explodeOffset={[0, -0.4, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere radius={1.05} color="#2563EB" />
      </ExplodablePart>

      <ExplodablePart id="lithosphere" label="Litosfera (Quruqlik)" explode={explode} explodeOffset={[-0.75, 0.3, 0.4]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere position={[0.45, 0.45, 0.65]} radius={0.38} color="#16A34A" />
        <AtomSphere position={[-0.55, -0.25, 0.72]} radius={0.34} color="#16A34A" />
        <AtomSphere position={[0.1, 0.55, -0.75]} radius={0.36} color="#16A34A" />
      </ExplodablePart>

      <ExplodablePart id="atmosphere" label="Atmosfera va Ozon" explode={explode} explodeOffset={[0, 0.75, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0, 1.55, 0]}>
        <mesh>
          <sphereGeometry args={[1.38, 32, 32]} />
          <meshStandardMaterial color="#38BDF8" transparent opacity={0.22} />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="cycles" label="Moddalar aylanishi" explode={explode} explodeOffset={[0.6, 0.5, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <group ref={ringRef} rotation={[Math.PI / 3, 0.2, 0]}>
          <mesh>
            <torusGeometry args={[1.65, 0.045, 12, 48]} />
            <meshStandardMaterial color="#FACC15" />
          </mesh>
        </group>
      </ExplodablePart>
    </group>
  );
}
