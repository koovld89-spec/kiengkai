import React, { useState } from 'react';
import { 
  Filter, 
  Grid, 
  Lock, 
  Search, 
  Sparkles, 
  ArrowUpRight, 
  SlidersHorizontal,
  Compass,
  Building2,
  Calendar,
  Layers,
  Leaf
} from 'lucide-react';
import { RenderItem, StylePreset, BuildingType } from '../types';

interface GalleryViewProps {
  items: RenderItem[];
  onSelectItem: (item: RenderItem) => void;
  onOpenStudio: (item: RenderItem) => void;
}

export const GalleryView: React.FC<GalleryViewProps> = ({
  items,
  onSelectItem,
  onOpenStudio
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStyle, setSelectedStyle] = useState<string>('all');
  const [selectedTypology, setSelectedTypology] = useState<string>('all');

  const filteredItems = items.filter((item) => {
    const matchesSearch = 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.prompt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesStyle = selectedStyle === 'all' || item.stylePreset === selectedStyle;
    const matchesTypology = selectedTypology === 'all' || item.buildingType === selectedTypology;

    return matchesSearch && matchesStyle && matchesTypology;
  });

  return (
    <div className="flex-1 flex flex-col h-full bg-[#f8f9fa] dark:bg-[#121212] overflow-y-auto select-none p-4 lg:p-8 transition-colors">
      {/* Gallery Header & Filter Bar */}
      <div className="max-w-7xl mx-auto w-full mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#c4c6cd]/50 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="label-caps text-[11px] text-[#006397] dark:text-[#5cb8fd]">
                12-Column Project Archive
              </span>
              <span className="data-mono text-[11px] text-[#74777d]">({filteredItems.length} Renders)</span>
            </div>
            <h1 className="text-2xl font-bold text-[#162839] dark:text-white tracking-tight">
              Architectural Synthesis Index
            </h1>
          </div>

          {/* Search & Filter Controls */}
          <div className="flex items-center gap-2 flex-wrap">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#74777d]" />
              <input
                type="text"
                placeholder="Search specs, materials, typology..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 text-xs font-mono-tech rounded border border-[#c4c6cd] dark:border-slate-700 bg-white dark:bg-[#162839] text-[#191c1d] dark:text-white placeholder-[#74777d] focus:outline-[#006397] w-64"
              />
            </div>

            {/* Style Filter */}
            <select
              value={selectedStyle}
              onChange={(e) => setSelectedStyle(e.target.value)}
              className="py-1.5 px-3 text-xs font-mono-tech rounded border border-[#c4c6cd] dark:border-slate-700 bg-white dark:bg-[#162839] text-[#191c1d] dark:text-white focus:outline-[#006397]"
            >
              <option value="all">All Material Archetypes</option>
              <option value="Scandinavian Timber">Glulam Timber</option>
              <option value="Parametric Fluid">Parametric Fluid</option>
              <option value="Brutalist Concrete">Brutalist Concrete</option>
              <option value="Biophilic Glass">Biophilic & ETFE</option>
              <option value="Corten & Earth">Cor-Ten & Earth</option>
              <option value="Bauhaus Minimal">Bauhaus Minimal</option>
            </select>

            {/* Typology Filter */}
            <select
              value={selectedTypology}
              onChange={(e) => setSelectedTypology(e.target.value)}
              className="py-1.5 px-3 text-xs font-mono-tech rounded border border-[#c4c6cd] dark:border-slate-700 bg-white dark:bg-[#162839] text-[#191c1d] dark:text-white focus:outline-[#006397]"
            >
              <option value="all">All Typologies</option>
              <option value="Cultural Pavilion">Cultural Pavilion</option>
              <option value="Residential Villa">Residential Villa</option>
              <option value="High-Rise Tower">High-Rise Tower</option>
              <option value="Civic Museum">Civic Museum</option>
              <option value="Adaptive Loft">Adaptive Loft</option>
            </select>
          </div>
        </div>
      </div>

      {/* 12-Column Responsive Grid with Minimalist 4px Padding */}
      <div className="max-w-7xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-12 gap-1 p-1 bg-[#edeeef] dark:bg-[#1e2226] rounded-lg border border-[#c4c6cd]/50 dark:border-slate-800">
          {filteredItems.map((item, index) => {
            const lockedCount = (Object.values(item.locks) as Array<{ locked: boolean; value: string }>).filter(l => l.locked).length;
            // Bento span configuration: First card 8 cols, others 4 or 6 cols
            const colSpan = (index % 5 === 0) ? 'xl:col-span-8' : (index % 5 === 1) ? 'xl:col-span-4' : 'xl:col-span-4';

            return (
              <div
                key={item.id}
                onClick={() => onOpenStudio(item)}
                className={`relative group overflow-hidden rounded cursor-pointer bg-black ${colSpan} h-80 sm:h-96 transition-all duration-200 border border-transparent hover:border-[#5cb8fd]`}
              >
                {/* Architectural Render Image */}
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Permanent Header Badges */}
                <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between z-20 pointer-events-none">
                  <div className="flex items-center gap-1.5">
                    <span className="label-caps px-2 py-0.5 rounded bg-black/70 backdrop-blur-md text-white border border-white/20 text-[10px]">
                      {item.buildingType}
                    </span>
                    {lockedCount > 0 && (
                      <span className="label-caps px-1.5 py-0.5 rounded bg-[#dc9a00]/90 backdrop-blur-md text-black font-bold flex items-center gap-1 text-[9px]">
                        <Lock className="w-2.5 h-2.5" />
                        {lockedCount} LOCK
                      </span>
                    )}
                  </div>

                  <span className="data-mono text-[10px] px-2 py-0.5 rounded bg-black/60 backdrop-blur-md text-slate-300">
                    {item.metadata.aspectRatio}
                  </span>
                </div>

                {/* Bottom Title Bar (Always visible) */}
                <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-black/90 via-black/50 to-transparent z-10">
                  <h3 className="text-sm font-bold text-white tracking-tight drop-shadow-sm truncate">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-2 text-[11px] font-mono-tech text-slate-300 mt-0.5">
                    <span>{item.stylePreset}</span>
                    <span>•</span>
                    <span className="text-[#5cb8fd]">Grid {item.metadata.gridSpan}</span>
                  </div>
                </div>

                {/* Technical Metadata Card (Revealed on Hover with data-mono) */}
                <div className="absolute inset-0 bg-[#162839]/92 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-4 flex flex-col justify-between z-30 text-white select-none">
                  <div>
                    <div className="flex items-center justify-between border-b border-white/20 pb-2 mb-2">
                      <span className="label-caps text-[10px] text-[#5cb8fd]">
                        AIA TECHNICAL BLUEPRINT SPEC
                      </span>
                      <span className="data-mono text-[10px] text-slate-300">
                        SEED: #{item.metadata.seed}
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-white mb-1.5">{item.title}</h4>
                    <p className="text-[11px] text-slate-300 font-mono-tech line-clamp-3 leading-relaxed mb-3">
                      {item.prompt}
                    </p>

                    {/* Technical Parameter Grid */}
                    <div className="grid grid-cols-2 gap-2 text-[11px] font-mono-tech">
                      <div className="p-1.5 rounded bg-black/40 border border-white/10">
                        <span className="text-[9px] text-[#74777d] block uppercase">Resolution</span>
                        <span className="text-slate-200">{item.metadata.resolution.split(' ')[0]}</span>
                      </div>
                      <div className="p-1.5 rounded bg-black/40 border border-white/10">
                        <span className="text-[9px] text-[#74777d] block uppercase">Structural Bay</span>
                        <span className="text-[#ffba38]">{item.metadata.gridSpan}</span>
                      </div>
                      <div className="p-1.5 rounded bg-black/40 border border-white/10">
                        <span className="text-[9px] text-[#74777d] block uppercase">Embodied Carbon</span>
                        <span className="text-emerald-400">{item.specs.embodiedCarbon}</span>
                      </div>
                      <div className="p-1.5 rounded bg-black/40 border border-white/10">
                        <span className="text-[9px] text-[#74777d] block uppercase">Structural Score</span>
                        <span className="text-emerald-400">{item.specs.structuralIntegrity}% OK</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="flex items-center justify-between pt-2 border-t border-white/20">
                    <div className="flex items-center gap-1.5">
                      {item.tags.slice(0, 2).map((t, idx) => (
                        <span key={idx} className="label-caps text-[9px] px-1.5 py-0.5 rounded bg-white/10 text-slate-300">
                          #{t}
                        </span>
                      ))}
                    </div>

                    <button className="flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded bg-[#5cb8fd] text-[#162839] hover:bg-white transition-colors shadow-sm">
                      <span>Open in Studio</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
