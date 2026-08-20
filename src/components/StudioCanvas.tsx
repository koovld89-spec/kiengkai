import React, { useState, useRef, useEffect } from 'react';
import { 
  Eye, 
  Layers, 
  Columns, 
  Sun, 
  Box, 
  ZoomIn, 
  ZoomOut, 
  Maximize, 
  Ruler, 
  MapPin, 
  Sparkles, 
  Lock, 
  Unlock, 
  Play, 
  RotateCcw,
  Sliders,
  ChevronRight,
  Info,
  CheckCircle,
  Plus
} from 'lucide-react';
import { RenderItem, ArchitecturalLocks, AnnotationPin, SunStudyConfig } from '../types';
import { ComparisonSlider } from './ComparisonSlider';
import { ARCHITECTURAL_VOCABULARY_SUGGESTIONS } from '../data/mockData';

interface StudioCanvasProps {
  item: RenderItem;
  locks: ArchitecturalLocks;
  onToggleLock: (key: keyof ArchitecturalLocks) => void;
  showGrid: boolean;
  showCrosshairs: boolean;
  prompt: string;
  setPrompt: (val: string) => void;
  isGenerating: boolean;
  generationProgress: number;
  onGenerate: () => void;
  onEnhancePrompt: () => void;
  isEnhancing: boolean;
  sunStudy: SunStudyConfig;
  onAddAnnotation: (pin: Omit<AnnotationPin, 'id'>) => void;
}

export const StudioCanvas: React.FC<StudioCanvasProps> = ({
  item,
  locks,
  onToggleLock,
  showGrid,
  showCrosshairs,
  prompt,
  setPrompt,
  isGenerating,
  generationProgress,
  onGenerate,
  onEnhancePrompt,
  isEnhancing,
  sunStudy,
  onAddAnnotation
}) => {
  // Viewport mode
  const [viewportMode, setViewportMode] = useState<'render' | 'schematic' | 'split' | 'solar' | 'wireframe'>('render');
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [activePin, setActivePin] = useState<AnnotationPin | null>(null);
  const [rulerActive, setRulerActive] = useState<boolean>(false);
  const [rulerPoints, setRulerPoints] = useState<Array<{ x: number; y: number }>>([]);
  const [mouseCoords, setMouseCoords] = useState<{ x: number; y: number; worldX: string; worldY: string }>({
    x: 0,
    y: 0,
    worldX: '+0.00m',
    worldY: '+0.00m'
  });
  const [isAddingPin, setIsAddingPin] = useState<boolean>(false);
  const [newPinNote, setNewPinNote] = useState<string>('');
  const [newPinTitle, setNewPinTitle] = useState<string>('');
  const [pendingPinPos, setPendingPinPos] = useState<{ x: number; y: number } | null>(null);

  const canvasRef = useRef<HTMLDivElement>(null);

  // Handle canvas mouse move for CAD coordinates HUD
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Calculate simulated world coordinates based on grid scale
    const normX = (x / rect.width) * 100;
    const normY = (y / rect.height) * 100;
    const worldX = `+${((normX * 0.48) - 24).toFixed(2)}m`;
    const worldY = `+${(((100 - normY) * 0.32)).toFixed(2)}m`;

    setMouseCoords({ x, y, worldX, worldY });
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const clickX = ((e.clientX - rect.left) / rect.width) * 100;
    const clickY = ((e.clientY - rect.top) / rect.height) * 100;

    if (rulerActive) {
      if (rulerPoints.length === 0) {
        setRulerPoints([{ x: clickX, y: clickY }]);
      } else if (rulerPoints.length === 1) {
        setRulerPoints([...rulerPoints, { x: clickX, y: clickY }]);
      } else {
        setRulerPoints([{ x: clickX, y: clickY }]);
      }
      return;
    }

    if (isAddingPin) {
      setPendingPinPos({ x: clickX, y: clickY });
    }
  };

  const handleSavePin = () => {
    if (!pendingPinPos || !newPinTitle) return;
    onAddAnnotation({
      x: pendingPinPos.x,
      y: pendingPinPos.y,
      title: newPinTitle,
      note: newPinNote || 'AIA structural node observation.',
      category: 'structural'
    });
    setPendingPinPos(null);
    setNewPinTitle('');
    setNewPinNote('');
    setIsAddingPin(false);
  };

  // Distance calculation for ruler
  const rulerDistance = rulerPoints.length === 2
    ? Math.sqrt(
        Math.pow((rulerPoints[1].x - rulerPoints[0].x) * 0.48, 2) +
        Math.pow((rulerPoints[1].y - rulerPoints[0].y) * 0.32, 2)
      ).toFixed(2)
    : null;

  return (
    <div className="flex-1 flex flex-col h-full bg-[#f3f4f5] dark:bg-[#121212] overflow-hidden relative select-none">
      {/* Top Viewport Toolbar */}
      <div className="h-11 border-b border-[#c4c6cd]/50 dark:border-slate-800 bg-white/90 dark:bg-[#162839]/90 backdrop-blur-md px-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-1.5 bg-[#edeeef] dark:bg-[#2c3e50] p-0.5 rounded-sm border border-[#c4c6cd]/40">
          <button
            onClick={() => setViewportMode('render')}
            className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-sm transition-all ${
              viewportMode === 'render'
                ? 'bg-white dark:bg-[#162839] text-[#162839] dark:text-white font-medium shadow-xs'
                : 'text-[#43474c] dark:text-[#c4c6cd] hover:text-[#191c1d]'
            }`}
          >
            <Eye className="w-3.5 h-3.5 text-[#006397] dark:text-[#5cb8fd]" />
            <span>Render</span>
          </button>

          <button
            onClick={() => setViewportMode('schematic')}
            className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-sm transition-all ${
              viewportMode === 'schematic'
                ? 'bg-white dark:bg-[#162839] text-[#162839] dark:text-white font-medium shadow-xs'
                : 'text-[#43474c] dark:text-[#c4c6cd] hover:text-[#191c1d]'
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-[#006397] dark:text-[#5cb8fd]" />
            <span>Blueprint</span>
          </button>

          <button
            onClick={() => setViewportMode('split')}
            className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-sm transition-all ${
              viewportMode === 'split'
                ? 'bg-white dark:bg-[#162839] text-[#162839] dark:text-white font-medium shadow-xs'
                : 'text-[#43474c] dark:text-[#c4c6cd] hover:text-[#191c1d]'
            }`}
          >
            <Columns className="w-3.5 h-3.5 text-[#dc9a00]" />
            <span>Split Compare</span>
          </button>

          <button
            onClick={() => setViewportMode('solar')}
            className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-sm transition-all ${
              viewportMode === 'solar'
                ? 'bg-white dark:bg-[#162839] text-[#162839] dark:text-white font-medium shadow-xs'
                : 'text-[#43474c] dark:text-[#c4c6cd] hover:text-[#191c1d]'
            }`}
          >
            <Sun className="w-3.5 h-3.5 text-[#ffba38]" />
            <span>Solar Study</span>
          </button>

          <button
            onClick={() => setViewportMode('wireframe')}
            className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-sm transition-all ${
              viewportMode === 'wireframe'
                ? 'bg-white dark:bg-[#162839] text-[#162839] dark:text-white font-medium shadow-xs'
                : 'text-[#43474c] dark:text-[#c4c6cd] hover:text-[#191c1d]'
            }`}
          >
            <Box className="w-3.5 h-3.5 text-[#5cb8fd]" />
            <span>Wireframe</span>
          </button>
        </div>

        {/* Viewport Utilities: Ruler, Annotations, Zoom */}
        <div className="flex items-center gap-2">
          {/* Measurement Ruler Tool */}
          <button
            onClick={() => {
              setRulerActive(!rulerActive);
              if (rulerActive) setRulerPoints([]);
            }}
            className={`flex items-center gap-1 px-2 py-1 text-xs rounded-sm border transition-colors ${
              rulerActive 
                ? 'bg-[#ffdeac] text-[#362300] border-[#dc9a00] font-medium'
                : 'bg-[#edeeef] dark:bg-[#2c3e50] text-[#43474c] dark:text-[#c4c6cd] border-transparent hover:border-[#c4c6cd]'
            }`}
          >
            <Ruler className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">CAD Ruler</span>
          </button>

          {/* Add Annotation Pin */}
          <button
            onClick={() => setIsAddingPin(!isAddingPin)}
            className={`flex items-center gap-1 px-2 py-1 text-xs rounded-sm border transition-colors ${
              isAddingPin
                ? 'bg-[#5cb8fd]/30 text-[#00476e] dark:text-[#5cb8fd] border-[#006397] font-medium'
                : 'bg-[#edeeef] dark:bg-[#2c3e50] text-[#43474c] dark:text-[#c4c6cd] border-transparent hover:border-[#c4c6cd]'
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Add Pin</span>
          </button>

          <div className="h-4 w-px bg-[#c4c6cd]/60 dark:bg-slate-700 mx-1" />

          {/* Zoom controls */}
          <div className="flex items-center gap-1 bg-[#edeeef] dark:bg-[#2c3e50] rounded-sm p-0.5 text-xs text-[#191c1d] dark:text-white">
            <button
              onClick={() => setZoomLevel(Math.max(50, zoomLevel - 15))}
              className="p-1 hover:bg-white dark:hover:bg-[#162839] rounded-sm"
              title="Zoom Out"
            >
              <ZoomOut className="w-3 h-3" />
            </button>
            <span className="font-mono-tech px-1 text-[11px] min-w-[36px] text-center">
              {zoomLevel}%
            </span>
            <button
              onClick={() => setZoomLevel(Math.min(250, zoomLevel + 15))}
              className="p-1 hover:bg-white dark:hover:bg-[#162839] rounded-sm"
              title="Zoom In"
            >
              <ZoomIn className="w-3 h-3" />
            </button>
            <button
              onClick={() => setZoomLevel(100)}
              className="p-1 hover:bg-white dark:hover:bg-[#162839] rounded-sm"
              title="Reset Zoom"
            >
              <Maximize className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Drafting Canvas Viewport */}
      <div 
        ref={canvasRef}
        onMouseMove={handleMouseMove}
        onClick={handleCanvasClick}
        className={`flex-1 relative overflow-auto flex items-center justify-center p-4 lg:p-8 ${
          showGrid ? (canvasRef.current?.classList.contains('dark') ? 'bg-blueprint-dark' : 'bg-blueprint-grid') : ''
        } ${rulerActive || isAddingPin ? 'cursor-crosshair-cad' : 'cursor-default'}`}
      >
        {/* Canvas Frame Container */}
        <div 
          className="relative max-w-5xl w-full transition-transform duration-150 origin-center"
          style={{ transform: `scale(${zoomLevel / 100})` }}
        >
          {/* Main Visual Display based on Viewport Mode */}
          {viewportMode === 'split' ? (
            <ComparisonSlider
              beforeImage={item.imageUrl}
              afterImage={item.schematicUrl || item.imageUrl}
              beforeLabel="Architectural Render"
              afterLabel="CAD Structural Schematic"
              aspectRatio={item.metadata.aspectRatio}
            />
          ) : (
            <div className="relative rounded-lg overflow-hidden border border-[#c4c6cd]/60 dark:border-slate-700 shadow-2xl bg-black aspect-video">
              {/* Primary Image */}
              <img
                src={viewportMode === 'schematic' ? (item.schematicUrl || item.imageUrl) : item.imageUrl}
                alt={item.title}
                className={`w-full h-full object-cover transition-opacity duration-300 ${
                  viewportMode === 'wireframe' ? 'opacity-40 grayscale contrast-150' : ''
                } ${viewportMode === 'solar' ? 'sepia-[0.35] brightness-110 hue-rotate-15' : ''}`}
              />

              {/* Wireframe CAD Overlay Mode */}
              {viewportMode === 'wireframe' && (
                <div className="absolute inset-0 bg-[#001d31]/50 pointer-events-none flex flex-col justify-between p-6">
                  {/* Vector SVG Grid Lines */}
                  <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <pattern id="cadGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#5cb8fd" strokeWidth="0.5" strokeOpacity="0.4" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#cadGrid)" />
                    {/* Isometric structural vectors */}
                    <line x1="10%" y1="90%" x2="50%" y2="20%" stroke="#5cb8fd" strokeWidth="1.5" strokeDasharray="4 4" />
                    <line x1="90%" y1="90%" x2="50%" y2="20%" stroke="#5cb8fd" strokeWidth="1.5" strokeDasharray="4 4" />
                    <line x1="50%" y1="20%" x2="50%" y2="85%" stroke="#dc9a00" strokeWidth="2" />
                    <rect x="25%" y="45%" width="50%" height="30%" fill="none" stroke="#ffba38" strokeWidth="1.5" />
                    <circle cx="50%" cy="20%" r="6" fill="#dc9a00" />
                    <text x="52%" y="22%" fill="#5cb8fd" fontSize="12" fontFamily="JetBrains Mono">STRUCTURAL APEX +18.40m</text>
                  </svg>
                </div>
              )}

              {/* Solar Study Sun Path Overlay Mode */}
              {viewportMode === 'solar' && (
                <div className="absolute inset-0 pointer-events-none">
                  {/* Solar Ray Gradient & Shadow simulation */}
                  <div 
                    className="absolute inset-0 transition-opacity duration-300"
                    style={{
                      background: `radial-gradient(circle at ${sunStudy.azimuth / 3.6}% ${100 - sunStudy.altitude}%, rgba(255, 186, 56, 0.45) 0%, rgba(220, 154, 0, 0.15) 40%, rgba(0, 0, 0, 0.3) 100%)`
                    }}
                  />
                  <div className="absolute top-4 left-4 glass-panel px-3 py-2 rounded border border-[#dc9a00]/50 shadow-md">
                    <div className="flex items-center gap-2 text-xs font-mono-tech text-[#362300]">
                      <Sun className="w-4 h-4 text-[#dc9a00] animate-spin" style={{ animationDuration: '18s' }} />
                      <span className="font-bold">SOLAR SIMULATION: {sunStudy.timeOfDay}</span>
                    </div>
                    <div className="text-[11px] font-mono-tech text-[#604100] mt-1 space-y-0.5">
                      <div>Azimuth: {sunStudy.azimuth}° | Altitude: {sunStudy.altitude}°</div>
                      <div>Estimated Lux: {sunStudy.luxIntensity.toLocaleString()} lx</div>
                      <div>Solar Heat Gain: 0.28 SHGC (Compliant)</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Blueprint Grid Lines Overlay (When G is on) */}
              {showGrid && (
                <div className="absolute inset-0 pointer-events-none border border-[#5cb8fd]/30">
                  <div className="w-full h-full grid grid-cols-6 grid-rows-4 divide-x divide-y divide-[#5cb8fd]/20">
                    {Array.from({ length: 24 }).map((_, i) => (
                      <div key={i} className="relative">
                        <span className="absolute top-1 left-1 text-[9px] font-mono-tech text-[#5cb8fd]/60">
                          {String.fromCharCode(65 + Math.floor(i / 6))}-{(i % 6) + 1}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Interactive CAD Annotation Pins */}
              {item.annotations.map((pin) => (
                <div
                  key={pin.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActivePin(activePin?.id === pin.id ? null : pin);
                  }}
                  className="absolute cursor-pointer z-30 group"
                  style={{ left: `${pin.x}%`, top: `${pin.y}%`, transform: 'translate(-50%, -50%)' }}
                >
                  <div className="relative">
                    <div className="w-6 h-6 rounded-full bg-[#162839] border-2 border-[#5cb8fd] text-white flex items-center justify-center shadow-lg group-hover:scale-125 transition-transform">
                      <MapPin className="w-3.5 h-3.5 text-[#5cb8fd]" />
                    </div>
                    <span className="absolute -bottom-1 -right-1 w-2 h-2 rounded-full bg-[#dc9a00] animate-ping" />
                  </div>

                  {/* Popover Callout */}
                  {activePin?.id === pin.id && (
                    <div 
                      onClick={(e) => e.stopPropagation()}
                      className="absolute left-7 top-0 w-64 bg-white dark:bg-[#162839] text-[#191c1d] dark:text-white p-3 rounded shadow-2xl border border-[#c4c6cd] dark:border-slate-700 z-50 animate-in fade-in zoom-in-95 duration-150"
                    >
                      <div className="flex items-center justify-between pb-1 mb-1 border-b border-[#c4c6cd]/40">
                        <span className="label-caps text-[10px] text-[#006397] dark:text-[#5cb8fd]">
                          {pin.category} NODE
                        </span>
                        <button 
                          onClick={() => setActivePin(null)}
                          className="text-[#74777d] hover:text-black dark:hover:text-white text-xs"
                        >
                          ✕
                        </button>
                      </div>
                      <h4 className="text-xs font-bold">{pin.title}</h4>
                      <p className="text-[11px] text-[#43474c] dark:text-[#c4c6cd] mt-1 leading-relaxed">
                        {pin.note}
                      </p>
                    </div>
                  )}
                </div>
              ))}

              {/* Ruler Vector Layer */}
              {rulerPoints.length > 0 && (
                <svg className="absolute inset-0 w-full h-full pointer-events-none z-30">
                  {rulerPoints.length === 1 && (
                    <circle cx={`${rulerPoints[0].x}%`} cy={`${rulerPoints[0].y}%`} r="5" fill="#dc9a00" />
                  )}
                  {rulerPoints.length === 2 && (
                    <>
                      <line
                        x1={`${rulerPoints[0].x}%`}
                        y1={`${rulerPoints[0].y}%`}
                        x2={`${rulerPoints[1].x}%`}
                        y2={`${rulerPoints[1].y}%`}
                        stroke="#dc9a00"
                        strokeWidth="2"
                        strokeDasharray="4 2"
                      />
                      <circle cx={`${rulerPoints[0].x}%`} cy={`${rulerPoints[0].y}%`} r="5" fill="#dc9a00" />
                      <circle cx={`${rulerPoints[1].x}%`} cy={`${rulerPoints[1].y}%`} r="5" fill="#dc9a00" />
                      <rect
                        x={`${(rulerPoints[0].x + rulerPoints[1].x) / 2}%`}
                        y={`${(rulerPoints[0].y + rulerPoints[1].y) / 2}%`}
                        width="70"
                        height="20"
                        fill="#162839"
                        rx="3"
                        transform="translate(-35, -10)"
                      />
                      <text
                        x={`${(rulerPoints[0].x + rulerPoints[1].x) / 2}%`}
                        y={`${(rulerPoints[0].y + rulerPoints[1].y) / 2}%`}
                        fill="#ffba38"
                        fontSize="11"
                        fontFamily="JetBrains Mono"
                        textAnchor="middle"
                        dominantBaseline="central"
                      >
                        ΔL = {rulerDistance}m
                      </text>
                    </>
                  )}
                </svg>
              )}

              {/* Pending New Pin Placement Dialog */}
              {pendingPinPos && (
                <div 
                  className="absolute z-50 bg-white dark:bg-[#162839] p-3 rounded border border-[#dc9a00] shadow-2xl w-60"
                  style={{ left: `${pendingPinPos.x}%`, top: `${pendingPinPos.y}%`, transform: 'translate(-50%, -100%)' }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="label-caps text-[10px] text-[#dc9a00] mb-1">Place CAD Annotation</div>
                  <input
                    type="text"
                    placeholder="Note Title (e.g. Glazing Junction)"
                    value={newPinTitle}
                    onChange={(e) => setNewPinTitle(e.target.value)}
                    className="w-full text-xs p-1.5 border border-[#c4c6cd] dark:border-slate-700 bg-[#f8f9fa] dark:bg-[#2c3e50] text-[#191c1d] dark:text-white rounded-sm mb-1.5 focus:outline-[#006397]"
                  />
                  <textarea
                    placeholder="Technical observation note..."
                    rows={2}
                    value={newPinNote}
                    onChange={(e) => setNewPinNote(e.target.value)}
                    className="w-full text-[11px] p-1.5 border border-[#c4c6cd] dark:border-slate-700 bg-[#f8f9fa] dark:bg-[#2c3e50] text-[#191c1d] dark:text-white rounded-sm mb-2 focus:outline-[#006397]"
                  />
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      onClick={() => setPendingPinPos(null)}
                      className="px-2 py-1 text-xs text-[#74777d] hover:text-black"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSavePin}
                      className="px-2.5 py-1 text-xs bg-[#162839] dark:bg-[#5cb8fd] text-white dark:text-[#162839] rounded font-medium shadow-xs"
                    >
                      Place Pin
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Live CAD Coordinates HUD in Bottom Right */}
        {showCrosshairs && (
          <div className="absolute bottom-4 right-4 glass-panel dark:glass-panel-dark px-3 py-1.5 rounded border border-[#c4c6cd]/50 dark:border-slate-700 text-[11px] font-mono-tech text-[#43474c] dark:text-[#c4c6cd] shadow-md pointer-events-none z-30">
            <div className="flex items-center gap-3">
              <span className="text-[#006397] dark:text-[#5cb8fd]">COORD:</span>
              <span>X: <strong className="text-[#162839] dark:text-white">{mouseCoords.worldX}</strong></span>
              <span>Y: <strong className="text-[#162839] dark:text-white">{mouseCoords.worldY}</strong></span>
              <span>GRID: <strong className="text-[#dc9a00]">{item.metadata.gridSpan}</strong></span>
              <span>RES: <strong className="text-[#162839] dark:text-white">{item.metadata.aspectRatio}</strong></span>
            </div>
          </div>
        )}
      </div>

      {/* Floating Glassmorphic Prompt & Parameter Bar */}
      <div className="p-3 lg:p-4 bg-white/95 dark:bg-[#162839]/95 border-t border-[#c4c6cd]/50 dark:border-slate-800 backdrop-blur-md z-30 shadow-lg">
        <div className="max-w-5xl mx-auto space-y-2">
          {/* Architectural Lock Chips Bar */}
          <div className="flex items-center justify-between flex-wrap gap-2 text-xs">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="label-caps text-[#74777d] dark:text-[#c4c6cd] mr-1">
                AIA Locks:
              </span>

              {/* Lighting Lock */}
              <button
                onClick={() => onToggleLock('lighting')}
                className={`flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono-tech border transition-all ${
                  locks.lighting.locked
                    ? 'bg-[#ffdeac]/60 dark:bg-[#362300] text-[#604100] dark:text-[#ffba38] border-[#dc9a00]'
                    : 'bg-[#edeeef] dark:bg-[#2c3e50] text-[#74777d] border-transparent hover:border-[#c4c6cd]'
                }`}
              >
                {locks.lighting.locked ? <Lock className="w-3 h-3 text-[#dc9a00]" /> : <Unlock className="w-3 h-3" />}
                <span>Lighting:</span>
                <span className="truncate max-w-[120px]">{locks.lighting.value}</span>
              </button>

              {/* Material Lock */}
              <button
                onClick={() => onToggleLock('materials')}
                className={`flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono-tech border transition-all ${
                  locks.materials.locked
                    ? 'bg-[#ffdeac]/60 dark:bg-[#362300] text-[#604100] dark:text-[#ffba38] border-[#dc9a00]'
                    : 'bg-[#edeeef] dark:bg-[#2c3e50] text-[#74777d] border-transparent hover:border-[#c4c6cd]'
                }`}
              >
                {locks.materials.locked ? <Lock className="w-3 h-3 text-[#dc9a00]" /> : <Unlock className="w-3 h-3" />}
                <span>Materials:</span>
                <span className="truncate max-w-[140px]">{locks.materials.value}</span>
              </button>

              {/* Structure Lock */}
              <button
                onClick={() => onToggleLock('structure')}
                className={`flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono-tech border transition-all ${
                  locks.structure.locked
                    ? 'bg-[#ffdeac]/60 dark:bg-[#362300] text-[#604100] dark:text-[#ffba38] border-[#dc9a00]'
                    : 'bg-[#edeeef] dark:bg-[#2c3e50] text-[#74777d] border-transparent hover:border-[#c4c6cd]'
                }`}
              >
                {locks.structure.locked ? <Lock className="w-3 h-3 text-[#dc9a00]" /> : <Unlock className="w-3 h-3" />}
                <span>Structure:</span>
                <span className="truncate max-w-[120px]">{locks.structure.value}</span>
              </button>
            </div>

            {/* Prompt Enhancer Button */}
            <button
              onClick={onEnhancePrompt}
              disabled={isEnhancing || !prompt.trim()}
              className="flex items-center gap-1 text-[11px] px-2.5 py-1 rounded bg-[#f3f4f5] dark:bg-[#2c3e50] hover:bg-[#e7e8e9] text-[#006397] dark:text-[#5cb8fd] border border-[#5cb8fd]/40 transition-colors disabled:opacity-50"
            >
              <Sparkles className={`w-3.5 h-3.5 ${isEnhancing ? 'animate-spin' : ''}`} />
              <span>{isEnhancing ? 'Translating to AIA Standard...' : 'Enhance with AIA Terminology'}</span>
            </button>
          </div>

          {/* Primary Prompt Input Row */}
          <div className="flex items-center gap-2">
            <div className="flex-1 relative">
              <textarea
                rows={2}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe architectural volume, structural framing, fenestration, solar orientation, and materials..."
                className="w-full data-mono text-xs p-2.5 pr-10 rounded border border-[#c4c6cd] dark:border-slate-700 bg-[#f8f9fa] dark:bg-[#2c3e50]/80 text-[#191c1d] dark:text-white placeholder-[#74777d] focus:outline-none focus:border-[#006397] dark:focus:border-[#5cb8fd] resize-none"
              />
              <div className="absolute right-2.5 bottom-2.5 text-[10px] font-mono-tech text-[#74777d]">
                {prompt.length} chars
              </div>
            </div>

            {/* Primary Generate Action */}
            <button
              onClick={onGenerate}
              disabled={isGenerating || !prompt.trim()}
              className="h-[60px] px-6 bg-[#162839] hover:bg-[#2c3e50] dark:bg-[#5cb8fd] dark:hover:bg-[#92ccff] text-white dark:text-[#162839] font-medium text-xs rounded shadow-md transition-all flex flex-col items-center justify-center gap-1 disabled:opacity-50 group min-w-[130px]"
            >
              {isGenerating ? (
                <>
                  <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  <span className="font-mono-tech text-[10px]">{generationProgress}% CAD Step</span>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-1.5">
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span className="font-bold uppercase tracking-wider">Synthesize</span>
                  </div>
                  <span className="font-mono-tech text-[9px] opacity-80">Gemini 3.7 Draft</span>
                </>
              )}
            </button>
          </div>

          {/* Vocabulary Quick Tags */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-[11px] font-mono-tech text-[#74777d] dark:text-[#c4c6cd] scrollbar-none">
            <span className="text-[10px] uppercase text-[#43474c] dark:text-[#74777d] shrink-0">Quick Spec:</span>
            {ARCHITECTURAL_VOCABULARY_SUGGESTIONS.slice(0, 4).map((vocab, idx) => (
              <button
                key={idx}
                onClick={() => setPrompt(prompt ? `${prompt}, ${vocab}` : vocab)}
                className="shrink-0 px-2 py-0.5 rounded bg-[#f3f4f5] dark:bg-[#2c3e50] hover:bg-[#e7e8e9] text-[#006397] dark:text-[#5cb8fd] border border-[#c4c6cd]/30 dark:border-slate-700 truncate max-w-[220px]"
              >
                + {vocab}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
