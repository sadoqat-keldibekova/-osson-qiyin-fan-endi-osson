import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ExplodablePart, BondCylinder, AtomSphere } from "./SharedPrimitives";

export function PlantCellModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.22;
    }
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="wall" label="Hujayra devori" explode={explode} explodeOffset={[0, -0.5, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0, 1.35, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[3.4, 1.4, 2.5]} />
          <meshStandardMaterial color="#16A34A" transparent opacity={0.28} roughness={0.3} />
        </mesh>
        <mesh position={[0, -0.62, 0]} receiveShadow>
          <boxGeometry args={[3.2, 0.16, 2.3]} />
          <meshStandardMaterial color="#86EFAC" roughness={0.6} />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="nucleus" label="Yadro" basePosition={[-0.75, 0.15, 0.15]} explodeOffset={[-0.9, 0.85, 0.3]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0, 0.65, 0]}>
        <AtomSphere radius={0.48} color="#8B5CF6" />
        <AtomSphere position={[0.1, 0.08, 0.1]} radius={0.18} color="#4C1D95" />
      </ExplodablePart>

      <ExplodablePart id="vacuole" label="Markaziy vakuola" basePosition={[0.55, 0.05, 0]} explodeOffset={[0.9, 0.65, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0, 0.7, 0]}>
        <mesh scale={[1.25, 0.8, 0.95]} castShadow>
          <sphereGeometry args={[0.62, 28, 28]} />
          <meshStandardMaterial color="#06B6D4" transparent opacity={0.75} roughness={0.15} />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="chloroplast" label="Xloroplastlar" basePosition={[-0.6, 0.05, -0.75]} explodeOffset={[-0.6, 0.6, -0.9]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {[[-0.2, 0, 0], [1.4, 0.1, 1.3], [0.4, -0.1, 1.4]].map((pos, idx) => (
          <mesh key={idx} position={pos} rotation={[0, idx * 0.8, 0]} scale={[1.4, 0.65, 0.8]} castShadow>
            <sphereGeometry args={[0.24, 20, 20]} />
            <meshStandardMaterial color="#22C55E" roughness={0.3} />
          </mesh>
        ))}
      </ExplodablePart>

      <ExplodablePart id="mitochondria" label="Mitoxondriya" basePosition={[0.95, 0.15, -0.65]} explodeOffset={[0.9, 0.7, -0.8]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh rotation={[0.3, 0.6, 0.2]} castShadow>
          <capsuleGeometry args={[0.16, 0.42, 8, 16]} />
          <meshStandardMaterial color="#F97316" roughness={0.35} />
        </mesh>
      </ExplodablePart>
    </group>
  );
}

export function AnimalCellModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.24;
    }
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="membrane" label="Plazmatik membrana" explode={explode} explodeOffset={[0, -0.45, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0, 1.65, 0]}>
        <mesh castShadow>
          <sphereGeometry args={[1.55, 36, 36]} />
          <meshStandardMaterial color="#38BDF8" transparent opacity={0.25} roughness={0.2} />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="nucleus" label="Yadro" basePosition={[0, 0.1, 0]} explodeOffset={[0, 0.9, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0, 0.7, 0]}>
        <AtomSphere radius={0.55} color="#8B5CF6" />
        <AtomSphere position={[0.12, 0.12, 0.12]} radius={0.2} color="#5B21B6" />
      </ExplodablePart>

      <ExplodablePart id="mitochondria" label="Mitoxondriya" basePosition={[0.85, -0.1, 0.4]} explodeOffset={[0.95, 0.2, 0.6]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh rotation={[0.4, 0.5, 0.8]} castShadow>
          <capsuleGeometry args={[0.16, 0.44, 8, 16]} />
          <meshStandardMaterial color="#F97316" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="lysosome" label="Lizosoma" basePosition={[-0.85, -0.2, 0.5]} explodeOffset={[-0.95, -0.2, 0.6]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere radius={0.22} color="#EC4899" />
        <AtomSphere position={[0.3, 0.4, -0.7]} radius={0.18} color="#EC4899" />
      </ExplodablePart>

      <ExplodablePart id="centriole" label="Sentriola" basePosition={[-0.55, 0.55, -0.45]} explodeOffset={[-0.7, 0.95, -0.6]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.09, 0.09, 0.35, 12]} />
          <meshStandardMaterial color="#FACC15" />
        </mesh>
        <mesh position={[0.18, 0.1, 0]} castShadow>
          <cylinderGeometry args={[0.09, 0.09, 0.35, 12]} />
          <meshStandardMaterial color="#FACC15" />
        </mesh>
      </ExplodablePart>
    </group>
  );
}

export function CellOrganellesModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="nucleus" label="Yadro va yadrocha" basePosition={[0, 0.2, 0]} explodeOffset={[0, 0.9, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0, 0.75, 0]}>
        <AtomSphere radius={0.58} color="#8B5CF6" />
        <AtomSphere position={[0.2, 0.15, 0.2]} radius={0.2} color="#4C1D95" />
      </ExplodablePart>

      <ExplodablePart id="er" label="Endoplazmatik to'r" basePosition={[-0.95, 0, 0]} explodeOffset={[-0.95, 0.2, 0.2]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {[0, 0.22, 0.44].map((offset, i) => (
          <mesh key={i} position={[0, offset - 0.2, 0]} rotation={[Math.PI / 2, 0, 0.4]} castShadow>
            <torusGeometry args={[0.45 - i * 0.05, 0.06, 12, 24, Math.PI]} />
            <meshStandardMaterial color="#38BDF8" />
          </mesh>
        ))}
      </ExplodablePart>

      <ExplodablePart id="golgi" label="Golji apparati" basePosition={[0.95, -0.1, 0.3]} explodeOffset={[1.0, 0.3, 0.4]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {[-0.22, 0, 0.22].map((y, i) => (
          <mesh key={i} position={[0, y, 0]} scale={[1.2, 0.35, 0.7]} castShadow>
            <boxGeometry args={[0.6, 0.25, 0.5]} />
            <meshStandardMaterial color="#F59E0B" />
          </mesh>
        ))}
        <AtomSphere position={[0.45, 0.2, 0.2]} radius={0.1} color="#FBBF24" />
      </ExplodablePart>

      <ExplodablePart id="mitochondria" label="Mitoxondriya" basePosition={[0.1, -0.35, 1.05]} explodeOffset={[0.2, -0.3, 0.95]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh rotation={[0, 0.4, Math.PI / 2]} castShadow>
          <capsuleGeometry args={[0.2, 0.55, 8, 16]} />
          <meshStandardMaterial color="#F97316" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="ribosome" label="Ribosomalar" basePosition={[-0.65, 0.45, 0.75]} explodeOffset={[-0.8, 0.7, 0.8]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {[[0, 0, 0], [0.28, -0.15, 0.1], [-0.22, 0.15, -0.1]].map((p, idx) => (
          <AtomSphere key={idx} position={p} radius={0.09} color="#10B981" />
        ))}
      </ExplodablePart>
    </group>
  );
}

export function DNAHelixModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.45;
    }
  });

  const rungs = 12;
  const items = Array.from({ length: rungs }, (_, i) => {
    const t = (i / rungs) * Math.PI * 2.4;
    const y = (i - rungs / 2) * 0.28 + 0.14;
    const x1 = Math.cos(t) * 0.85;
    const z1 = Math.sin(t) * 0.85;
    const x2 = Math.cos(t + Math.PI) * 0.85;
    const z2 = Math.sin(t + Math.PI) * 0.85;
    return { y, p1: [x1, y, z1], p2: [x2, y, z2], isAT: i % 2 === 0 };
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="backbone" label="Shakar-fosfat o'qi" explode={explode} explodeOffset={[0.7, 0, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[1.1, 1.4, 0]}>
        {items.map((item, idx) => (
          <group key={idx}>
            <AtomSphere position={item.p1} radius={0.13} color="#2563EB" />
            <AtomSphere position={item.p2} radius={0.13} color="#1D4ED8" />
            {idx < items.length - 1 && (
              <>
                <BondCylinder start={item.p1} end={items[idx + 1].p1} radius={0.045} color="#60A5FA" />
                <BondCylinder start={item.p2} end={items[idx + 1].p2} radius={0.045} color="#60A5FA" />
              </>
            )}
          </group>
        ))}
      </ExplodablePart>

      <ExplodablePart id="at-pair" label="Adenin — Timin (A=T)" explode={explode} explodeOffset={[-0.4, 0.3, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[-0.9, 0.4, 0]}>
        {items.filter((it) => it.isAT).map((it, idx) => (
          <group key={idx}>
            <BondCylinder start={it.p1} end={[0, it.y, 0]} radius={0.05} color="#22C55E" />
            <BondCylinder start={[0, it.y, 0]} end={it.p2} radius={0.05} color="#EF4444" />
          </group>
        ))}
      </ExplodablePart>

      <ExplodablePart id="gc-pair" label="Guanin — Sitozin (G≡C)" explode={explode} explodeOffset={[0.4, -0.3, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0.9, -0.5, 0]}>
        {items.filter((it) => !it.isAT).map((it, idx) => (
          <group key={idx}>
            <BondCylinder start={it.p1} end={[0, it.y, 0]} radius={0.05} color="#F97316" />
            <BondCylinder start={[0, it.y, 0]} end={it.p2} radius={0.05} color="#06B6D4" />
          </group>
        ))}
      </ExplodablePart>

      <ExplodablePart id="h-bonds" label="Vodorod bog'lari" explode={explode} explodeOffset={[0, 0.5, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0, -1.65, 0]}>
        {items.map((it, idx) => (
          <AtomSphere key={idx} position={[0, it.y, 0]} radius={0.08} color="#F8FAFC" />
        ))}
      </ExplodablePart>
    </group>
  );
}

export function ProteinsNucleicModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.3;
  });

  const helixPts = Array.from({ length: 16 }, (_, i) => {
    const a = i * 0.7;
    return [Math.cos(a) * 0.5 - 0.8, (i - 8) * 0.16, Math.sin(a) * 0.5];
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="alpha-helix" label="Alfa-spiral (Oqsil)" explode={explode} explodeOffset={[-0.8, 0.2, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[-0.9, 1.3, 0]}>
        {helixPts.map((pt, i) => (
          <group key={i}>
            <AtomSphere position={pt} radius={0.14} color="#8B5CF6" />
            {i < helixPts.length - 1 && <BondCylinder start={pt} end={helixPts[i + 1]} radius={0.06} color="#A78BFA" />}
          </group>
        ))}
      </ExplodablePart>

      <ExplodablePart id="polypeptide" label="Polipeptid globula" basePosition={[0.7, 0.25, 0]} explodeOffset={[0.8, 0.4, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh castShadow>
          <torusKnotGeometry args={[0.45, 0.14, 90, 16]} />
          <meshStandardMaterial color="#06B6D4" roughness={0.3} />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="rna-strand" label="RNK zanjiri" basePosition={[0.7, -0.75, 0.4]} explodeOffset={[0.6, -0.7, 0.6]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {[-0.6, -0.3, 0, 0.3, 0.6].map((x, idx) => (
          <group key={idx} position={[x, Math.sin(idx) * 0.15, 0]}>
            <AtomSphere radius={0.1} color="#F59E0B" />
            <BondCylinder start={[0, 0, 0]} end={[0, 0.28, 0]} radius={0.04} color="#FDE047" />
          </group>
        ))}
      </ExplodablePart>

      <ExplodablePart id="active-site" label="Faol markaz" basePosition={[0.7, 0.25, 0.55]} explodeOffset={[0.9, 0.5, 0.8]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere radius={0.18} color="#EF4444" emissive="#EF4444" />
      </ExplodablePart>
    </group>
  );
}

export function MitosisModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((state, delta) => {
    if (isPlaying && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.25;
    }
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="cell-body" label="Bo'linayotgan hujayra" explode={explode} explodeOffset={[0, -0.4, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0, 1.5, 0]}>
        <mesh scale={[1.45, 1, 1]} castShadow>
          <sphereGeometry args={[1.35, 32, 32]} />
          <meshStandardMaterial color="#A78BFA" transparent opacity={0.22} />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="centrosome" label="Sentriolalar (Qutblar)" explode={explode} explodeOffset={[0, 0.8, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[-1.5, 0.5, 0]}>
        <AtomSphere position={[-1.4, 0, 0]} radius={0.18} color="#FACC15" />
        <AtomSphere position={[1.4, 0, 0]} radius={0.18} color="#FACC15" />
      </ExplodablePart>

      <ExplodablePart id="spindle" label="Bo'linish urchug'i" explode={explode} explodeOffset={[0, -0.6, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0, -1.2, 0]}>
        {[-0.5, -0.2, 0.2, 0.5].map((y, idx) => (
          <group key={idx}>
            <BondCylinder start={[-1.4, 0, 0]} end={[0, y, idx % 2 === 0 ? 0.25 : -0.25]} radius={0.02} color="#38BDF8" />
            <BondCylinder start={[1.4, 0, 0]} end={[0, y, idx % 2 === 0 ? 0.25 : -0.25]} radius={0.02} color="#38BDF8" />
          </group>
        ))}
      </ExplodablePart>

      <ExplodablePart id="chromosomes" label="Xromosomalar" explode={explode} explodeOffset={[0, 0.6, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0, 0.9, 0]}>
        {[-0.5, -0.18, 0.18, 0.5].map((y, idx) => (
          <group key={idx} position={[0, y, idx % 2 === 0 ? 0.25 : -0.25]}>
            <mesh rotation={[0, 0, 0.45]}>
              <capsuleGeometry args={[0.06, 0.35, 6, 12]} />
              <meshStandardMaterial color="#EC4899" />
            </mesh>
            <mesh rotation={[0, 0, -0.45]}>
              <capsuleGeometry args={[0.06, 0.35, 6, 12]} />
              <meshStandardMaterial color="#DB2777" />
            </mesh>
          </group>
        ))}
      </ExplodablePart>
    </group>
  );
}

export function MeiosisModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.25;
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="homolog-a" label="Ona xromosomasi" basePosition={[-0.35, 0.2, 0]} explodeOffset={[-0.8, 0.4, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh rotation={[0, 0, 0.25]} castShadow>
          <capsuleGeometry args={[0.12, 1.1, 8, 16]} />
          <meshStandardMaterial color="#EC4899" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="homolog-b" label="Ota xromosomasi" basePosition={[0.35, 0.2, 0]} explodeOffset={[0.8, 0.4, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh rotation={[0, 0, -0.25]} castShadow>
          <capsuleGeometry args={[0.12, 1.1, 8, 16]} />
          <meshStandardMaterial color="#3B82F6" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="crossover" label="Krossingover nuqtasi" basePosition={[0, 0.3, 0.1]} explodeOffset={[0, 0.9, 0.3]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere radius={0.22} color="#FACC15" emissive="#F59E0B" />
      </ExplodablePart>

      <ExplodablePart id="gametes" label="4 ta gaploid gameta (n)" basePosition={[0, -1.05, 0]} explodeOffset={[0, -0.6, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {[-1.1, -0.37, 0.37, 1.1].map((x, idx) => (
          <AtomSphere key={idx} position={[x, 0, 0]} radius={0.25} color="#10B981" />
        ))}
      </ExplodablePart>
    </group>
  );
}

export function ChromosomesModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.28;
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="chromatids" label="Qiz xromatidalar" explode={explode} explodeOffset={[0.65, 0, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0.9, 1.1, 0]}>
        <mesh position={[-0.25, 0, 0]} rotation={[0, 0, -0.22]} castShadow>
          <capsuleGeometry args={[0.2, 1.7, 10, 20]} />
          <meshStandardMaterial color="#8B5CF6" />
        </mesh>
        <mesh position={[0.25, 0, 0]} rotation={[0, 0, 0.22]} castShadow>
          <capsuleGeometry args={[0.2, 1.7, 10, 20]} />
          <meshStandardMaterial color="#7C3AED" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="centromere" label="Sentromera" explode={explode} explodeOffset={[0, 0, 0.85]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0, 0.4, 0.4]}>
        <AtomSphere radius={0.28} color="#FACC15" emissive="#F59E0B" />
      </ExplodablePart>

      <ExplodablePart id="telomeres" label="Telomeralar" explode={explode} explodeOffset={[0, 0.8, 0]} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0, 1.45, 0]}>
        {[[-0.46, 0.92, 0], [0.46, 0.92, 0], [-0.46, -0.92, 0], [0.46, -0.92, 0]].map((pos, idx) => (
          <AtomSphere key={idx} position={pos} radius={0.18} color="#06B6D4" />
        ))}
      </ExplodablePart>

      <ExplodablePart id="histones" label="Giston va DNK" basePosition={[1.25, -0.2, 0.35]} explodeOffset={[0.9, -0.3, 0.5]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {[0, 0.35, 0.7].map((y, idx) => (
          <group key={idx} position={[0, y - 0.3, 0]}>
            <AtomSphere radius={0.14} color="#EC4899" />
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.2, 0.04, 10, 24]} />
              <meshStandardMaterial color="#38BDF8" />
            </mesh>
          </group>
        ))}
      </ExplodablePart>
    </group>
  );
}

export function CellularMetabolismModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.26;
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="glucose" label="Glyukoza (C₆H₁₂O₆)" basePosition={[-1.4, 0.35, 0]} explodeOffset={[-0.9, 0.5, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh castShadow>
          <cylinderGeometry args={[0.45, 0.45, 0.18, 6]} />
          <meshStandardMaterial color="#38BDF8" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="glycolysis" label="Glikoliz (2 ATF)" basePosition={[-0.4, 0.1, 0]} explodeOffset={[-0.2, 0.7, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere position={[0, 0.25, 0]} radius={0.2} color="#A78BFA" />
        <AtomSphere position={[0, -0.25, 0]} radius={0.2} color="#A78BFA" />
        <BondCylinder start={[-0.85, 0.25, 0]} end={[0.45, 0, 0]} radius={0.04} color="#94A3B8" />
      </ExplodablePart>

      <ExplodablePart id="mitochondria" label="Mitoxondriya (36 ATF)" basePosition={[0.75, 0, 0]} explodeOffset={[0.7, 0.2, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart} labelOffset={[0, 0.7, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <capsuleGeometry args={[0.38, 0.85, 10, 20]} />
          <meshStandardMaterial color="#F97316" />
        </mesh>
      </ExplodablePart>

      <ExplodablePart id="atp" label="38 ta ATF energiya" basePosition={[0.8, 0.95, 0.4]} explodeOffset={[0.8, 0.95, 0.5]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {[-0.35, 0, 0.35].map((x, i) => (
          <AtomSphere key={i} position={[x, (i % 2) * 0.2, 0]} radius={0.18} color="#FACC15" emissive="#F59E0B" />
        ))}
      </ExplodablePart>
    </group>
  );
}

export function MendelianGeneticsModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.22;
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="parent-dom" label="Dominant (AA)" basePosition={[-0.9, 1.05, 0]} explodeOffset={[-0.8, 0.8, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere radius={0.38} color="#FACC15" />
      </ExplodablePart>

      <ExplodablePart id="parent-rec" label="Retsessiv (aa)" basePosition={[0.9, 1.05, 0]} explodeOffset={[0.8, 0.8, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere radius={0.38} color="#22C55E" />
      </ExplodablePart>

      <ExplodablePart id="f1-hybrid" label="F₁ duragay (Aa)" basePosition={[0, 0.25, 0]} explodeOffset={[0, 0.35, 0.5]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere position={[-0.45, 0, 0]} radius={0.28} color="#F59E0B" />
        <AtomSphere position={[0.45, 0, 0]} radius={0.28} color="#F59E0B" />
      </ExplodablePart>

      <ExplodablePart id="f2-grid" label="F₂ ajralish (3:1)" basePosition={[0, -0.75, 0]} explodeOffset={[0, -0.75, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <mesh position={[0, -0.2, 0]} receiveShadow>
          <boxGeometry args={[2.6, 0.14, 1.4]} />
          <meshStandardMaterial color="#8B5CF6" />
        </mesh>
        <AtomSphere position={[-0.85, 0.12, 0]} radius={0.24} color="#FACC15" />
        <AtomSphere position={[-0.28, 0.12, 0]} radius={0.24} color="#F59E0B" />
        <AtomSphere position={[0.28, 0.12, 0]} radius={0.24} color="#F59E0B" />
        <AtomSphere position={[0.85, 0.12, 0]} radius={0.24} color="#22C55E" />
      </ExplodablePart>
    </group>
  );
}

export function GeneticInheritanceModel({ explode, isPlaying, showLabels, selectedPart, onSelectPart }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (isPlaying && groupRef.current) groupRef.current.rotation.y += delta * 0.24;
  });

  return (
    <group ref={groupRef}>
      <ExplodablePart id="normal-gene" label="Asl DNK ketma-ketligi" basePosition={[-0.95, 0, 0]} explodeOffset={[-0.8, 0.2, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {[-0.6, -0.2, 0.2, 0.6].map((y, idx) => (
          <AtomSphere key={idx} position={[0, y, 0]} radius={0.18} color="#22C55E" />
        ))}
        <BondCylinder start={[0, -0.7, 0]} end={[0, 0.7, 0]} radius={0.05} color="#16A34A" />
      </ExplodablePart>

      <ExplodablePart id="point-mut" label="Nuqtaviy mutatsiya" basePosition={[0, 0, 0]} explodeOffset={[0, 0.7, 0.5]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere position={[0, 0.6, 0]} radius={0.16} color="#22C55E" />
        <AtomSphere position={[0, 0.15, 0]} radius={0.25} color="#EF4444" emissive="#EF4444" />
        <AtomSphere position={[0, -0.35, 0]} radius={0.16} color="#22C55E" />
      </ExplodablePart>

      <ExplodablePart id="polyploid" label="Poliploidiya (3n/4n)" basePosition={[0.95, 0.25, 0]} explodeOffset={[0.8, 0.5, 0]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        {[[-0.2, 0, 0], [0.2, 0, 0], [0, 0.28, 0], [0, -0.28, 0]].map((p, i) => (
          <mesh key={i} position={p}>
            <capsuleGeometry args={[0.07, 0.45, 6, 12]} />
            <meshStandardMaterial color="#8B5CF6" />
          </mesh>
        ))}
      </ExplodablePart>

      <ExplodablePart id="pedigree" label="Irsiy shajara" basePosition={[0, -1.05, 0.6]} explodeOffset={[0, -0.6, 0.7]} explode={explode} showLabels={showLabels} selectedPart={selectedPart} onSelectPart={onSelectPart}>
        <AtomSphere position={[-0.45, 0.25, 0]} radius={0.16} color="#06B6D4" />
        <AtomSphere position={[0.45, 0.25, 0]} radius={0.16} color="#06B6D4" />
        <AtomSphere position={[0, -0.2, 0]} radius={0.18} color="#EF4444" />
        <BondCylinder start={[-0.45, 0.25, 0]} end={[0.45, 0.25, 0]} radius={0.03} color="#64748B" />
        <BondCylinder start={[0, 0.25, 0]} end={[0, -0.2, 0]} radius={0.03} color="#64748B" />
      </ExplodablePart>
    </group>
  );
}
