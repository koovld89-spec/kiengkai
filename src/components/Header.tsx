import React from 'react';
import { 
  Compass, 
  Layers, 
  Grid3X3, 
  FileCode2, 
  Lock, 
  Download, 
  Moon, 
  Sun, 
  Crosshair, 
  Share2, 
  Sparkles,
  CheckCircle2,
  Maximize2
} from 'lucide-react';
import { ArchitecturalLocks, RenderItem } from '../types';

interface HeaderProps {
  activeView: 'studio' | 'gallery' | 'cad' | 'report';
  setActiveView: (view: 'studio' | 'gallery' | 'cad' | 'report') => void;
  activeItem: RenderItem;
  locks: ArchitecturalLocks;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  showGrid: boolean;
  setShowGrid: (val: boolean) => void;
  showCrosshairs: boolean;
  setShowCrosshairs: (val: boolean) => void;
  onOpenReport: () => void;
  onExport: (format: 'dxf' | 'pdf' | 'png' | 'json') => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeView,
  setActiveView,
  activeItem,
  locks,
  darkMode,
  setDarkMode,
  showGrid,
  setShowGrid,
  showCrosshairs,
  setShowCrosshairs,
  onOpenReport,
  onExport
}) => {
  const lockedCount = (Object.values(locks) as Array<{ locked: boolean; value: string }>).filter(l => l.locked).length;

  return (
    <header className="h-14 border-b border-[#c4c6cd]/50 bg-[#ffffff] dark:bg-[#162839] text-[#191c1d] dark:text-[#f8f9fa] flex items-center justify-between px-4 z-40 select-none transition-colors duration-200">
      {/* Brand & Project Info */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-[#162839] dark:bg-[#5cb8fd] flex items-center justify-center text-white dark:text-[#162839] font-bold shadow-sm">
            <Compass className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-sm tracking-tight text-[#162839] dark:text-white">
                ARCH AI STUDIO
              </span>
              <span className="label-caps px-1.5 py-0.5 rounded bg-[#edeeef] dark:bg-[#2c3e50] text-[#006397] dark:text-[#5cb8fd] border border-[#c4c6cd]/40 dark:border-[#5cb8fd]/30">
                v4.2-PRO
              </span>
            </div>
            <span className="data-mono text-[11px] text-[#43474c] dark:text-[#c4c6cd] truncate max-w-[200px] sm:max-w-[280px]">
              {activeItem.title}
            </span>
          </div>
        </div>

        <div className="hidden lg:block h-6 w-px bg-[#c4c6cd]/50 mx-2" />

        {/* Architectural Lock Global Status */}
        <div className="hidden md:flex items-center gap-2">
          <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-mono-tech border ${
            lockedCount > 0 
              ? 'bg-[#ffdeac]/40 dark:bg-[#362300]/80 text-[#604100] dark:text-[#ffba38] border-[#dc9a00]/40'
              : 'bg-[#edeeef] dark:bg-[#2c3e50] text-[#74777d] dark:text-[#c4c6cd] border-transparent'
          }`}>
            <Lock className={`w-3.5 h-3.5 ${lockedCount > 0 ? 'text-[#dc9a00]' : 'text-[#74777d]'}`} />
            <span>ARCH-LOCK:</span>
            <span className="font-semibold">{lockedCount} ACTIVE</span>
          </div>

          <div className="flex items-center gap-1 text-[11px] text-[#43474c] dark:text-[#c4c6cd] font-mono-tech px-2 py-0.5 rounded bg-[#f3f4f5] dark:bg-[#2c3e50]/60 border border-[#c4c6cd]/30">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>GEMINI 3.7 AIA-ENGINE</span>
          </div>
        </div>
      </div>

      {/* Center Viewport Navigation */}
      <nav className="flex items-center bg-[#f3f4f5] dark:bg-[#2c3e50] p-1 rounded-sm border border-[#c4c6cd]/50 dark:border-slate-700/60">
        <button
          onClick={() => setActiveView('studio')}
          className={`flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-sm transition-all ${
            activeView === 'studio'
              ? 'bg-white dark:bg-[#162839] text-[#162839] dark:text-white shadow-xs font-semibold'
              : 'text-[#43474c] dark:text-[#c4c6cd] hover:text-[#191c1d] dark:hover:text-white'
          }`}
        >
          <Layers className="w-3.5 h-3.5 text-[#006397] dark:text-[#5cb8fd]" />
          <span>Studio 3-Pane</span>
        </button>

        <button
          onClick={() => setActiveView('gallery')}
          className={`flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-sm transition-all ${
            activeView === 'gallery'
              ? 'bg-white dark:bg-[#162839] text-[#162839] dark:text-white shadow-xs font-semibold'
              : 'text-[#43474c] dark:text-[#c4c6cd] hover:text-[#191c1d] dark:hover:text-white'
          }`}
        >
          <Grid3X3 className="w-3.5 h-3.5 text-[#006397] dark:text-[#5cb8fd]" />
          <span>12-Col Gallery</span>
        </button>

        <button
          onClick={() => setActiveView('cad')}
          className={`flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-sm transition-all ${
            activeView === 'cad'
              ? 'bg-white dark:bg-[#162839] text-[#162839] dark:text-white shadow-xs font-semibold'
              : 'text-[#43474c] dark:text-[#c4c6cd] hover:text-[#191c1d] dark:hover:text-white'
          }`}
        >
          <Compass className="w-3.5 h-3.5 text-[#dc9a00]" />
          <span>Parametric CAD</span>
        </button>

        <button
          onClick={onOpenReport}
          className="flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-sm transition-all text-[#43474c] dark:text-[#c4c6cd] hover:text-[#191c1d] dark:hover:text-white hover:bg-white/50"
        >
          <FileCode2 className="w-3.5 h-3.5 text-[#006397] dark:text-[#5cb8fd]" />
          <span>AIA Spec Sheet</span>
        </button>
      </nav>

      {/* Right Tooling & Export Actions */}
      <div className="flex items-center gap-2">
        {/* Toggle Grid */}
        <button
          onClick={() => setShowGrid(!showGrid)}
          title="Toggle Blueprint Grid (G)"
          className={`p-1.5 rounded border text-xs transition-colors ${
            showGrid
              ? 'bg-[#e7e8e9] dark:bg-[#2c3e50] text-[#006397] dark:text-[#5cb8fd] border-[#5cb8fd]/50'
              : 'bg-transparent text-[#74777d] border-transparent hover:border-[#c4c6cd]/50'
          }`}
        >
          <Grid3X3 className="w-4 h-4" />
        </button>

        {/* Toggle Crosshairs */}
        <button
          onClick={() => setShowCrosshairs(!showCrosshairs)}
          title="Toggle CAD Crosshair HUD (C)"
          className={`p-1.5 rounded border text-xs transition-colors ${
            showCrosshairs
              ? 'bg-[#e7e8e9] dark:bg-[#2c3e50] text-[#dc9a00] border-[#dc9a00]/50'
              : 'bg-transparent text-[#74777d] border-transparent hover:border-[#c4c6cd]/50'
          }`}
        >
          <Crosshair className="w-4 h-4" />
        </button>

        {/* Export Dropdown / Actions */}
        <div className="relative group">
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-[#162839] hover:bg-[#2c3e50] text-white text-xs font-medium rounded-sm transition-colors shadow-xs">
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Export</span>
          </button>
          
          <div className="absolute right-0 top-full mt-1 w-44 bg-white dark:bg-[#162839] border border-[#c4c6cd]/60 dark:border-slate-700 shadow-xl rounded-sm py-1 hidden group-hover:block z-50">
            <div className="px-3 py-1 text-[10px] font-mono-tech text-[#74777d] border-b border-[#c4c6cd]/30 uppercase">
              Drafting Deliverables
            </div>
            <button
              onClick={() => onExport('png')}
              className="w-full text-left px-3 py-1.5 text-xs hover:bg-[#f3f4f5] dark:hover:bg-[#2c3e50] flex items-center justify-between text-[#191c1d] dark:text-white"
            >
              <span>4K Render (.PNG)</span>
              <span className="data-mono text-[10px] text-[#74777d]">3840px</span>
            </button>
            <button
              onClick={() => onExport('dxf')}
              className="w-full text-left px-3 py-1.5 text-xs hover:bg-[#f3f4f5] dark:hover:bg-[#2c3e50] flex items-center justify-between text-[#191c1d] dark:text-white"
            >
              <span>AutoCAD Vector (.DXF)</span>
              <span className="data-mono text-[10px] text-[#74777d]">CAD</span>
            </button>
            <button
              onClick={() => onExport('pdf')}
              className="w-full text-left px-3 py-1.5 text-xs hover:bg-[#f3f4f5] dark:hover:bg-[#2c3e50] flex items-center justify-between text-[#191c1d] dark:text-white"
            >
              <span>AIA Spec Sheet (.PDF)</span>
              <span className="data-mono text-[10px] text-[#74777d]">AIA-Doc</span>
            </button>
            <button
              onClick={() => onExport('json')}
              className="w-full text-left px-3 py-1.5 text-xs hover:bg-[#f3f4f5] dark:hover:bg-[#2c3e50] flex items-center justify-between text-[#191c1d] dark:text-white"
            >
              <span>BIM Metadata (.JSON)</span>
              <span className="data-mono text-[10px] text-[#74777d]">Specs</span>
            </button>
          </div>
        </div>

        {/* Theme Switcher */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          title="Toggle Day/Dark Studio Theme"
          className="p-1.5 rounded-sm text-[#43474c] dark:text-[#c4c6cd] hover:bg-[#f3f4f5] dark:hover:bg-[#2c3e50] transition-colors"
        >
          {darkMode ? <Sun className="w-4 h-4 text-[#ffba38]" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>
    </header>
  );
};
