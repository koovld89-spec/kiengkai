import React, { useState } from 'react';
import { 
  Sliders, 
  Lock, 
  Unlock, 
  Dice5, 
  Zap, 
  Cpu, 
  Scale, 
  ShieldCheck, 
  Flame, 
  DollarSign,
  Leaf,
  Layers,
  ChevronDown,
  ChevronUp,
  Settings2,
  HelpCircle
} from 'lucide-react';
import { ArchitecturalLocks, RenderItem } from '../types';

interface SidebarRightProps {
  item: RenderItem;
  locks: ArchitecturalLocks;
  onToggleLock: (key: keyof ArchitecturalLocks) => void;
  onUpdateLockValue: (key: keyof ArchitecturalLocks, value: string) => void;
  gridSpan: string;
  setGridSpan: (val: string) => void;
  cantileverSpan: string;
  setCantileverSpan: (val: string) => void;
  ceilingHeight: string;
  setCeilingHeight: (val: string) => void;
  aspectRatio: string;
  setAspectRatio: (val: string) => void;
  resolution: string;
  setResolution: (val: string) => void;
  seed: number;
  setSeed: (val: number) => void;
  samplingSteps: number;
  setSamplingSteps: (val: number) => void;
  cfgScale: number;
  setCfgScale: (val: number) => void;
}

export const SidebarRight: React.FC<SidebarRightProps> = ({
  item,
  locks,
  onToggleLock,
  onUpdateLockValue,
  gridSpan,
  setGridSpan,
  cantileverSpan,
  setCantileverSpan,
  ceilingHeight,
  setCeilingHeight,
  aspectRatio,
  setAspectRatio,
  resolution,
  setResolution,
  seed,
  setSeed,
  samplingSteps,
  setSamplingSteps,
  cfgScale,
  setCfgScale
}) => {
  const [editingLock, setEditingLock] = useState<keyof ArchitecturalLocks | null>(null);

  const handleRandomizeSeed = () => {
    setSeed(Math.floor(Math.random() * 900000) + 100000);
  };

  return (
    <aside className="w-[320px] shrink-0 border-l border-[#c4c6cd]/50 dark:border-slate-800 bg-[#ffffff] dark:bg-[#162839] text-[#191c1d] dark:text-[#f8f9fa] flex flex-col h-full overflow-y-auto select-none transition-colors">
      {/* Sidebar Title */}
      <div className="p-3 border-b border-[#c4c6cd]/40 dark:border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Settings2 className="w-4 h-4 text-[#006397] dark:text-[#5cb8fd]" />
          <span className="label-caps text-xs">AIA Parameter Inspector</span>
        </div>
        <span className="data-mono text-[10px] text-[#dc9a00] font-semibold">CAD-LOCK 3.0</span>
      </div>

      {/* 1. Architectural Locks Controls */}
      <div className="p-3 border-b border-[#c4c6cd]/40 dark:border-slate-800">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5">
            <span className="label-caps text-[10px] text-[#74777d] dark:text-[#c4c6cd]">
              Architectural Locks
            </span>
            <span className="text-[10px] text-[#dc9a00] font-mono-tech">
              ({(Object.values(locks) as Array<{ locked: boolean; value: string }>).filter(l => l.locked).length}/5)
            </span>
          </div>
          <span title="Locked parameters will be strictly enforced across prompt regenerations" className="text-[#74777d]">
            <HelpCircle className="w-3.5 h-3.5" />
          </span>
        </div>

        <div className="space-y-1.5">
          {(Object.keys(locks) as Array<keyof ArchitecturalLocks>).map((key) => {
            const lockObj = locks[key];
            const isEditing = editingLock === key;

            return (
              <div 
                key={key}
                className={`p-2 rounded border transition-all ${
                  lockObj.locked
                    ? 'bg-[#ffdeac]/30 dark:bg-[#362300]/60 border-[#dc9a00]/70 text-[#362300] dark:text-[#ffba38]'
                    : 'bg-[#f8f9fa] dark:bg-[#1e2226] border-[#c4c6cd]/40 dark:border-slate-800 text-[#43474c] dark:text-[#c4c6cd]'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => onToggleLock(key)}
                      className={`p-1 rounded transition-colors ${
                        lockObj.locked 
                          ? 'bg-[#dc9a00] text-white shadow-xs' 
                          : 'bg-[#edeeef] dark:bg-[#2c3e50] text-[#74777d]'
                      }`}
                    >
                      {lockObj.locked ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
                    </button>
                    <span className="label-caps text-[10px] font-bold">
                      {key} Lock
                    </span>
                  </div>
                  
                  <button
                    onClick={() => setEditingLock(isEditing ? null : key)}
                    className="text-[10px] font-mono-tech text-[#006397] dark:text-[#5cb8fd] hover:underline"
                  >
                    {isEditing ? 'Done' : 'Edit Spec'}
                  </button>
                </div>

                {isEditing ? (
                  <input
                    type="text"
                    value={lockObj.value}
                    onChange={(e) => onUpdateLockValue(key, e.target.value)}
                    className="w-full text-[11px] font-mono-tech p-1 rounded border border-[#c4c6cd] dark:border-slate-700 bg-white dark:bg-[#162839] text-[#191c1d] dark:text-white"
                  />
                ) : (
                  <div className="data-mono text-[11px] truncate opacity-90 pl-6">
                    {lockObj.value}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. CAD Structural Steppers */}
      <div className="p-3 border-b border-[#c4c6cd]/40 dark:border-slate-800">
        <div className="flex items-center justify-between mb-2">
          <span className="label-caps text-[10px] text-[#74777d] dark:text-[#c4c6cd]">
            CAD Structural Metrics
          </span>
          <Scale className="w-3.5 h-3.5 text-[#74777d]" />
        </div>

        <div className="space-y-2.5 text-xs">
          {/* Column Grid Span */}
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-[#43474c] dark:text-[#c4c6cd]">Grid Bay Span:</span>
            <div className="flex items-center gap-1">
              {['6.0m', '8.4m', '12.0m', '16.0m'].map((span) => (
                <button
                  key={span}
                  onClick={() => setGridSpan(span)}
                  className={`px-2 py-0.5 text-[10px] font-mono-tech rounded border ${
                    gridSpan === span
                      ? 'bg-[#162839] text-white dark:bg-[#5cb8fd] dark:text-[#162839] border-transparent font-bold'
                      : 'bg-[#f8f9fa] dark:bg-[#1e2226] text-[#74777d] border-[#c4c6cd]/40'
                  }`}
                >
                  {span}
                </button>
              ))}
            </div>
          </div>

          {/* Cantilever Overhang */}
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-[#43474c] dark:text-[#c4c6cd]">Cantilever Overhang:</span>
            <div className="flex items-center gap-1">
              {['2.4m', '4.8m', '6.2m', '8.0m'].map((span) => (
                <button
                  key={span}
                  onClick={() => setCantileverSpan(span)}
                  className={`px-2 py-0.5 text-[10px] font-mono-tech rounded border ${
                    cantileverSpan === span
                      ? 'bg-[#dc9a00] text-white dark:bg-[#ffba38] dark:text-[#362300] border-transparent font-bold'
                      : 'bg-[#f8f9fa] dark:bg-[#1e2226] text-[#74777d] border-[#c4c6cd]/40'
                  }`}
                >
                  {span}
                </button>
              ))}
            </div>
          </div>

          {/* Floor-to-Ceiling Height */}
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-[#43474c] dark:text-[#c4c6cd]">Ceiling Height:</span>
            <div className="flex items-center gap-1">
              {['3.2m', '3.8m', '4.2m', '6.0m'].map((h) => (
                <button
                  key={h}
                  onClick={() => setCeilingHeight(h)}
                  className={`px-2 py-0.5 text-[10px] font-mono-tech rounded border ${
                    ceilingHeight === h
                      ? 'bg-[#006397] text-white dark:bg-[#5cb8fd] dark:text-[#162839] border-transparent font-bold'
                      : 'bg-[#f8f9fa] dark:bg-[#1e2226] text-[#74777d] border-[#c4c6cd]/40'
                  }`}
                >
                  {h}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Engine & Sampling Settings */}
      <div className="p-3 border-b border-[#c4c6cd]/40 dark:border-slate-800">
        <div className="flex items-center justify-between mb-2">
          <span className="label-caps text-[10px] text-[#74777d] dark:text-[#c4c6cd]">
            Diffusion & Engine Config
          </span>
          <Cpu className="w-3.5 h-3.5 text-[#74777d]" />
        </div>

        <div className="space-y-2.5 text-xs">
          {/* Seed Input */}
          <div>
            <div className="flex items-center justify-between text-[11px] font-mono-tech mb-1">
              <span className="text-[#43474c] dark:text-[#c4c6cd]">Seed Value:</span>
              <button
                onClick={handleRandomizeSeed}
                className="flex items-center gap-1 text-[10px] text-[#006397] dark:text-[#5cb8fd] hover:underline"
              >
                <Dice5 className="w-3 h-3" /> Randomize
              </button>
            </div>
            <input
              type="number"
              value={seed}
              onChange={(e) => setSeed(parseInt(e.target.value) || 0)}
              className="w-full font-mono-tech text-xs p-1.5 rounded border border-[#c4c6cd] dark:border-slate-700 bg-[#f8f9fa] dark:bg-[#1e2226] text-[#191c1d] dark:text-white"
            />
          </div>

          {/* Aspect Ratio */}
          <div>
            <span className="text-[11px] font-mono-tech text-[#43474c] dark:text-[#c4c6cd] block mb-1">
              Frame Aspect Ratio:
            </span>
            <div className="grid grid-cols-4 gap-1">
              {['16:9', '4:3', '1:1', '21:9'].map((ratio) => (
                <button
                  key={ratio}
                  onClick={() => setAspectRatio(ratio)}
                  className={`py-1 text-[10px] font-mono-tech rounded border text-center ${
                    aspectRatio === ratio
                      ? 'bg-[#162839] text-white dark:bg-[#5cb8fd] dark:text-[#162839] border-transparent font-bold'
                      : 'bg-[#f8f9fa] dark:bg-[#1e2226] text-[#74777d] border-[#c4c6cd]/40'
                  }`}
                >
                  {ratio}
                </button>
              ))}
            </div>
          </div>

          {/* Resolution Target */}
          <div>
            <span className="text-[11px] font-mono-tech text-[#43474c] dark:text-[#c4c6cd] block mb-1">
              Resolution Spec:
            </span>
            <div className="grid grid-cols-3 gap-1">
              {['1080p FHD', '2K QHD', '4K UHD'].map((res) => (
                <button
                  key={res}
                  onClick={() => setResolution(res)}
                  className={`py-1 text-[10px] font-mono-tech rounded border text-center ${
                    resolution.includes(res.split(' ')[0])
                      ? 'bg-[#006397] text-white dark:bg-[#5cb8fd] dark:text-[#162839] border-transparent font-bold'
                      : 'bg-[#f8f9fa] dark:bg-[#1e2226] text-[#74777d] border-[#c4c6cd]/40'
                  }`}
                >
                  {res}
                </button>
              ))}
            </div>
          </div>

          {/* Sampling Steps Slider */}
          <div>
            <div className="flex items-center justify-between text-[11px] font-mono-tech mb-1">
              <span className="text-[#43474c] dark:text-[#c4c6cd]">Sampling Steps (CAD Precision):</span>
              <strong className="text-[#162839] dark:text-white">{samplingSteps}</strong>
            </div>
            <input
              type="range"
              min="20"
              max="75"
              value={samplingSteps}
              onChange={(e) => setSamplingSteps(parseInt(e.target.value))}
              className="w-full h-1.5 bg-[#edeeef] dark:bg-[#2c3e50] rounded appearance-none accent-[#006397]"
            />
          </div>

          {/* CFG Guidance Scale */}
          <div>
            <div className="flex items-center justify-between text-[11px] font-mono-tech mb-1">
              <span className="text-[#43474c] dark:text-[#c4c6cd]">Prompt Guidance (CFG):</span>
              <strong className="text-[#162839] dark:text-white">{cfgScale.toFixed(1)}</strong>
            </div>
            <input
              type="range"
              min="1.0"
              max="15.0"
              step="0.5"
              value={cfgScale}
              onChange={(e) => setCfgScale(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-[#edeeef] dark:bg-[#2c3e50] rounded appearance-none accent-[#006397]"
            />
          </div>
        </div>
      </div>

      {/* 4. Live Structural & Environmental HUD */}
      <div className="p-3 bg-[#f8f9fa] dark:bg-[#121212] flex-1">
        <div className="flex items-center justify-between mb-2">
          <span className="label-caps text-[10px] text-[#74777d] dark:text-[#c4c6cd]">
            AIA Performance Metrics
          </span>
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
        </div>

        <div className="space-y-2">
          {/* Structural Integrity */}
          <div className="p-2 rounded bg-white dark:bg-[#1e2226] border border-[#c4c6cd]/40 dark:border-slate-800">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-[#43474c] dark:text-[#c4c6cd]">Structural Integrity:</span>
              <strong className="text-emerald-600 font-mono-tech">{item.specs.structuralIntegrity}%</strong>
            </div>
            <div className="w-full h-1.5 bg-[#edeeef] dark:bg-[#2c3e50] rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${item.specs.structuralIntegrity}%` }} />
            </div>
          </div>

          {/* Solar Autonomy */}
          <div className="p-2 rounded bg-white dark:bg-[#1e2226] border border-[#c4c6cd]/40 dark:border-slate-800">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-[#43474c] dark:text-[#c4c6cd]">Daylight Autonomy (sDA):</span>
              <strong className="text-[#dc9a00] font-mono-tech">{item.specs.solarEfficiency}%</strong>
            </div>
            <div className="w-full h-1.5 bg-[#edeeef] dark:bg-[#2c3e50] rounded-full overflow-hidden">
              <div className="h-full bg-[#dc9a00] rounded-full" style={{ width: `${item.specs.solarEfficiency}%` }} />
            </div>
          </div>

          {/* Embodied Carbon & FAR */}
          <div className="grid grid-cols-2 gap-2 text-[11px] font-mono-tech">
            <div className="p-2 rounded bg-white dark:bg-[#1e2226] border border-[#c4c6cd]/40 dark:border-slate-800">
              <span className="text-[10px] text-[#74777d] block">Carbon Index</span>
              <span className="font-semibold text-emerald-600 truncate block">{item.specs.embodiedCarbon}</span>
            </div>
            <div className="p-2 rounded bg-white dark:bg-[#1e2226] border border-[#c4c6cd]/40 dark:border-slate-800">
              <span className="text-[10px] text-[#74777d] block">Zoning FAR</span>
              <span className="font-semibold text-[#006397] dark:text-[#5cb8fd] truncate block">{item.specs.floorAreaRatio}</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};
