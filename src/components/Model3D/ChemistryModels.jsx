import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { ExplodablePart, BondCylinder, AtomSphere } from "./SharedPrimitives";

export function StatesOfMatterModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const gasRef = useRef();
  const liqRef = useRef();
  useFrame((state) => {
    if (!isPlaying) return;
    const t = state.clock.elapsedTime;
    if (gasRef.current) {
      gasRef.current.children.forEach((child, idx) => {
        child.position.y = Math.sin(t * 3 + idx * 1.7) * 0.45;
        child.position.x = Math.cos(t * 2.4 + idx * 2.1) * 0.35;
      });
    }
    if (liqRef.current) {
      liqRef.current.children.forEach((child, idx) => {
        child.position.y = -0.35 + Math.sin(t * 2 + idx) * 0.06;
      });
    }
  });

  return (
    <group>
      <ExplodablePart id="solid" label="Qattiq holat" basePosition={[-1.65, 0, 0]} explodeOffset={[-0.7, 0.3, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0, 1.0, 0]}>
        <mesh>
          <boxGeometry args={[1.1, 1.5, 1.1]} />
          <meshStandardMaterial color="#94A3B8" transparent opacity={0.18} />
        </mesh>
        {[-0.28, 0, 0.28].map((x) =>
          [-0.55, -0.27, 0.01].map((y) =>
            [-0.28, 0.28].map((z) => (
              <AtomSphere key={`${x}-${y}-${z}`} position={[x, y, z]} radius={0.13} color="#2563EB" />
            ))
          )
        )}
      </ExplodablePart>

      <ExplodablePart id="liquid" label="Suyuq holat" basePosition={[0, 0, 0]} explodeOffset={[0, 0.45, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0, 1.0, 0]}>
        <mesh>
          <boxGeometry args={[1.1, 1.5, 1.1]} />
          <meshStandardMaterial color="#94A3B8" transparent opacity={0.18} />
        </mesh>
        <group ref={liqRef}>
          {[[-0.25, 0, 0.2], [0.2, 0, -0.2], [0, -0.2, 0], [-0.28, -0.3, -0.2], [0.28, -0.25, 0.22], [0.05, 0.1, 0.25]].map((p, idx) => (
            <AtomSphere key={idx} position={p} radius={0.15} color="#06B6D4" />
          ))}
        </group>
      </ExplodablePart>

      <ExplodablePart id="gas" label="Gaz holat" basePosition={[1.65, 0, 0]} explodeOffset={[0.7, 0.3, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0, 1.0, 0]}>
        <mesh>
          <boxGeometry args={[1.1, 1.5, 1.1]} />
          <meshStandardMaterial color="#94A3B8" transparent opacity={0.18} />
        </mesh>
        <group ref={gasRef}>
          {[0, 1, 2, 3, 4].map((i) => (
            <AtomSphere key={i} position={[0, 0, (i - 2) * 0.18]} radius={0.12} color="#F97316" />
          ))}
        </group>
      </ExplodablePart>
    </group>
  );
}

export function ParticleMovementModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  const mixRef = useRef();
  useFrame((state, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.18;
    if (isPlaying && mixRef.current) {
      const t = state.clock.elapsedTime;
      mixRef.current.children.forEach((c, idx) => {
        c.position.y = Math.sin(t * 2.5 + idx) * 0.45;
      });
    }
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="type-a" label="A modda" basePosition={[-1.05, 0, 0]} explodeOffset={[-0.75, 0, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {[-0.4, 0, 0.4].map((y, i) => (
          <AtomSphere key={i} position={[-0.15, y, (i - 1) * 0.25]} radius={0.17} color="#2563EB" />
        ))}
      </ExplodablePart>

      <ExplodablePart id="mixed" label="Diffuziya zonasi" explode={explode} explodeOffset={[0, 0.5, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0, 1.0, 0]}>
        <mesh>
          <boxGeometry args={[2.8, 1.4, 1.2]} />
          <meshStandardMaterial color="#CBD5E1" transparent opacity={0.2} />
        </mesh>
        <group ref={mixRef}>
          <AtomSphere position={[-0.2, 0.2, 0.15]} radius={0.15} color="#2563EB" />
          <AtomSphere position={[0.2, -0.2, -0.15]} radius={0.15} color="#F97316" />
          <AtomSphere position={[0, 0.3, -0.2]} radius={0.15} color="#8B5CF6" />
        </group>
      </ExplodablePart>

      <ExplodablePart id="type-b" label="B modda" basePosition={[1.05, 0, 0]} explodeOffset={[0.75, 0, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {[-0.4, 0, 0.4].map((y, i) => (
          <AtomSphere key={i} position={[0.15, y, (1 - i) * 0.25]} radius={0.17} color="#F97316" />
        ))}
      </ExplodablePart>
    </group>
  );
}

export function PhysicalPropertiesModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.2;
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="metal-dense" label="Mis (8,9 g/sm³)" basePosition={[-1.6, 0, 0]} explodeOffset={[-0.5, 0.35, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh castShadow>
          <boxGeometry args={[0.75, 0.75, 0.75]} />
          <meshStandardMaterial color="#EA580C" metalness={0.75} roughness={0.2} />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="metal-light" label="Alyuminiy (2,7 g/sm³)" basePosition={[-0.55, 0, 0]} explodeOffset={[-0.2, 0.55, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh castShadow>
          <boxGeometry args={[0.75, 0.75, 0.75]} />
          <meshStandardMaterial color="#94A3B8" metalness={0.8} roughness={0.25} />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="water-ref" label="Suv (1,0 g/sm³)" basePosition={[0.55, 0, 0]} explodeOffset={[0.2, 0.55, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh castShadow>
          <cylinderGeometry args={[0.42, 0.42, 0.85, 24]} />
          <meshStandardMaterial color="#06B6D4" transparent opacity={0.72} />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="wood-light" label="Yog'och (0,6 g/sm³)" basePosition={[1.6, 0.25, 0]} explodeOffset={[0.5, 0.35, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh castShadow>
          <boxGeometry args={[0.75, 0.75, 0.75]} />
          <meshStandardMaterial color="#A16207" roughness={0.85} />
        </mesh>
      </ExplodablePart>
    </group>
  );
}

export function PureAndMixturesModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.2;
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="pure" label="Sof modda (H₂O)" basePosition={[-1.4, 0, 0]} explodeOffset={[-0.7, 0.3, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0, 0.9, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.48, 0.48, 1.2, 24]} />
          <meshStandardMaterial color="#38BDF8" transparent opacity={0.6} />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="homogeneous" label="Gomogen aralashma" basePosition={[0, 0, 0]} explodeOffset={[0, 0.5, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0, 0.9, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.48, 0.48, 1.2, 24]} />
          <meshStandardMaterial color="#8B5CF6" transparent opacity={0.65} />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="heterogeneous" label="Geterogen (Qum + Suv)" basePosition={[1.4, 0, 0]} explodeOffset={[0.7, 0.3, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0, 0.9, 0]}>
        <mesh position={[0, 0.15, 0]}>
          <cylinderGeometry args={[0.48, 0.48, 0.9, 24]} />
          <meshStandardMaterial color="#38BDF8" transparent opacity={0.45} />
        </mesh>
        <mesh position={[0, -0.45, 0]}>
          <cylinderGeometry args={[0.46, 0.46, 0.3, 24]} />
          <meshStandardMaterial color="#F59E0B" />
        </mesh>
      </ExplodablePart>
    </group>
  );
}

export function FiltrationModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  const dropRef = useRef();
  useFrame((state, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.2;
    if (isPlaying && dropRef.current) {
      dropRef.current.position.y = -0.2 - ((state.clock.elapsedTime * 0.8) % 0.65);
    }
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="stand" label="Shtativ" basePosition={[-0.95, 0, 0]} explodeOffset={[-0.7, 0, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh position={[0, -1.1, 0]}>
          <boxGeometry args={[0.9, 0.1, 0.9]} />
          <meshStandardMaterial color="#475569" />
        </mesh>
        <mesh position={[-0.25, 0.1, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 2.4, 12]} />
          <meshStandardMaterial color="#64748B" />
        </mesh>
        <BondCylinder start={[-0.25, 0.45, 0]} end={[0.95, 0.45, 0]} radius={0.04} color="#475569" />
      </ExplodablePart>

      <ExplodablePart id="funnel" label="Voronka va filtr" basePosition={[0, 0.5, 0]} explodeOffset={[0, 0.75, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh rotation={[Math.PI, 0, 0]} castShadow>
          <coneGeometry args={[0.58, 0.85, 24, 1, true]} />
          <meshStandardMaterial color="#F8FAFC" side={2} />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="mixture" label="Loyqa aralashma" basePosition={[0, 0.65, 0]} explodeOffset={[0.6, 0.95, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.42, 0.45, 20]} />
          <meshStandardMaterial color="#B45309" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="filtrate" label="Tiniq filtrat" basePosition={[0, -0.75, 0]} explodeOffset={[0, -0.7, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere ref={dropRef} position={[0, 0.45, 0]} radius={0.07} color="#38BDF8" />
        <mesh castShadow>
          <cylinderGeometry args={[0.5, 0.5, 0.75, 24]} />
          <meshStandardMaterial color="#38BDF8" transparent opacity={0.68} />
        </mesh>
      </ExplodablePart>
    </group>
  );
}

export function EvaporationModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  const steamRef = useRef();
  useFrame((state, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.22;
    if (isPlaying && steamRef.current) {
      steamRef.current.children.forEach((s, i) => {
        s.position.y = ((state.clock.elapsedTime * 0.6 + i * 0.35) % 1.1);
      });
    }
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="flame" label="Spirt lampasi" basePosition={[0, -0.85, 0]} explodeOffset={[0, -0.75, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh position={[0, -0.3, 0]}>
          <cylinderGeometry args={[0.45, 0.55, 0.45, 20]} />
          <meshStandardMaterial color="#94A3B8" />
        </mesh>
        <mesh position={[0, 0.1, 0]}>
          <coneGeometry args={[0.16, 0.42, 16]} />
          <meshStandardMaterial color="#F97316" emissive="#EA580C" emissiveIntensity={0.7} />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="dish" label="Chinni kosacha" basePosition={[0, -0.1, 0]} explodeOffset={[0, 0.1, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh>
          <sphereGeometry args={[0.8, 24, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
          <meshStandardMaterial color="#F8FAFC" side={2} />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="crystals" label="Tuz kristallari" basePosition={[0, -0.25, 0]} explodeOffset={[0.85, 0.3, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {[[-0.2, 0, 0.1], [0.18, 0.05, -0.1], [0, 0, 0.25]].map((p, i) => (
          <mesh key={i} position={p} rotation={[0.4, 0.6, 0]}>
            <boxGeometry args={[0.2, 0.2, 0.2]} />
            <meshStandardMaterial color="#A78BFA" />
          </mesh>
        ))}
      </ExplodablePart>

      <ExplodablePart id="vapor" label="Suv bug'i" basePosition={[0, 0.35, 0]} explodeOffset={[0, 0.8, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <group ref={steamRef}>
          {[-0.3, 0, 0.3].map((x, i) => (
            <AtomSphere key={i} position={[x, i * 0.25, (i - 1) * 0.15]} radius={0.14} color="#BAE6FD" opacity={0.65} />
          ))}
        </group>
      </ExplodablePart>
    </group>
  );
}

export function PhysicalChemicalChangesModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.22;
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="physical" label="Fizik hodisa (Muz)" basePosition={[-1.1, 0, 0]} explodeOffset={[-0.75, 0.3, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh castShadow>
          <boxGeometry args={[0.9, 0.9, 0.9]} />
          <meshStandardMaterial color="#38BDF8" transparent opacity={0.65} />
        </mesh>
        <mesh position={[0, -0.52, 0]}>
          <cylinderGeometry args={[0.75, 0.75, 0.08, 24]} />
          <meshStandardMaterial color="#0EA5E9" transparent opacity={0.5} />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="chemical" label="Kimyoviy reaksiya" basePosition={[1.1, 0, 0]} explodeOffset={[0.75, 0.4, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh castShadow>
          <cylinderGeometry args={[0.55, 0.65, 1.15, 24]} />
          <meshStandardMaterial color="#F97316" transparent opacity={0.55} />
        </mesh>
        <AtomSphere position={[0, 0.85, 0]} radius={0.14} color="#FACC15" />
        <AtomSphere position={[0.2, 1.1, 0.1]} radius={0.1} color="#FDE047" />
      </ExplodablePart>

      <ExplodablePart id="precipitate" label="Cho'kma va rang" basePosition={[1.1, -0.45, 0]} explodeOffset={[0.75, -0.65, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh>
          <cylinderGeometry args={[0.58, 0.62, 0.25, 24]} />
          <meshStandardMaterial color="#10B981" />
        </mesh>
      </ExplodablePart>
    </group>
  );
}

export function AtomBasicModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const orbit1 = useRef();
  const orbit2 = useRef();
  const orbit3 = useRef();
  useFrame((_, delta) => {
    if (!isPlaying) return;
    if (orbit1.current) orbit1.current.rotation.z += delta * 1.4;
    if (orbit2.current) orbit2.current.rotation.z -= delta * 1.1;
    if (orbit3.current) orbit3.current.rotation.z += delta * 0.9;
  });

  return (
    <group>
      <ExplodablePart id="nucleus" label="Musbat yadro" explode={explode} explodeOffset={[0, 0.6, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere radius={0.42} color="#EF4444" emissive="#DC2626" />
      </ExplodablePart>

      <ExplodablePart id="orbits" label="Elektron orbitalar" explode={explode} explodeOffset={[0, -0.4, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[1.35, 0.7, 0]}>
        {[[0.4, 0.2, 0], [-0.5, 1.0, 0.2], [1.1, 0.3, -0.4]].map((rot, i) => (
          <mesh key={i} rotation={rot}>
            <torusGeometry args={[1.45, 0.025, 12, 64]} />
            <meshStandardMaterial color="#94A3B8" />
          </mesh>
        ))}
      </ExplodablePart>

      <ExplodablePart id="electrons" label="Elektronlar (-1)" explode={explode} explodeOffset={[0.6, 0.3, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[1.45, -0.4, 0]}>
        <group rotation={[0.4, 0.2, 0]}>
          <group ref={orbit1}><AtomSphere position={[1.45, 0, 0]} radius={0.14} color="#38BDF8" emissive="#0284C7" /></group>
        </group>
        <group rotation={[-0.5, 1.0, 0.2]}>
          <group ref={orbit2}><AtomSphere position={[-1.45, 0, 0]} radius={0.14} color="#38BDF8" emissive="#0284C7" /></group>
        </group>
        <group rotation={[1.1, 0.3, -0.4]}>
          <group ref={orbit3}><AtomSphere position={[0, 1.45, 0]} radius={0.14} color="#38BDF8" emissive="#0284C7" /></group>
        </group>
      </ExplodablePart>
    </group>
  );
}

export function MoleculeBasicModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.28;
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="oxygen" label="Kislorod (O₂) va CO₂" basePosition={[-1.0, 0.2, 0]} explodeOffset={[-0.7, 0.4, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere position={[-0.4, 0, 0]} radius={0.28} color="#EF4444" />
        <AtomSphere position={[0.4, 0, 0]} radius={0.28} color="#EF4444" />
        <BondCylinder start={[-0.4, 0, 0]} end={[0.4, 0, 0]} radius={0.07} color="#94A3B8" />
      </ExplodablePart>

      <ExplodablePart id="carbon" label="Uglerod (CO₂ / CH₄)" basePosition={[0.9, 0, 0]} explodeOffset={[0.7, 0.3, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere radius={0.34} color="#334155" />
      </ExplodablePart>

      <ExplodablePart id="hydrogen" label="Vodorod atomlari" basePosition={[0.9, 0, 0]} explodeOffset={[0.9, -0.35, 0.5]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {[[0, 0.72, 0], [0.68, -0.35, 0.2], [-0.68, -0.35, 0.2], [0, -0.35, -0.68]].map((p, i) => (
          <AtomSphere key={i} position={p} radius={0.2} color="#F8FAFC" />
        ))}
      </ExplodablePart>

      <ExplodablePart id="bonds" label="Kimyoviy bog'lar" basePosition={[0.9, 0, 0]} explodeOffset={[0.7, 0, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {[[0, 0.72, 0], [0.68, -0.35, 0.2], [-0.68, -0.35, 0.2], [0, -0.35, -0.68]].map((p, i) => (
          <BondCylinder key={i} start={[0, 0, 0]} end={p} radius={0.055} color="#94A3B8" />
        ))}
      </ExplodablePart>
    </group>
  );
}

export function ChemicalElementsModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.2;
  });

  const blocks = [
    { id: "el-h", label: "H (1)", pos: [-1.5, 0.2, 0], color: "#F8FAFC", size: 0.55 },
    { id: "el-c", label: "C (12)", pos: [-0.5, 0.2, 0], color: "#334155", size: 0.75 },
    { id: "el-o", label: "O (16)", pos: [0.5, 0.2, 0], color: "#EF4444", size: 0.85 },
    { id: "el-fe", label: "Fe (56)", pos: [1.55, 0.2, 0], color: "#F59E0B", size: 1.05 }
  ];

  return (
    <group ref={groupRef}>
      {blocks.map((b, i) => (
        <ExplodablePart
          key={b.id}
          id={b.id}
          label={b.label}
          basePosition={b.pos}
          explodeOffset={[(i - 1.5) * 0.4, 0.5, 0]}
          explode={explode}
          showLabels={showLabels}
          selectedPart={selectedPart}
          onSelectPart={onSelectPart}
        >
          <mesh castShadow>
            <boxGeometry args={[0.78, b.size + 0.4, 0.78]} />
            <meshStandardMaterial color={b.color} />
          </mesh>
          <AtomSphere position={[0, (b.size + 0.4) / 2 + 0.28, 0]} radius={0.2} color={b.color} />
        </ExplodablePart>
      ))}
    </group>
  );
}

export function WaterMoleculeModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.3;
  });

  const angle = (104.5 / 2) * (Math.PI / 180);
  const dist = 1.05;
  const h1 = [Math.sin(angle) * dist, -Math.cos(angle) * dist, 0];
  const h2 = [-Math.sin(angle) * dist, -Math.cos(angle) * dist, 0];

  return (
    <group ref={groupRef}>
      <ExplodablePart id="oxygen" label="Kislorod (O, δ⁻)" basePosition={[0, 0.3, 0]} explodeOffset={[0, 0.7, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere radius={0.5} color="#EF4444" />
      </ExplodablePart>

      <ExplodablePart id="hydrogen" label="Vodorod (2×H, δ⁺)" basePosition={[0, 0.3, 0]} explodeOffset={[0, -0.6, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0.9, -0.7, 0]}>
        <AtomSphere position={h1} radius={0.28} color="#F8FAFC" />
        <AtomSphere position={h2} radius={0.28} color="#F8FAFC" />
      </ExplodablePart>

      <ExplodablePart id="covalent" label="Qutbli kovalent bog' (104,5°)" basePosition={[0, 0.3, 0]} explodeOffset={[0, 0, 0.5]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <BondCylinder start={[0, 0, 0]} end={h1} radius={0.075} color="#38BDF8" />
        <BondCylinder start={[0, 0, 0]} end={h2} radius={0.075} color="#38BDF8" />
      </ExplodablePart>

      <ExplodablePart id="h-bond" label="Vodorod bog'i" basePosition={[0, 1.35, 0]} explodeOffset={[0, 0.9, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <BondCylinder start={[0, -0.65, 0]} end={[0, -0.05, 0]} radius={0.035} color="#FACC15" />
        <AtomSphere position={[0, 0.1, 0]} radius={0.22} color="#F8FAFC" opacity={0.8} />
      </ExplodablePart>
    </group>
  );
}

export function ChemicalReactionsModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.22;
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="reactant-h2" label="2H₂" basePosition={[-1.5, 0.3, 0]} explodeOffset={[-0.8, 0.4, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere position={[-0.22, 0.3, 0]} radius={0.18} color="#F8FAFC" />
        <AtomSphere position={[0.22, 0.3, 0]} radius={0.18} color="#F8FAFC" />
        <AtomSphere position={[-0.22, -0.35, 0]} radius={0.18} color="#F8FAFC" />
        <AtomSphere position={[0.22, -0.35, 0]} radius={0.18} color="#F8FAFC" />
      </ExplodablePart>

      <ExplodablePart id="reactant-o2" label="O₂" basePosition={[-0.45, 0.1, 0]} explodeOffset={[-0.2, 0.7, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere position={[0, 0.25, 0]} radius={0.28} color="#EF4444" />
        <AtomSphere position={[0, -0.25, 0]} radius={0.28} color="#EF4444" />
        <BondCylinder start={[0, -0.25, 0]} end={[0, 0.25, 0]} radius={0.07} color="#94A3B8" />
      </ExplodablePart>

      <ExplodablePart id="product-h2o" label="Mahsulot: 2H₂O" basePosition={[1.15, 0, 0]} explodeOffset={[0.85, 0.3, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <BondCylinder start={[-0.9, 0, 0]} end={[-0.45, 0, 0]} radius={0.04} color="#FACC15" />
        <AtomSphere position={[0, 0.45, 0]} radius={0.28} color="#EF4444" />
        <AtomSphere position={[-0.35, 0.15, 0]} radius={0.17} color="#F8FAFC" />
        <AtomSphere position={[0.35, 0.15, 0]} radius={0.17} color="#F8FAFC" />
        <AtomSphere position={[0, -0.45, 0]} radius={0.28} color="#EF4444" />
        <AtomSphere position={[-0.35, -0.75, 0]} radius={0.17} color="#F8FAFC" />
        <AtomSphere position={[0.35, -0.75, 0]} radius={0.17} color="#F8FAFC" />
      </ExplodablePart>
    </group>
  );
}

export function AtomicStructureModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const ringRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && ringRef.current) ringRef.current.rotation.y += delta * 0.65;
  });

  return (
    <group>
      <ExplodablePart id="protons" label="Protonlar (6 ta, +1)" explode={explode} explodeOffset={[-0.5, 0.5, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {[[0.15, 0.15, 0], [-0.15, -0.1, 0.12], [0, 0.2, -0.15], [0.18, -0.15, -0.1]].map((p, i) => (
          <AtomSphere key={i} position={p} radius={0.18} color="#EF4444" />
        ))}
      </ExplodablePart>

      <ExplodablePart id="neutrons" label="Neytronlar (6 ta, 0)" explode={explode} explodeOffset={[0.5, -0.5, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {[[-0.18, 0.12, -0.12], [0.12, -0.18, 0.15], [0, -0.1, -0.2], [-0.12, 0.22, 0.16]].map((p, i) => (
          <AtomSphere key={i} position={p} radius={0.18} color="#94A3B8" />
        ))}
      </ExplodablePart>

      <ExplodablePart id="electrons" label="Elektronlar (6 ta, -1)" explode={explode} explodeOffset={[0, 0, 0.85]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[1.4, 0.6, 0]}>
        <group ref={ringRef}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.95, 0.02, 10, 48]} />
            <meshStandardMaterial color="#CBD5E1" />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.55, 0.02, 10, 48]} />
            <meshStandardMaterial color="#CBD5E1" />
          </mesh>
          <AtomSphere position={[0.95, 0, 0]} radius={0.11} color="#38BDF8" />
          <AtomSphere position={[-0.95, 0, 0]} radius={0.11} color="#38BDF8" />
          {[0, 1, 2, 3].map((i) => {
            const a = (i / 4) * Math.PI * 2;
            return <AtomSphere key={i} position={[Math.cos(a) * 1.55, 0, Math.sin(a) * 1.55]} radius={0.11} color="#38BDF8" />;
          })}
        </group>
      </ExplodablePart>
    </group>
  );
}

export function ElectronShellsModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.45;
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="nucleus" label="Yadro" explode={explode} explodeOffset={[0, 0.7, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere radius={0.28} color="#EF4444" />
      </ExplodablePart>
      <ExplodablePart id="shell-k" label="K-qobiq (2e⁻)" explode={explode} explodeOffset={[0, 0.25, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0.75, 0.25, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.72, 0.03, 12, 48]} />
          <meshStandardMaterial color="#22C55E" />
        </mesh>
        <AtomSphere position={[0.72, 0, 0]} radius={0.1} color="#22C55E" />
        <AtomSphere position={[-0.72, 0, 0]} radius={0.1} color="#22C55E" />
      </ExplodablePart>
      <ExplodablePart id="shell-l" label="L-qobiq (8e⁻)" explode={explode} explodeOffset={[0, -0.25, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[1.25, 0.25, 0]}>
        <mesh rotation={[Math.PI / 2, 0.25, 0]}>
          <torusGeometry args={[1.22, 0.03, 12, 56]} />
          <meshStandardMaterial color="#38BDF8" />
        </mesh>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const a = (i / 8) * Math.PI * 2;
          return <AtomSphere key={i} position={[Math.cos(a) * 1.22, Math.sin(a) * 0.3, Math.sin(a) * 1.18]} radius={0.09} color="#38BDF8" />;
        })}
      </ExplodablePart>
      <ExplodablePart id="shell-m" label="M-qobiq (Valent e⁻)" explode={explode} explodeOffset={[0, -0.7, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[1.75, 0.25, 0]}>
        <mesh rotation={[Math.PI / 2, -0.2, 0]}>
          <torusGeometry args={[1.72, 0.03, 12, 64]} />
          <meshStandardMaterial color="#FACC15" />
        </mesh>
        <AtomSphere position={[1.72, 0, 0]} radius={0.12} color="#FACC15" emissive="#F59E0B" />
      </ExplodablePart>
    </group>
  );
}

export function PeriodicTableModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.16;
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="s-block" label="s-blok (Ishqoriy metallar)" basePosition={[-1.45, 0, 0]} explodeOffset={[-0.7, 0.3, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {[0, 1, 2, 3].map((r) => (
          <mesh key={r} position={[0, (r * 0.18) / 2, (r - 1.5) * 0.45]} castShadow>
            <boxGeometry args={[0.42, 0.4 + r * 0.22, 0.38]} />
            <meshStandardMaterial color="#EF4444" />
          </mesh>
        ))}
      </ExplodablePart>

      <ExplodablePart id="d-block" label="d-blok (O'tish metallari)" basePosition={[-0.25, -0.1, 0.2]} explodeOffset={[0, 0.4, 0.4]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {[-0.6, -0.2, 0.2, 0.6].map((x, idx) => (
          <mesh key={idx} position={[x, 0, 0]} castShadow>
            <boxGeometry args={[0.34, 0.75, 0.85]} />
            <meshStandardMaterial color="#F59E0B" />
          </mesh>
        ))}
      </ExplodablePart>

      <ExplodablePart id="p-nonmetal" label="p-blok (Nometallar)" basePosition={[1.05, -0.15, 0]} explodeOffset={[0.6, 0.3, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[i * 0.36 - 0.36, 0, 0]} castShadow>
            <boxGeometry args={[0.3, 0.65 - i * 0.1, 1.1]} />
            <meshStandardMaterial color="#22C55E" />
          </mesh>
        ))}
      </ExplodablePart>

      <ExplodablePart id="noble" label="Inert gazlar (VIII-A)" basePosition={[1.9, 0, 0]} explodeOffset={[0.95, 0.5, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh castShadow>
          <boxGeometry args={[0.35, 0.9, 1.35]} />
          <meshStandardMaterial color="#8B5CF6" />
        </mesh>
      </ExplodablePart>
    </group>
  );
}

export function ChemicalBondsModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.25;
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="covalent-cloud" label="Kovalent juft (H₂)" basePosition={[-1.05, 0, 0]} explodeOffset={[-0.7, 0.35, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere position={[-0.38, 0, 0]} radius={0.34} color="#38BDF8" opacity={0.8} />
        <AtomSphere position={[0.38, 0, 0]} radius={0.34} color="#38BDF8" opacity={0.8} />
        <AtomSphere position={[0, 0, 0]} radius={0.22} color="#FACC15" />
      </ExplodablePart>

      <ExplodablePart id="cation" label="Kation (Na⁺)" basePosition={[0.65, 0, 0]} explodeOffset={[0.35, 0.4, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere radius={0.34} color="#8B5CF6" />
      </ExplodablePart>

      <ExplodablePart id="anion" label="Anion (Cl⁻)" basePosition={[1.55, 0, 0]} explodeOffset={[0.95, -0.3, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere radius={0.5} color="#22C55E" />
      </ExplodablePart>
    </group>
  );
}

export function CrystalLatticesModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.25;
  });

  const coords = [-0.7, 0, 0.7];
  const nodes = [];
  coords.forEach((x, ix) =>
    coords.forEach((y, iy) =>
      coords.forEach((z, iz) => {
        nodes.push({ pos: [x, y, z], isNa: (ix + iy + iz) % 2 === 0 });
      })
    )
  );

  return (
    <group ref={groupRef}>
      <ExplodablePart id="na-ion" label="Na⁺ kationlari" explode={explode} explodeOffset={[-0.5, 0.4, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {nodes.filter((n) => n.isNa).map((n, idx) => (
          <AtomSphere key={idx} position={n.pos} radius={0.16} color="#8B5CF6" />
        ))}
      </ExplodablePart>

      <ExplodablePart id="cl-ion" label="Cl⁻ anionlari" explode={explode} explodeOffset={[0.5, -0.4, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {nodes.filter((n) => !n.isNa).map((n, idx) => (
          <AtomSphere key={idx} position={n.pos} radius={0.23} color="#22C55E" />
        ))}
      </ExplodablePart>

      <ExplodablePart id="lattice-bars" label="Kristall panjara o'qlari" explode={explode} explodeOffset={[0, 0, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0, 1.15, 0]}>
        {coords.map((a) =>
          coords.map((b) => (
            <group key={`${a}-${b}`}>
              <BondCylinder start={[-0.7, a, b]} end={[0.7, a, b]} radius={0.025} color="#CBD5E1" />
              <BondCylinder start={[a, -0.7, b]} end={[a, 0.7, b]} radius={0.025} color="#CBD5E1" />
              <BondCylinder start={[a, b, -0.7]} end={[a, b, 0.7]} radius={0.025} color="#CBD5E1" />
            </group>
          ))
        )}
      </ExplodablePart>
    </group>
  );
}

export function SolutionsModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.24;
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="crystal" label="Tuz kristalli" basePosition={[-1.1, -0.35, 0]} explodeOffset={[-0.7, -0.4, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh castShadow>
          <boxGeometry args={[0.7, 0.7, 0.7]} />
          <meshStandardMaterial color="#CBD5E1" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="hydrated-na" label="Gidratlangan Na⁺" basePosition={[0.25, 0.45, 0]} explodeOffset={[0.3, 0.7, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere radius={0.25} color="#8B5CF6" />
        {[0, 1, 2, 3].map((i) => {
          const a = (i / 4) * Math.PI * 2;
          return <AtomSphere key={i} position={[Math.cos(a) * 0.45, Math.sin(a) * 0.45, 0]} radius={0.11} color="#38BDF8" />;
        })}
      </ExplodablePart>

      <ExplodablePart id="hydrated-cl" label="Gidratlangan Cl⁻" basePosition={[1.15, -0.25, 0.2]} explodeOffset={[0.85, -0.3, 0.4]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere radius={0.32} color="#22C55E" />
        {[0, 1, 2, 3].map((i) => {
          const a = (i / 4) * Math.PI * 2;
          return <AtomSphere key={i} position={[Math.cos(a) * 0.52, 0, Math.sin(a) * 0.52]} radius={0.11} color="#38BDF8" />;
        })}
      </ExplodablePart>

      <ExplodablePart id="solvent" label="Suv dipollari" basePosition={[0, -0.95, 0]} explodeOffset={[0, -0.5, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere position={[-0.4, 0, 0.4]} radius={0.15} color="#38BDF8" />
        <AtomSphere position={[0.45, 0.1, -0.4]} radius={0.15} color="#38BDF8" />
      </ExplodablePart>
    </group>
  );
}

export function MetalsModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const seaRef = useRef();
  useFrame((state) => {
    if (isPlaying && seaRef.current) {
      seaRef.current.position.x = Math.sin(state.clock.elapsedTime * 2) * 0.25;
    }
  });

  return (
    <group>
      <ExplodablePart id="metal-cations" label="Metall kationlari (Mⁿ⁺)" explode={explode} explodeOffset={[0, 0.5, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {[-0.85, 0, 0.85].map((x) =>
          [-0.5, 0.5].map((y) => (
            <AtomSphere key={`${x}-${y}`} position={[x, y, 0]} radius={0.3} color="#F59E0B" metalness={0.65} roughness={0.2} />
          ))
        )}
      </ExplodablePart>

      <ExplodablePart id="electron-sea" label="Erkin elektron gazi" explode={explode} explodeOffset={[0, -0.5, 0.5]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <group ref={seaRef}>
          {[-1.1, -0.45, 0.35, 1.0].map((x, i) => (
            <AtomSphere key={i} position={[x, (i % 2 === 0 ? 0.2 : -0.2), 0.35]} radius={0.1} color="#38BDF8" emissive="#0284C7" />
          ))}
        </group>
      </ExplodablePart>

      <ExplodablePart id="displacement" label="Mis cho'kishi (Fe → Cu)" basePosition={[0, -1.05, 0]} explodeOffset={[0, -0.7, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh>
          <boxGeometry args={[2.3, 0.2, 0.8]} />
          <meshStandardMaterial color="#EA580C" metalness={0.7} roughness={0.25} />
        </mesh>
      </ExplodablePart>
    </group>
  );
}

export function NonmetalsModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.24;
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="diamond" label="Olmos (Tetraedrik)" basePosition={[-1.1, 0, 0]} explodeOffset={[-0.75, 0.4, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere position={[0, 0, 0]} radius={0.22} color="#38BDF8" />
        {[[0, 0.55, 0], [0.5, -0.3, 0.2], [-0.5, -0.3, 0.2], [0, -0.3, -0.5]].map((p, i) => (
          <group key={i}>
            <AtomSphere position={p} radius={0.18} color="#38BDF8" />
            <BondCylinder start={[0, 0, 0]} end={p} radius={0.05} color="#BAE6FD" />
          </group>
        ))}
      </ExplodablePart>

      <ExplodablePart id="graphite" label="Grafit (Qatlamli)" basePosition={[0.6, 0, 0]} explodeOffset={[0.7, 0.2, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {[-0.35, 0.35].map((y, i) => (
          <mesh key={i} position={[0, y, 0]}>
            <cylinderGeometry args={[0.65, 0.65, 0.1, 6]} />
            <meshStandardMaterial color="#475569" />
          </mesh>
        ))}
      </ExplodablePart>

      <ExplodablePart id="ozone" label="Ozon (O₃)" basePosition={[0, 0.95, 0.7]} explodeOffset={[0, 0.8, 0.6]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere position={[0, 0.15, 0]} radius={0.2} color="#60A5FA" />
        <AtomSphere position={[-0.35, -0.1, 0]} radius={0.2} color="#60A5FA" />
        <AtomSphere position={[0.35, -0.1, 0]} radius={0.2} color="#60A5FA" />
      </ExplodablePart>
    </group>
  );
}

export function ChemicalKineticsModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const reactRef = useRef();
  useFrame((state) => {
    if (isPlaying && reactRef.current) {
      reactRef.current.position.y = 0.45 + Math.abs(Math.sin(state.clock.elapsedTime * 3)) * 0.45;
    }
  });

  return (
    <group>
      <ExplodablePart id="catalyst" label="Katalizator yuzasi" basePosition={[0, -0.5, 0]} explodeOffset={[0, -0.65, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh receiveShadow>
          <boxGeometry args={[2.8, 0.35, 1.4]} />
          <meshStandardMaterial color="#FACC15" metalness={0.5} roughness={0.3} />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="reagents" label="Faol reagentlar" basePosition={[-0.8, 0.25, 0]} explodeOffset={[-0.7, 0.6, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <group ref={reactRef}>
          <AtomSphere position={[-0.25, 0, 0]} radius={0.22} color="#3B82F6" />
          <AtomSphere position={[0.25, 0, 0]} radius={0.22} color="#3B82F6" />
        </group>
      </ExplodablePart>

      <ExplodablePart id="products" label="Mahsulotlar" basePosition={[0.9, 0.25, 0]} explodeOffset={[0.7, 0.6, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere position={[0, 0.15, 0]} radius={0.25} color="#22C55E" />
        <AtomSphere position={[0.38, -0.1, 0]} radius={0.2} color="#16A34A" />
      </ExplodablePart>
    </group>
  );
}

export function ChemicalEquilibriumModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const beamRef = useRef();
  useFrame((state) => {
    if (isPlaying && beamRef.current) {
      beamRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 1.5) * 0.08;
    }
  });

  return (
    <group>
      <ExplodablePart id="balance" label="Dinamik muvozanat (v₁=v₂)" explode={explode} explodeOffset={[0, -0.4, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh position={[0, -0.65, 0]}>
          <coneGeometry args={[0.35, 0.9, 16]} />
          <meshStandardMaterial color="#FACC15" />
        </mesh>
        <group ref={beamRef}>
          <mesh>
            <boxGeometry args={[2.8, 0.12, 0.25]} />
            <meshStandardMaterial color="#475569" />
          </mesh>
        </group>
      </ExplodablePart>

      <ExplodablePart id="forward" label="Reagentlar (N₂ + 3H₂)" basePosition={[-1.15, 0.45, 0]} explodeOffset={[-0.75, 0.6, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere position={[0, 0, 0]} radius={0.28} color="#3B82F6" />
        <AtomSphere position={[-0.4, 0.25, 0]} radius={0.14} color="#F8FAFC" />
        <AtomSphere position={[0.4, 0.25, 0]} radius={0.14} color="#F8FAFC" />
      </ExplodablePart>

      <ExplodablePart id="reverse" label="Mahsulot (2NH₃)" basePosition={[1.15, 0.45, 0]} explodeOffset={[0.75, 0.6, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere position={[-0.25, 0, 0]} radius={0.26} color="#10B981" />
        <AtomSphere position={[0.25, 0, 0]} radius={0.26} color="#10B981" />
      </ExplodablePart>
    </group>
  );
}

export function RedoxModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const eRef = useRef();
  useFrame((state) => {
    if (isPlaying && eRef.current) {
      eRef.current.position.x = -0.8 + ((state.clock.elapsedTime * 1.1) % 1.6);
    }
  });

  return (
    <group>
      <ExplodablePart id="reductant" label="Qaytaruvchi (Zn⁰)" basePosition={[-1.1, 0, 0]} explodeOffset={[-0.75, 0, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh castShadow>
          <boxGeometry args={[0.7, 1.3, 0.5]} />
          <meshStandardMaterial color="#94A3B8" metalness={0.6} />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="electrons" label="Elektron oqimi (2e⁻)" basePosition={[0, 0.4, 0]} explodeOffset={[0, 0.7, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <BondCylinder start={[-0.95, 0, 0]} end={[0.95, 0, 0]} radius={0.04} color="#CBD5E1" />
        <AtomSphere ref={eRef} position={[0, 0, 0]} radius={0.16} color="#FACC15" emissive="#F59E0B" />
      </ExplodablePart>

      <ExplodablePart id="oxidant" label="Oksidlovchi (Cu²⁺)" basePosition={[1.1, 0, 0]} explodeOffset={[0.75, 0, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh castShadow>
          <boxGeometry args={[0.7, 1.3, 0.5]} />
          <meshStandardMaterial color="#EA580C" metalness={0.6} />
        </mesh>
      </ExplodablePart>
    </group>
  );
}

export function OrganicMoleculesModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.25;
  });

  const linearPts = [[-1.3, 0.4, 0], [-0.8, 0.8, 0], [-0.3, 0.4, 0], [0.2, 0.8, 0]];
  const branchPts = [[0.7, -0.5, 0], [1.2, -0.1, 0], [1.7, -0.5, 0], [1.2, 0.45, 0]];

  return (
    <group ref={groupRef}>
      <ExplodablePart id="linear" label="Chiziqli zanjir (n-butan)" explode={explode} explodeOffset={[-0.6, 0.4, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {linearPts.map((p, i) => (
          <group key={i}>
            <AtomSphere position={p} radius={0.2} color="#334155" />
            {i < linearPts.length - 1 && <BondCylinder start={p} end={linearPts[i + 1]} radius={0.055} color="#94A3B8" />}
          </group>
        ))}
      </ExplodablePart>

      <ExplodablePart id="branched" label="Tarmoqlangan (izobutan)" explode={explode} explodeOffset={[0.6, -0.4, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {branchPts.map((p, i) => (
          <AtomSphere key={i} position={p} radius={0.2} color="#8B5CF6" />
        ))}
        <BondCylinder start={branchPts[0]} end={branchPts[1]} radius={0.055} color="#A78BFA" />
        <BondCylinder start={branchPts[1]} end={branchPts[2]} radius={0.055} color="#A78BFA" />
        <BondCylinder start={branchPts[1]} end={branchPts[3]} radius={0.055} color="#A78BFA" />
      </ExplodablePart>

      <ExplodablePart id="hydrogens" label="Vodorod atomlari" explode={explode} explodeOffset={[0, 0.6, 0.5]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere position={[-1.3, 0.05, 0.25]} radius={0.12} color="#F8FAFC" />
        <AtomSphere position={[1.2, 0.8, 0]} radius={0.12} color="#F8FAFC" />
      </ExplodablePart>
    </group>
  );
}

export function AlkanesModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.3;
  });

  const verts = [[0, 1.05, 0], [0.98, -0.35, 0], [-0.49, -0.35, 0.85], [-0.49, -0.35, -0.85]];

  return (
    <group ref={groupRef}>
      <ExplodablePart id="c-sp3" label="sp³ Uglerod (109,5°)" explode={explode} explodeOffset={[0, 0.5, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere radius={0.42} color="#1E293B" />
      </ExplodablePart>

      <ExplodablePart id="h-atoms" label="4 ta Vodorod" explode={explode} explodeOffset={[0, -0.3, 0.5]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {verts.map((v, i) => (
          <AtomSphere key={i} position={v} radius={0.22} color="#F8FAFC" />
        ))}
      </ExplodablePart>

      <ExplodablePart id="sigma" label="Sigma (σ) bog'lar" explode={explode} explodeOffset={[0, 0, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {verts.map((v, i) => (
          <BondCylinder key={i} start={[0, 0, 0]} end={v} radius={0.07} color="#38BDF8" />
        ))}
      </ExplodablePart>
    </group>
  );
}

export function AlkenesModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.3;
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="carbons" label="sp² Uglerodlar (120°)" explode={explode} explodeOffset={[0.5, 0, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere position={[-0.55, 0, 0]} radius={0.34} color="#1E293B" />
        <AtomSphere position={[0.55, 0, 0]} radius={0.34} color="#1E293B" />
      </ExplodablePart>

      <ExplodablePart id="double-bond" label="Qo'sh bog' (σ + π)" explode={explode} explodeOffset={[0, 0.7, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <BondCylinder start={[-0.55, 0.14, 0]} end={[0.55, 0.14, 0]} radius={0.06} color="#8B5CF6" />
        <BondCylinder start={[-0.55, -0.14, 0]} end={[0.55, -0.14, 0]} radius={0.06} color="#A78BFA" />
      </ExplodablePart>

      <ExplodablePart id="hydrogens" label="4 ta H atomi" explode={explode} explodeOffset={[0, -0.5, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {[[-1.15, 0.72, 0], [-1.15, -0.72, 0], [1.15, 0.72, 0], [1.15, -0.72, 0]].map((p, i) => (
          <group key={i}>
            <AtomSphere position={p} radius={0.2} color="#F8FAFC" />
            <BondCylinder start={[i < 2 ? -0.55 : 0.55, 0, 0]} end={p} radius={0.055} color="#94A3B8" />
          </group>
        ))}
      </ExplodablePart>
    </group>
  );
}

export function BenzeneModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.28;
  });

  const cPts = Array.from({ length: 6 }, (_, i) => {
    const a = (i / 6) * Math.PI * 2;
    return [Math.cos(a) * 0.95, 0, Math.sin(a) * 0.95];
  });
  const hPts = Array.from({ length: 6 }, (_, i) => {
    const a = (i / 6) * Math.PI * 2;
    return [Math.cos(a) * 1.65, 0, Math.sin(a) * 1.65];
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="hex-ring" label="6 ta C atomi" explode={explode} explodeOffset={[0, 0, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {cPts.map((p, i) => (
          <group key={i}>
            <AtomSphere position={p} radius={0.25} color="#1E293B" />
            <BondCylinder start={p} end={cPts[(i + 1) % 6]} radius={0.06} color="#64748B" />
          </group>
        ))}
      </ExplodablePart>

      <ExplodablePart id="pi-ring" label="6π-elektron halqasi" explode={explode} explodeOffset={[0, 0.85, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh position={[0, 0.22, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.72, 0.08, 16, 48]} />
          <meshStandardMaterial color="#8B5CF6" emissive="#7C3AED" emissiveIntensity={0.4} />
        </mesh>
        <mesh position={[0, -0.22, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.72, 0.08, 16, 48]} />
          <meshStandardMaterial color="#8B5CF6" emissive="#7C3AED" emissiveIntensity={0.4} />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="hydrogens" label="6 ta H atomi" explode={explode} explodeOffset={[0, -0.6, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {hPts.map((p, i) => (
          <group key={i}>
            <AtomSphere position={p} radius={0.17} color="#F8FAFC" />
            <BondCylinder start={cPts[i]} end={p} radius={0.045} color="#CBD5E1" />
          </group>
        ))}
      </ExplodablePart>
    </group>
  );
}

export function AlcoholsModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.28;
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="ethyl" label="Etil radikali (C₂H₅)" explode={explode} explodeOffset={[-0.75, 0, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere position={[-1.0, 0, 0]} radius={0.32} color="#334155" />
        <AtomSphere position={[-0.1, 0.35, 0]} radius={0.32} color="#334155" />
        <BondCylinder start={[-1.0, 0, 0]} end={[-0.1, 0.35, 0]} radius={0.065} color="#94A3B8" />
        {[[-1.4, 0.45, 0.3], [-1.4, -0.45, -0.2], [-1.0, 0, -0.55], [-0.1, 0.9, 0.3], [-0.1, 0.85, -0.35]].map((p, i) => (
          <AtomSphere key={i} position={p} radius={0.16} color="#F8FAFC" />
        ))}
      </ExplodablePart>

      <ExplodablePart id="hydroxyl-o" label="Kislorod (–O–)" basePosition={[0.75, 0, 0]} explodeOffset={[0.5, 0.4, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere radius={0.34} color="#EF4444" />
        <BondCylinder start={[-0.85, 0.35, 0]} end={[0, 0, 0]} radius={0.065} color="#94A3B8" />
      </ExplodablePart>

      <ExplodablePart id="hydroxyl-h" label="Gidroksil H (–OH)" basePosition={[1.38, 0.42, 0]} explodeOffset={[0.9, 0.6, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere radius={0.2} color="#38BDF8" />
        <BondCylinder start={[-0.63, -0.42, 0]} end={[0, 0, 0]} radius={0.055} color="#38BDF8" />
      </ExplodablePart>
    </group>
  );
}

export function CarbohydratesModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.24;
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="pyranose" label="Glyukoza halqasi" basePosition={[-0.7, 0, 0]} explodeOffset={[-0.65, 0.3, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh rotation={[0.3, 0, 0]} castShadow>
          <torusGeometry args={[0.7, 0.14, 12, 6]} />
          <meshStandardMaterial color="#38BDF8" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="oh-groups" label="–OH guruhlari" basePosition={[-0.7, 0, 0]} explodeOffset={[-0.65, -0.5, 0.5]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {[[-0.8, 0.4, 0.35], [0, -0.7, 0.3], [0.75, 0.25, -0.3]].map((p, i) => (
          <AtomSphere key={i} position={p} radius={0.18} color="#EF4444" />
        ))}
      </ExplodablePart>

      <ExplodablePart id="glycosidic" label="Glikozid bog' (Polisaxarid)" basePosition={[0.65, 0, 0]} explodeOffset={[0.75, 0.3, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <BondCylinder start={[-0.65, 0, 0]} end={[0.15, 0, 0]} radius={0.07} color="#FACC15" />
        <mesh position={[0.65, 0, 0]} rotation={[-0.3, 0, 0]}>
          <torusGeometry args={[0.65, 0.13, 12, 6]} />
          <meshStandardMaterial color="#22C55E" />
        </mesh>
      </ExplodablePart>
    </group>
  );
}

export function AminoAcidsModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.26;
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="alpha-c" label="Alfa-uglerod (Cα)" explode={explode} explodeOffset={[0, 0.4, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere radius={0.34} color="#1E293B" />
      </ExplodablePart>

      <ExplodablePart id="amino" label="Amin (–NH₂)" basePosition={[-0.95, 0, 0]} explodeOffset={[-0.8, 0.2, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere radius={0.3} color="#2563EB" />
        <AtomSphere position={[-0.38, 0.28, 0]} radius={0.16} color="#F8FAFC" />
        <AtomSphere position={[-0.38, -0.28, 0]} radius={0.16} color="#F8FAFC" />
        <BondCylinder start={[0, 0, 0]} end={[0.95, 0, 0]} radius={0.06} color="#94A3B8" />
      </ExplodablePart>

      <ExplodablePart id="carboxyl" label="Karboksil (–COOH)" basePosition={[0.95, 0, 0]} explodeOffset={[0.8, 0.2, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere radius={0.28} color="#334155" />
        <AtomSphere position={[0.3, 0.45, 0]} radius={0.22} color="#EF4444" />
        <AtomSphere position={[0.45, -0.35, 0]} radius={0.22} color="#EF4444" />
        <BondCylinder start={[-0.95, 0, 0]} end={[0, 0, 0]} radius={0.06} color="#94A3B8" />
      </ExplodablePart>

      <ExplodablePart id="peptide-bond" label="Peptid bog' (–CO–NH–)" basePosition={[0, -0.95, 0]} explodeOffset={[0, -0.65, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <BondCylinder start={[-0.85, 0, 0]} end={[0.85, 0, 0]} radius={0.08} color="#FACC15" />
        <AtomSphere position={[0, 0, 0]} radius={0.18} color="#F59E0B" />
      </ExplodablePart>
    </group>
  );
}

export function ProteinsChemModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.25;
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="primary" label="1° Peptid zanjiri" basePosition={[-1.05, 0, 0]} explodeOffset={[-0.75, 0.3, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {[-0.6, -0.2, 0.2, 0.6].map((y, i) => (
          <AtomSphere key={i} position={[0, y, 0]} radius={0.16} color="#38BDF8" />
        ))}
        <BondCylinder start={[0, -0.6, 0]} end={[0, 0.6, 0]} radius={0.05} color="#0284C7" />
      </ExplodablePart>

      <ExplodablePart id="secondary" label="2° Alfa-spiral" basePosition={[0.2, 0, 0]} explodeOffset={[0, 0.65, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh castShadow>
          <torusKnotGeometry args={[0.52, 0.14, 96, 16]} />
          <meshStandardMaterial color="#8B5CF6" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="disulfide" label="3° Disulfid (–S–S–)" basePosition={[0.8, 0.45, 0.45]} explodeOffset={[0.7, 0.5, 0.5]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere position={[-0.15, 0, 0]} radius={0.14} color="#FACC15" />
        <AtomSphere position={[0.15, 0, 0]} radius={0.14} color="#FACC15" />
      </ExplodablePart>

      <ExplodablePart id="heme" label="4° Gem (Fe²⁺)" basePosition={[0.2, 0, 0.55]} explodeOffset={[0.4, -0.4, 0.8]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere radius={0.22} color="#EF4444" emissive="#DC2626" />
      </ExplodablePart>
    </group>
  );
}

export function PolymersModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.24;
  });

  const pts = Array.from({ length: 10 }, (_, i) => [(i - 4.5) * 0.34, Math.sin(i * 0.9) * 0.35, Math.cos(i * 0.7) * 0.2]);

  return (
    <group ref={groupRef}>
      <ExplodablePart id="monomer" label="Monomerlar (CH₂=CH₂)" basePosition={[-1.4, 0.95, 0]} explodeOffset={[-0.7, 0.7, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere position={[-0.22, 0, 0]} radius={0.18} color="#F97316" />
        <AtomSphere position={[0.22, 0, 0]} radius={0.18} color="#F97316" />
        <BondCylinder start={[-0.22, 0, 0]} end={[0.22, 0, 0]} radius={0.06} color="#FDBA74" />
      </ExplodablePart>

      <ExplodablePart id="chain" label="Polimer zanjiri" explode={explode} explodeOffset={[0, 0.2, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {pts.map((p, i) => (
          <group key={i}>
            <AtomSphere position={p} radius={0.16} color="#2563EB" />
            {i < pts.length - 1 && <BondCylinder start={p} end={pts[i + 1]} radius={0.055} color="#60A5FA" />}
          </group>
        ))}
      </ExplodablePart>

      <ExplodablePart id="crosslink" label="Ko'ndalang bog'lar" basePosition={[0, -0.75, 0]} explodeOffset={[0, -0.7, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <BondCylinder start={[-0.6, 0.4, 0]} end={[-0.6, -0.1, 0]} radius={0.05} color="#FACC15" />
        <BondCylinder start={[0.6, 0.4, 0]} end={[0.6, -0.1, 0]} radius={0.05} color="#FACC15" />
      </ExplodablePart>
    </group>
  );
}

export function ElectrolysisModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const bubRef = useRef();
  useFrame((state) => {
    if (isPlaying && bubRef.current) {
      bubRef.current.children.forEach((b, i) => {
        b.position.y = -0.3 + ((state.clock.elapsedTime * 0.85 + i * 0.3) % 1.2);
      });
    }
  });

  return (
    <group>
      <mesh position={[0, -0.25, 0]}>
        <boxGeometry args={[2.8, 1.35, 1.4]} />
        <meshStandardMaterial color="#38BDF8" transparent opacity={0.22} />
      </mesh>

      <ExplodablePart id="cathode" label="Katod (−)" basePosition={[-0.85, 0.1, 0]} explodeOffset={[-0.75, 0.4, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh castShadow>
          <boxGeometry args={[0.25, 1.5, 0.65]} />
          <meshStandardMaterial color="#2563EB" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="anode" label="Anod (+)" basePosition={[0.85, 0.1, 0]} explodeOffset={[0.75, 0.4, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh castShadow>
          <boxGeometry args={[0.25, 1.5, 0.65]} />
          <meshStandardMaterial color="#EF4444" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="ions" label="Ionlar harakati" basePosition={[0, -0.2, 0]} explodeOffset={[0, 0, 0.65]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere position={[-0.35, 0.15, 0]} radius={0.14} color="#FACC15" />
        <AtomSphere position={[0.35, -0.15, 0]} radius={0.14} color="#FACC15" />
      </ExplodablePart>

      <ExplodablePart id="bubbles" label="Gaz pufakchalari" explode={explode} explodeOffset={[0, 0.7, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <group ref={bubRef}>
          {[-0.85, -0.75, 0.85, 0.75].map((x, i) => (
            <AtomSphere key={i} position={[x, 0, (i % 2) * 0.2]} radius={0.09} color="#BAE6FD" />
          ))}
        </group>
      </ExplodablePart>
    </group>
  );
}

export function IndustrialChemistryModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.18;
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="furnace" label="Qizdirish pechi" basePosition={[-1.35, -0.25, 0]} explodeOffset={[-0.7, 0.2, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh castShadow>
          <cylinderGeometry args={[0.38, 0.45, 1.2, 18]} />
          <meshStandardMaterial color="#F97316" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="reactor" label="Katalitik reaktor" basePosition={[0, 0, 0]} explodeOffset={[0, 0.65, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh castShadow>
          <cylinderGeometry args={[0.5, 0.5, 1.75, 22]} />
          <meshStandardMaterial color="#8B5CF6" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="column" label="Rektifikatsiya kolonnasi" basePosition={[1.3, 0.2, 0]} explodeOffset={[0.7, 0.4, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh castShadow>
          <cylinderGeometry args={[0.34, 0.4, 2.1, 20]} />
          <meshStandardMaterial color="#38BDF8" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="recycle" label="Sirkulyatsiya" basePosition={[0, -0.95, 0.4]} explodeOffset={[0, -0.65, 0.6]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <BondCylinder start={[1.3, 0, 0]} end={[-1.35, 0, 0]} radius={0.07} color="#10B981" />
      </ExplodablePart>
    </group>
  );
}
