import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";

/**
 * Wraps a 3D model part to support smooth Exploded View (Yoyish),
 * hover/selection highlighting, and optional Uzbek 3D Html labels.
 */
export function ExplodablePart({
  id,
  label,
  basePosition = [0, 0, 0],
  explodeOffset = [0, 0, 0],
  explode = 0,
  showLabels = false,
  selectedPart,
  onSelectPart,
  labelOffset = [0, 0.55, 0],
  children
}) {
  const groupRef = useRef();
  const isSelected = selectedPart === id;

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const targetX = basePosition[0] + explodeOffset[0] * explode;
    const targetY = basePosition[1] + explodeOffset[1] * explode;
    const targetZ = basePosition[2] + explodeOffset[2] * explode;

    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, Math.min(1, delta * 8));
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, Math.min(1, delta * 8));
    groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, Math.min(1, delta * 8));

    const targetScale = isSelected ? 1.07 : 1;
    groupRef.current.scale.setScalar(THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, Math.min(1, delta * 8)));
  });

  return (
    <group
      ref={groupRef}
      position={basePosition}
      onClick={(e) => {
        if (id && onSelectPart) {
          e.stopPropagation();
          onSelectPart(id);
        }
      }}
    >
      {children}
      {(showLabels || isSelected) && label && (
        <Html position={labelOffset} center distanceFactor={9} zIndexRange={[10, 0]}>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (id && onSelectPart) onSelectPart(id);
            }}
            className={`whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-bold shadow-md transition ${
              isSelected
                ? "bg-[#2563EB] text-white ring-2 ring-white"
                : "bg-white/95 text-[#172554] ring-1 ring-slate-300 hover:bg-blue-50"
            }`}
          >
            {label}
          </button>
        </Html>
      )}
    </group>
  );
}

/**
 * Draws a cylinder connecting two 3D points (useful for chemical bonds & lattices).
 */
export function BondCylinder({ start, end, radius = 0.06, color = "#94A3B8" }) {
  const startVec = new THREE.Vector3(...start);
  const endVec = new THREE.Vector3(...end);
  const mid = startVec.clone().add(endVec).multiplyScalar(0.5);
  const length = startVec.distanceTo(endVec);
  const dir = endVec.clone().sub(startVec).normalize();
  const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);

  return (
    <mesh position={mid} quaternion={quat} castShadow receiveShadow>
      <cylinderGeometry args={[radius, radius, length, 16]} />
      <meshStandardMaterial color={color} roughness={0.35} metalness={0.15} />
    </mesh>
  );
}

export const AtomSphere = React.forwardRef(function AtomSphere(
  { position = [0, 0, 0], radius = 0.35, color = "#2563EB", emissive = "#000000", roughness = 0.25, metalness = 0.15, opacity = 1 },
  ref
) {
  return (
    <mesh ref={ref} position={position} castShadow receiveShadow>
      <sphereGeometry args={[radius, 32, 32]} />
      <meshStandardMaterial
        color={color}
        emissive={emissive}
        emissiveIntensity={emissive === "#000000" ? 0 : 0.35}
        roughness={roughness}
        metalness={metalness}
        transparent={opacity < 1}
        opacity={opacity}
      />
    </mesh>
  );
});
