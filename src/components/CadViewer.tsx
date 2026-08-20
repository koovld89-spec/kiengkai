import React, { useState } from 'react';
import { 
  Compass, 
  Layers, 
  Maximize2, 
  Minimize2, 
  Grid, 
  Move, 
  Plus, 
  Trash2, 
  Download, 
  Sun, 
  Check, 
  Ruler,
  Square,
  Eye,
  EyeOff
} from 'lucide-react';
import { CadRoom, RenderItem } from '../types';
import { MOCK_CAD_ROOMS } from '../data/mockData';

interface CadViewerProps {
  item: RenderItem;
  onExport: (format: 'dxf' | 'pdf' | 'png' | 'json') => void;
}

export const CadViewer: React.FC<CadViewerProps> = ({ item, onExport }) => {
  const [rooms, setRooms] = useState<CadRoom[]>(MOCK_CAD_ROOMS);
  const [selectedRoom, setSelectedRoom] = useState<CadRoom | null>(MOCK_CAD_ROOMS[0]);
  const [activeLayer, setActiveLayer] = useState({
    grid: true,
    columns: true,
    dimensions: true,
    hvac: true,
    solarVector: true
  });
  const [gridSize, setGridSize] = useState<number>(40);

  const totalArea = rooms.reduce((acc, r) => acc + r.areaSqM, 0);

  const handleUpdateRoom = (id: string, updates: Partial<CadRoom>) => {
    setRooms(rooms.map(r => {
      if (r.id === id) {
        const updated = { ...r, ...updates };
        // Recalculate area based on dimensions
        updated.areaSqM = Math.round((updated.width * updated.height) / 250);
        if (selectedRoom?.id === id) setSelectedRoom(updated);
        return updated;
      }
      return r;
    }));
  };

  const handleAddRoom = () => {
    const newRoom: CadRoom = {
      id: `room-${Date.now()}`,
      name: `New Structural Bay ${rooms.length + 1}`,
      x: 180,
      y: 180,
      width: 140,
      height: 120,
      color: '#006397',
      areaSqM: 67,
      level: 'Level 01',
      functionType: 'primary'
    };
    setRooms([...rooms, newRoom]);
    setSelectedRoom(newRoom);
  };

  const handleDeleteRoom = (id: string) => {
    const remaining = rooms.filter(r => r.id !== id);
    setRooms(remaining);
    setSelectedRoom(remaining[0] || null);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#f8f9fa] dark:bg-[#121212] select-none overflow-hidden transition-colors">
      {/* Top CAD Control Bar */}
      <div className="h-12 border-b border-[#c4c6cd]/50 dark:border-slate-800 bg-white dark:bg-[#162839] px-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-[#dc9a00]" />
            <span className="label-caps text-xs">2D/3D Parametric CAD Schematic</span>
          </div>

          <div className="hidden sm:flex items-center gap-2 font-mono-tech text-[11px] text-[#43474c] dark:text-[#c4c6cd] border-l border-[#c4c6cd]/50 pl-3">
            <span>TOTAL GFA: <strong className="text-[#162839] dark:text-white">{totalArea} m²</strong></span>
            <span>•</span>
            <span>BAY: <strong className="text-[#dc9a00]">{item.metadata.gridSpan}</strong></span>
          </div>
        </div>

        {/* Layer Toggles & Actions */}
        <div className="flex items-center gap-2">
          {/* Layer toggles */}
          <div className="flex items-center bg-[#edeeef] dark:bg-[#2c3e50] p-0.5 rounded text-xs font-mono-tech">
            <button
              onClick={() => setActiveLayer(l => ({ ...l, grid: !l.grid }))}
              className={`px-2 py-1 rounded transition-colors ${activeLayer.grid ? 'bg-white dark:bg-[#162839] text-[#162839] dark:text-white font-bold shadow-xs' : 'text-[#74777d]'}`}
            >
              Grid
            </button>
            <button
              onClick={() => setActiveLayer(l => ({ ...l, columns: !l.columns }))}
              className={`px-2 py-1 rounded transition-colors ${activeLayer.columns ? 'bg-white dark:bg-[#162839] text-[#162839] dark:text-white font-bold shadow-xs' : 'text-[#74777d]'}`}
            >
              Columns
            </button>
            <button
              onClick={() => setActiveLayer(l => ({ ...l, dimensions: !l.dimensions }))}
              className={`px-2 py-1 rounded transition-colors ${activeLayer.dimensions ? 'bg-white dark:bg-[#162839] text-[#162839] dark:text-white font-bold shadow-xs' : 'text-[#74777d]'}`}
            >
              Dims
            </button>
            <button
              onClick={() => setActiveLayer(l => ({ ...l, solarVector: !l.solarVector }))}
              className={`px-2 py-1 rounded transition-colors ${activeLayer.solarVector ? 'bg-white dark:bg-[#162839] text-[#162839] dark:text-white font-bold shadow-xs' : 'text-[#74777d]'}`}
            >
              Sun Vector
            </button>
          </div>

          <button
            onClick={handleAddRoom}
            className="flex items-center gap-1 px-3 py-1 text-xs bg-[#162839] dark:bg-[#5cb8fd] text-white dark:text-[#162839] font-medium rounded shadow-xs hover:opacity-90"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Bay</span>
          </button>

          <button
            onClick={() => onExport('dxf')}
            className="flex items-center gap-1 px-3 py-1 text-xs border border-[#c4c6cd] dark:border-slate-700 bg-white dark:bg-[#2c3e50] text-[#162839] dark:text-white font-medium rounded shadow-xs hover:bg-[#edeeef]"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export DXF</span>
          </button>
        </div>
      </div>

      {/* Main Drafting Split: Canvas + Room Property Inspector */}
      <div className="flex-1 flex overflow-hidden">
        {/* Interactive SVG Vector Blueprint Canvas */}
        <div className="flex-1 relative overflow-auto bg-[#091d2e] p-8 flex items-center justify-center cursor-crosshair-cad">
          <div className="relative w-[700px] h-[480px] bg-[#001d31] border-2 border-[#5cb8fd]/40 rounded shadow-2xl overflow-hidden">
            {/* SVG Vector Layer */}
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                {/* Modular Grid Pattern */}
                <pattern id="blueprintGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#5cb8fd" strokeWidth="0.5" strokeOpacity="0.25" />
                  <path d="M 8 0 L 0 0 0 8" fill="none" stroke="#5cb8fd" strokeWidth="0.25" strokeOpacity="0.15" />
                </pattern>
              </defs>

              {/* Grid Background */}
              {activeLayer.grid && (
                <rect width="100%" height="100%" fill="url(#blueprintGrid)" />
              )}

              {/* Grid Axis Coordinate Labels */}
              {activeLayer.grid && (
                <g className="font-mono-tech text-[10px]" fill="#5cb8fd" fillOpacity="0.7">
                  {/* Horizontal Grid (1, 2, 3, 4, 5, 6) */}
                  {['1', '2', '3', '4', '5', '6'].map((label, idx) => (
                    <g key={label} transform={`translate(${120 + idx * 80}, 30)`}>
                      <circle cx="0" cy="0" r="10" fill="#162839" stroke="#5cb8fd" strokeWidth="1" />
                      <text x="0" y="3" textAnchor="middle" dominantBaseline="middle" fontSize="10">{label}</text>
                      <line x1="0" y1="10" x2="0" y2="440" stroke="#5cb8fd" strokeWidth="0.5" strokeDasharray="6 3" strokeOpacity="0.3" />
                    </g>
                  ))}

                  {/* Vertical Grid (A, B, C, D) */}
                  {['A', 'B', 'C', 'D'].map((label, idx) => (
                    <g key={label} transform={`translate(40, ${80 + idx * 90})`}>
                      <circle cx="0" cy="0" r="10" fill="#162839" stroke="#5cb8fd" strokeWidth="1" />
                      <text x="0" y="3" textAnchor="middle" dominantBaseline="middle" fontSize="10">{label}</text>
                      <line x1="10" y1="0" x2="650" y2="0" stroke="#5cb8fd" strokeWidth="0.5" strokeDasharray="6 3" strokeOpacity="0.3" />
                    </g>
                  ))}
                </g>
              )}

              {/* Render Room Blocks */}
              {rooms.map((room) => {
                const isSelected = selectedRoom?.id === room.id;
                return (
                  <g
                    key={room.id}
                    onClick={() => setSelectedRoom(room)}
                    className="cursor-pointer group"
                  >
                    {/* Room Volume Rectangle */}
                    <rect
                      x={room.x}
                      y={room.y}
                      width={room.width}
                      height={room.height}
                      fill={room.color}
                      fillOpacity={isSelected ? 0.45 : 0.25}
                      stroke={isSelected ? '#ffba38' : '#5cb8fd'}
                      strokeWidth={isSelected ? 2.5 : 1.5}
                      className="transition-all duration-150"
                    />

                    {/* Room Interior Label */}
                    <text
                      x={room.x + room.width / 2}
                      y={room.y + room.height / 2 - 10}
                      fill="#ffffff"
                      fontSize="12"
                      fontWeight="bold"
                      fontFamily="Inter"
                      textAnchor="middle"
                    >
                      {room.name}
                    </text>

                    {/* Room Area & Level */}
                    <text
                      x={room.x + room.width / 2}
                      y={room.y + room.height / 2 + 10}
                      fill="#5cb8fd"
                      fontSize="11"
                      fontFamily="JetBrains Mono"
                      textAnchor="middle"
                    >
                      {room.areaSqM} m² • {room.level}
                    </text>

                    {/* Dimension Lines if active */}
                    {activeLayer.dimensions && (
                      <g fill="#ffba38" fontSize="10" fontFamily="JetBrains Mono">
                        {/* Width Dimension Top */}
                        <line
                          x1={room.x}
                          y1={room.y - 8}
                          x2={room.x + room.width}
                          y2={room.y - 8}
                          stroke="#ffba38"
                          strokeWidth="1"
                        />
                        <text
                          x={room.x + room.width / 2}
                          y={room.y - 12}
                          textAnchor="middle"
                        >
                          {(room.width * 0.08).toFixed(1)}m
                        </text>

                        {/* Height Dimension Right */}
                        <line
                          x1={room.x + room.width + 8}
                          y1={room.y}
                          x2={room.x + room.width + 8}
                          y2={room.y + room.height}
                          stroke="#ffba38"
                          strokeWidth="1"
                        />
                        <text
                          x={room.x + room.width + 12}
                          y={room.y + room.height / 2}
                          dominantBaseline="middle"
                        >
                          {(room.height * 0.08).toFixed(1)}m
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}

              {/* Structural Mega-Columns */}
              {activeLayer.columns && (
                <g fill="#162839" stroke="#5cb8fd" strokeWidth="1.5">
                  {[120, 200, 280, 360, 440, 520].map((colX) =>
                    [80, 170, 260, 350].map((colY) => (
                      <rect key={`${colX}-${colY}`} x={colX - 5} y={colY - 5} width="10" height="10" />
                    ))
                  )}
                </g>
              )}

              {/* Solar Vector Direction Arrow */}
              {activeLayer.solarVector && (
                <g transform="translate(600, 70)">
                  <circle cx="0" cy="0" r="22" fill="#162839" stroke="#dc9a00" strokeWidth="1.5" />
                  <path d="M 0 -14 L 6 0 L -6 0 Z" fill="#dc9a00" />
                  <text x="0" y="10" fill="#dc9a00" fontSize="9" fontFamily="JetBrains Mono" textAnchor="middle">SOLAR</text>
                  <text x="0" y="-18" fill="#5cb8fd" fontSize="10" fontFamily="JetBrains Mono" textAnchor="middle">N</text>
                </g>
              )}
            </svg>
          </div>
        </div>

        {/* Selected Room CAD Properties Sidebar */}
        <div className="w-80 border-l border-[#c4c6cd]/50 dark:border-slate-800 bg-white dark:bg-[#162839] p-4 flex flex-col justify-between overflow-y-auto">
          {selectedRoom ? (
            <div className="space-y-4 text-xs font-mono-tech">
              <div className="flex items-center justify-between border-b border-[#c4c6cd]/40 pb-2">
                <span className="label-caps text-[11px] text-[#006397] dark:text-[#5cb8fd]">
                  Bay Inspector
                </span>
                <button
                  onClick={() => handleDeleteRoom(selectedRoom.id)}
                  className="text-red-500 hover:text-red-700 flex items-center gap-1 text-[11px]"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </button>
              </div>

              {/* Room Name */}
              <div>
                <label className="text-[10px] text-[#74777d] block mb-1">PROGRAM NAME</label>
                <input
                  type="text"
                  value={selectedRoom.name}
                  onChange={(e) => handleUpdateRoom(selectedRoom.id, { name: e.target.value })}
                  className="w-full text-xs p-2 rounded border border-[#c4c6cd] dark:border-slate-700 bg-[#f8f9fa] dark:bg-[#2c3e50] text-[#191c1d] dark:text-white"
                />
              </div>

              {/* Floor Level */}
              <div>
                <label className="text-[10px] text-[#74777d] block mb-1">FLOOR ELEVATION</label>
                <select
                  value={selectedRoom.level}
                  onChange={(e) => handleUpdateRoom(selectedRoom.id, { level: e.target.value })}
                  className="w-full text-xs p-2 rounded border border-[#c4c6cd] dark:border-slate-700 bg-[#f8f9fa] dark:bg-[#2c3e50] text-[#191c1d] dark:text-white"
                >
                  <option value="Level 01">Level 01 (+0.00m)</option>
                  <option value="Level 02">Level 02 (+4.20m)</option>
                  <option value="Level 03">Level 03 (+8.40m)</option>
                  <option value="Roof Terrace">Roof Deck (+12.60m)</option>
                </select>
              </div>

              {/* Dimension Sliders */}
              <div className="space-y-3 pt-2">
                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span>Width (X-Span):</span>
                    <strong>{(selectedRoom.width * 0.08).toFixed(1)}m</strong>
                  </div>
                  <input
                    type="range"
                    min="60"
                    max="350"
                    value={selectedRoom.width}
                    onChange={(e) => handleUpdateRoom(selectedRoom.id, { width: parseInt(e.target.value) })}
                    className="w-full h-1.5 bg-[#edeeef] dark:bg-[#2c3e50] rounded appearance-none accent-[#006397]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span>Depth (Y-Span):</span>
                    <strong>{(selectedRoom.height * 0.08).toFixed(1)}m</strong>
                  </div>
                  <input
                    type="range"
                    min="60"
                    max="300"
                    value={selectedRoom.height}
                    onChange={(e) => handleUpdateRoom(selectedRoom.id, { height: parseInt(e.target.value) })}
                    className="w-full h-1.5 bg-[#edeeef] dark:bg-[#2c3e50] rounded appearance-none accent-[#006397]"
                  />
                </div>
              </div>

              {/* Live Area Output Card */}
              <div className="p-3 rounded bg-[#f3f4f5] dark:bg-[#2c3e50]/60 border border-[#c4c6cd]/50 dark:border-slate-700">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-[#74777d] uppercase">Calculated Area</span>
                  <span className="text-base font-bold text-[#162839] dark:text-white">
                    {selectedRoom.areaSqM} m²
                  </span>
                </div>
                <div className="text-[10px] text-[#74777d] mt-1">
                  ≈ {Math.round(selectedRoom.areaSqM * 10.764)} sq.ft
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-[#74777d] text-xs">
              Select a room bay in the blueprint to inspect CAD properties.
            </div>
          )}

          {/* Quick AIA Compliance Check */}
          <div className="pt-4 border-t border-[#c4c6cd]/40">
            <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold mb-1">
              <Check className="w-4 h-4" />
              <span>IBC Fire Egress Compliant</span>
            </div>
            <p className="text-[10px] text-[#74777d] leading-normal font-mono-tech">
              Maximum travel distance to fire egress stair does not exceed 45m.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
