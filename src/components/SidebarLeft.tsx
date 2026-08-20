import React from 'react';
import { 
  History, 
  Sparkles, 
  Building2, 
  Palette, 
  Camera, 
  Sun, 
  Sliders, 
  ChevronRight,
  GitBranch,
  Layers,
  Clock
} from 'lucide-react';
import { RenderItem, StylePreset, BuildingType, ViewType, SunStudyConfig } from '../types';

interface SidebarLeftProps {
  history: RenderItem[];
  activeItem: RenderItem;
  onSelectItem: (item: RenderItem) => void;
  stylePreset: StylePreset;
  setStylePreset: (val: StylePreset) => void;
  buildingType: BuildingType;
  setBuildingType: (val: BuildingType) => void;
  viewType: ViewType;
  setViewType: (val: ViewType) => void;
  sunStudy: SunStudyConfig;
  setSunStudy: React.Dispatch<React.SetStateAction<SunStudyConfig>>;
}

const STYLE_PRESETS: Array<{ id: StylePreset; label: string; desc: string; color: string }> = [
  { id: 'Scandinavian Timber', label: 'Glulam & Timber', desc: 'Warm Nordic mass timber, biophilic wood', color: '#dc9a00' },
  { id: 'Parametric Fluid', label: 'Parametric Fluid', desc: 'Continuous organic curvature, freeform', color: '#006397' },
  { id: 'Brutalist Concrete', label: 'Brutalist Concrete', desc: 'Monolithic raw fair-faced concrete mass', color: '#74777d' },
  { id: 'Biophilic Glass', label: 'Biophilic & ETFE', desc: 'Pneumatic cushions, daylight autonomy', color: '#5cb8fd' },
  { id: 'Corten & Earth', label: 'Cor-Ten & Earth', desc: 'Weathered rusted steel, rammed earth', color: '#604100' },
  { id: 'Bauhaus Minimal', label: 'Bauhaus Minimal', desc: 'Pure geometric steel & white stucco', color: '#162839' },
  { id: 'High-Tech Steel', label: 'High-Tech Diagrid', desc: 'Exposed structural steel trusses', color: '#2c3e50' }
];

const BUILDING_TYPES: BuildingType[] = [
  'Cultural Pavilion',
  'Residential Villa',
  'High-Rise Tower',
  'Civic Museum',
  'Adaptive Loft',
  'Urban Masterplan',
  'Parametric Canopy',
  'Biophilic Research Center'
];

const VIEW_TYPES: ViewType[] = [
  'Exterior Perspective',
  'Golden Hour Dusk',
  'Schematic Axonometric',
  'Interior Section Cut',
  'Structural Blueprint',
  'Aerial Masterplan'
];

export const SidebarLeft: React.FC<SidebarLeftProps> = ({
  history,
  activeItem,
  onSelectItem,
  stylePreset,
  setStylePreset,
  buildingType,
  setBuildingType,
  viewType,
  setViewType,
  sunStudy,
  setSunStudy
}) => {
  return (
    <aside className="w-80 border-r border-[#c4c6cd]/50 dark:border-slate-800 bg-[#ffffff] dark:bg-[#162839] text-[#191c1d] dark:text-[#f8f9fa] flex flex-col h-full overflow-y-auto select-none transition-colors">
      {/* Sidebar Header */}
      <div className="p-3 border-b border-[#c4c6cd]/40 dark:border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <History className="w-4 h-4 text-[#006397] dark:text-[#5cb8fd]" />
          <span className="label-caps text-xs">Architectural Workspace</span>
        </div>
        <span className="data-mono text-[11px] text-[#74777d]">{history.length} Iterations</span>
      </div>

      {/* Iteration History Timeline */}
      <div className="p-3 border-b border-[#c4c6cd]/40 dark:border-slate-800">
        <div className="flex items-center justify-between mb-2">
          <span className="label-caps text-[10px] text-[#74777d] dark:text-[#c4c6cd]">
            Iteration Branches
          </span>
          <span className="data-mono text-[10px] text-[#006397] dark:text-[#5cb8fd] flex items-center gap-1">
            <GitBranch className="w-3 h-3" /> Branch: main
          </span>
        </div>

        <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
          {history.map((hist, idx) => (
            <div
              key={hist.id}
              onClick={() => onSelectItem(hist)}
              className={`p-2 rounded border cursor-pointer transition-all flex items-center gap-2.5 ${
                activeItem.id === hist.id
                  ? 'bg-[#edeeef] dark:bg-[#2c3e50] border-[#006397] dark:border-[#5cb8fd] shadow-xs'
                  : 'bg-[#f8f9fa] dark:bg-[#1e2226] border-[#c4c6cd]/40 dark:border-slate-800 hover:border-[#c4c6cd]'
              }`}
            >
              <img
                src={hist.imageUrl}
                alt={hist.title}
                className="w-10 h-10 rounded object-cover border border-[#c4c6cd]/50 shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold truncate text-[#162839] dark:text-white">
                    {hist.title}
                  </span>
                  <span className="data-mono text-[9px] text-[#74777d]">v1.{history.length - idx}</span>
                </div>
                <div className="text-[10px] text-[#74777d] truncate">
                  {hist.stylePreset} • {hist.metadata.gridSpan}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Architectural Style Presets */}
      <div className="p-3 border-b border-[#c4c6cd]/40 dark:border-slate-800">
        <div className="flex items-center justify-between mb-2">
          <span className="label-caps text-[10px] text-[#74777d] dark:text-[#c4c6cd]">
            Material Archetypes
          </span>
          <Palette className="w-3.5 h-3.5 text-[#74777d]" />
        </div>

        <div className="space-y-1.5">
          {STYLE_PRESETS.map((preset) => (
            <button
              key={preset.id}
              onClick={() => setStylePreset(preset.id)}
              className={`w-full text-left p-2 rounded text-xs border transition-all flex items-center justify-between ${
                stylePreset === preset.id
                  ? 'bg-[#162839] text-white dark:bg-[#5cb8fd] dark:text-[#162839] font-medium border-transparent shadow-xs'
                  : 'bg-[#f8f9fa] dark:bg-[#1e2226] text-[#43474c] dark:text-[#c4c6cd] border-[#c4c6cd]/40 dark:border-slate-800 hover:bg-[#edeeef]'
              }`}
            >
              <div className="flex items-center gap-2">
                <span 
                  className="w-2.5 h-2.5 rounded-full shrink-0" 
                  style={{ backgroundColor: preset.color }}
                />
                <div>
                  <div className="font-semibold leading-tight">{preset.label}</div>
                  <div className="text-[10px] opacity-75 leading-tight">{preset.desc}</div>
                </div>
              </div>
              <ChevronRight className="w-3 h-3 opacity-50" />
            </button>
          ))}
        </div>
      </div>

      {/* Building Typology */}
      <div className="p-3 border-b border-[#c4c6cd]/40 dark:border-slate-800">
        <div className="flex items-center justify-between mb-2">
          <span className="label-caps text-[10px] text-[#74777d] dark:text-[#c4c6cd]">
            Building Typology
          </span>
          <Building2 className="w-3.5 h-3.5 text-[#74777d]" />
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          {BUILDING_TYPES.map((bType) => (
            <button
              key={bType}
              onClick={() => setBuildingType(bType)}
              className={`p-1.5 text-[11px] rounded text-left truncate border transition-all ${
                buildingType === bType
                  ? 'bg-[#006397] text-white dark:bg-[#2c3e50] dark:text-[#5cb8fd] border-transparent font-medium'
                  : 'bg-[#f8f9fa] dark:bg-[#1e2226] text-[#43474c] dark:text-[#c4c6cd] border-[#c4c6cd]/40 dark:border-slate-800 hover:bg-[#edeeef]'
              }`}
            >
              {bType}
            </button>
          ))}
        </div>
      </div>

      {/* View Angle / Atmosphere */}
      <div className="p-3 border-b border-[#c4c6cd]/40 dark:border-slate-800">
        <div className="flex items-center justify-between mb-2">
          <span className="label-caps text-[10px] text-[#74777d] dark:text-[#c4c6cd]">
            View Perspective
          </span>
          <Camera className="w-3.5 h-3.5 text-[#74777d]" />
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          {VIEW_TYPES.map((vType) => (
            <button
              key={vType}
              onClick={() => setViewType(vType)}
              className={`p-1.5 text-[11px] rounded text-left truncate border transition-all ${
                viewType === vType
                  ? 'bg-[#006397] text-white dark:bg-[#2c3e50] dark:text-[#5cb8fd] border-transparent font-medium'
                  : 'bg-[#f8f9fa] dark:bg-[#1e2226] text-[#43474c] dark:text-[#c4c6cd] border-[#c4c6cd]/40 dark:border-slate-800 hover:bg-[#edeeef]'
              }`}
            >
              {vType}
            </button>
          ))}
        </div>
      </div>

      {/* Sun Study & Solar Simulation */}
      <div className="p-3">
        <div className="flex items-center justify-between mb-2">
          <span className="label-caps text-[10px] text-[#74777d] dark:text-[#c4c6cd]">
            Sun Study Simulation
          </span>
          <Sun className="w-3.5 h-3.5 text-[#dc9a00]" />
        </div>

        <div className="space-y-2.5 text-xs">
          {/* Solar Azimuth */}
          <div>
            <div className="flex items-center justify-between text-[11px] font-mono-tech mb-1">
              <span className="text-[#43474c] dark:text-[#c4c6cd]">Solar Azimuth:</span>
              <strong className="text-[#dc9a00]">{sunStudy.azimuth}°</strong>
            </div>
            <input
              type="range"
              min="0"
              max="360"
              value={sunStudy.azimuth}
              onChange={(e) => setSunStudy(prev => ({ ...prev, azimuth: parseInt(e.target.value) }))}
              className="w-full h-1.5 bg-[#edeeef] dark:bg-[#2c3e50] rounded appearance-none accent-[#dc9a00]"
            />
          </div>

          {/* Solar Altitude */}
          <div>
            <div className="flex items-center justify-between text-[11px] font-mono-tech mb-1">
              <span className="text-[#43474c] dark:text-[#c4c6cd]">Solar Altitude:</span>
              <strong className="text-[#dc9a00]">{sunStudy.altitude}°</strong>
            </div>
            <input
              type="range"
              min="0"
              max="90"
              value={sunStudy.altitude}
              onChange={(e) => setSunStudy(prev => ({ ...prev, altitude: parseInt(e.target.value) }))}
              className="w-full h-1.5 bg-[#edeeef] dark:bg-[#2c3e50] rounded appearance-none accent-[#dc9a00]"
            />
          </div>

          {/* Season Quick Select */}
          <div className="grid grid-cols-3 gap-1 pt-1">
            {(['Equinox', 'Summer Solstice', 'Winter Solstice'] as const).map((season) => (
              <button
                key={season}
                onClick={() => setSunStudy(prev => ({
                  ...prev,
                  season,
                  altitude: season === 'Summer Solstice' ? 68 : season === 'Winter Solstice' ? 24 : 45
                }))}
                className={`py-1 text-[10px] rounded font-mono-tech border text-center ${
                  sunStudy.season === season
                    ? 'bg-[#ffdeac] text-[#362300] border-[#dc9a00] font-semibold'
                    : 'bg-[#f8f9fa] dark:bg-[#1e2226] text-[#74777d] border-[#c4c6cd]/40'
                }`}
              >
                {season.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};
