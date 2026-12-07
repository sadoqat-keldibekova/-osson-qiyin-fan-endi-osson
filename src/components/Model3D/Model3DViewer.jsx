import React, { Component, Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Grid } from "@react-three/drei";
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Play,
  Pause,
  Tag,
  Layers,
  Hand,
  Info,
  Dna,
  FlaskConical
} from "lucide-react";
import { DynamicTopicModel } from "./ModelRegistry";

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full flex-col items-center justify-center p-6 text-center text-slate-600">
          <p className="text-sm font-bold text-[#172554]">
            3D sahnani yuklashda muammo yuz berdi.
          </p>
          <p className="mt-1 text-xs">
            Brauzeringizda WebGL yoqilganligini tekshiring va sahifani yangilang.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function Model3DViewer({ topic, positionInfo }) {
  const [explodePercent, setExplodePercent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [selectedPart, setSelectedPart] = useState(null);
  const controlsRef = useRef();

  const components = topic?.model3D?.components || [];

  // Reset viewer state when topic changes
  useEffect(() => {
    setExplodePercent(0);
    setIsPlaying(true);
    setSelectedPart(components[0]?.id || null);
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  }, [topic?.id]);

  if (!topic) return null;

  const isBio = topic.subject === "biologiya";
  const activeComponent =
    components.find((c) => c.id === selectedPart) || components[0] || null;

  const handleZoom = (factor) => {
    const ctrl = controlsRef.current;
    if (!ctrl) return;
    const camera = ctrl.object;
    const target = ctrl.target;
    const dir = camera.position.clone().sub(target);
    const nextLen = Math.min(13, Math.max(2.6, dir.length() * factor));
    dir.setLength(nextLen);
    camera.position.copy(target.clone().add(dir));
    ctrl.update();
  };

  const handleResetCamera = () => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  };

  const toggleExplode = () => {
    setExplodePercent((prev) => (prev > 0 ? 0 : 75));
  };

  return (
    <section
      id="model-3d"
      aria-label="Interaktiv 3D o'quv maydoni"
      className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-soft"
    >
      {/* Top Header Strip inside 3D Studio */}
      <div className="border-b border-slate-100 bg-gradient-to-r from-slate-50 via-white to-blue-50/40 px-4 py-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Top-left: Subject and grade badge */}
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold ${
                isBio
                  ? "bg-emerald-100/80 text-emerald-800"
                  : "bg-blue-100/80 text-[#1E40AF]"
              }`}
            >
              {isBio ? <Dna className="h-3.5 w-3.5" /> : <FlaskConical className="h-3.5 w-3.5" />}
              {isBio ? "Biologiya" : "Kimyo"} • {topic.grade}-sinf
            </span>
            <span className="hidden rounded-full bg-purple-50 px-2.5 py-1 text-[11px] font-bold text-purple-700 sm:inline-flex">
              3D Interaktiv Laboratoriya
            </span>
          </div>

          {/* Top-right: Topic counter */}
          <div className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-[#172554]">
            {positionInfo?.index || 1} / {positionInfo?.total || 1} mavzu
          </div>
        </div>

        {/* Main title: Selected topic name */}
        <div className="mt-2.5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-lg font-extrabold text-[#172554] sm:text-2xl">
              {topic.model3D?.title || topic.title}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
              {topic.model3D?.description}
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Controls Bar: Left hint + Right Exploded View + Camera Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-white px-4 py-3 sm:px-6">
        {/* Left control */}
        <div className="inline-flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
          <Hand className="h-3.5 w-3.5 text-[#2563EB]" />
          <span>Sichqoncha yoki barmoq bilan 360° aylantiring</span>
        </div>

        {/* Center Camera & Display Tools */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleZoom(0.82)}
            title="Yaqinlashtirish"
            aria-label="Yaqinlashtirish"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition hover:border-[#2563EB] hover:bg-blue-50 hover:text-[#2563EB]"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => handleZoom(1.22)}
            title="Uzoqlashtirish"
            aria-label="Uzoqlashtirish"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition hover:border-[#2563EB] hover:bg-blue-50 hover:text-[#2563EB]"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleResetCamera}
            title="Kamerani tiklash"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-[#2563EB] hover:bg-blue-50 hover:text-[#2563EB]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Tiklash</span>
          </button>
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
              isPlaying
                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                : "border-slate-200 bg-slate-50 text-slate-600"
            }`}
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{isPlaying ? "Pauza" : "Animatsiya"}</span>
          </button>
          <button
            type="button"
            onClick={() => setShowLabels((s) => !s)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
              showLabels
                ? "border-blue-200 bg-blue-50 text-[#2563EB]"
                : "border-slate-200 bg-slate-50 text-slate-600"
            }`}
          >
            <Tag className="h-3.5 w-3.5" />
            <span>Yorliqlar</span>
          </button>
        </div>

        {/* Right control: Yoyish (Net) & percentage slider */}
        <div className="flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-slate-50/80 px-3 py-1.5">
          <button
            type="button"
            onClick={toggleExplode}
            className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-xs font-bold transition ${
              explodePercent > 0
                ? "bg-[#2563EB] text-white"
                : "bg-white text-[#172554] ring-1 ring-slate-200"
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>Yoyish (Net)</span>
          </button>
          <input
            type="range"
            min="0"
            max="100"
            value={explodePercent}
            aria-label="Yoyish foizi"
            onChange={(e) => setExplodePercent(Number(e.target.value))}
            className="oson-range w-24 sm:w-28"
          />
          <span className="w-9 text-right text-xs font-extrabold text-[#172554]">
            {explodePercent}%
          </span>
        </div>
      </div>

      {/* 3D Canvas Viewport */}
      <div className="relative h-[420px] w-full bg-[#EEF2F6] sm:h-[500px]">
        <CanvasErrorBoundary>
          <Canvas
            shadows
            dpr={[1, 2]}
            camera={{ position: [0, 2.2, 6.2], fov: 44 }}
            onPointerMissed={() => setSelectedPart(null)}
          >
            <color attach="background" args={["#EEF2F6"]} />
            <ambientLight intensity={0.75} />
            <hemisphereLight args={["#FFFFFF", "#CBD5E1", 0.65]} />
            <directionalLight
              position={[6, 9, 6]}
              intensity={1.15}
              castShadow
              shadow-mapSize-width={1024}
              shadow-mapSize-height={1024}
            />
            <pointLight position={[-5, 3, -4]} intensity={0.4} color="#60A5FA" />

            <Suspense fallback={null}>
              <group position={[0, 0.2, 0]}>
                <DynamicTopicModel
                  type={topic.model3D?.type}
                  subject={topic.subject}
                  explode={explodePercent / 100}
                  isPlaying={isPlaying}
                  showLabels={showLabels}
                  selectedPart={selectedPart}
                  onSelectPart={setSelectedPart}
                />
              </group>
            </Suspense>

            {/* Subtle perspective grid floor */}
            <Grid
              position={[0, -1.75, 0]}
              args={[18, 18]}
              cellSize={0.6}
              cellThickness={0.6}
              cellColor="#CBD5E1"
              sectionSize={3}
              sectionThickness={1}
              sectionColor="#94A3B8"
              fadeDistance={18}
              fadeStrength={1.2}
            />

            <OrbitControls
              ref={controlsRef}
              enablePan={false}
              minDistance={2.6}
              maxDistance={13}
              enableDamping
              dampingFactor={0.07}
            />
          </Canvas>
        </CanvasErrorBoundary>

        {/* Bottom-left: 3D MODEL ELEMENTLARI legend card (overlay on desktop, stacks nicely on small screens) */}
        <div className="pointer-events-auto absolute bottom-3 left-3 z-10 hidden max-w-xs rounded-2xl border border-slate-200/90 bg-white/95 p-3 shadow-lg backdrop-blur-md md:block">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#172554]">
              3D MODEL ELEMENTLARI
            </span>
            <span className="text-[10px] font-semibold text-slate-400">
              Bosing
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {components.map((comp) => {
              const active = selectedPart === comp.id;
              return (
                <button
                  key={comp.id}
                  type="button"
                  onClick={() => setSelectedPart(comp.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-[11px] font-bold transition ${
                    active
                      ? "bg-[#172554] text-white shadow-sm"
                      : "bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-[#2563EB]"
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full ring-1 ring-black/10"
                    style={{ backgroundColor: comp.color }}
                  />
                  <span>{comp.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile legend + Component Explanation Panel */}
      <div className="border-t border-slate-100 bg-slate-50/70 p-4 sm:px-6">
        <div className="mb-3 flex flex-wrap gap-1.5 md:hidden">
          {components.map((comp) => {
            const active = selectedPart === comp.id;
            return (
              <button
                key={comp.id}
                type="button"
                onClick={() => setSelectedPart(comp.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-bold transition ${
                  active
                    ? "bg-[#172554] text-white shadow-sm"
                    : "bg-white text-slate-700 ring-1 ring-slate-200"
                }`}
              >
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: comp.color }}
                />
                <span>{comp.name}</span>
              </button>
            );
          })}
        </div>

        {activeComponent && (
          <div className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-white p-3.5 shadow-sm">
            <div
              className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-white shadow-sm"
              style={{ backgroundColor: activeComponent.color }}
            >
              <Info className="h-4 w-4" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Tanlangan element:
                </span>
                <span className="text-sm font-extrabold text-[#172554]">
                  {activeComponent.name}
                </span>
              </div>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                {activeComponent.description}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
