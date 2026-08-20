/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { StudioCanvas } from './components/StudioCanvas';
import { SidebarLeft } from './components/SidebarLeft';
import { SidebarRight } from './components/SidebarRight';
import { GalleryView } from './components/GalleryView';
import { CadViewer } from './components/CadViewer';
import { StructuralInspectorModal } from './components/StructuralInspectorModal';
import { 
  RenderItem, 
  ArchitecturalLocks, 
  StylePreset, 
  BuildingType, 
  ViewType, 
  SunStudyConfig,
  AnnotationPin 
} from './types';
import { INITIAL_ARCHITECTURAL_ITEMS } from './data/mockData';

export default function App() {
  const [items, setItems] = useState<RenderItem[]>(INITIAL_ARCHITECTURAL_ITEMS);
  const [activeItem, setActiveItem] = useState<RenderItem>(INITIAL_ARCHITECTURAL_ITEMS[0]);
  const [activeView, setActiveView] = useState<'studio' | 'gallery' | 'cad' | 'report'>('studio');
  
  // Architectural Locks State
  const [locks, setLocks] = useState<ArchitecturalLocks>(INITIAL_ARCHITECTURAL_ITEMS[0].locks);
  
  // Prompt & Studio parameters
  const [prompt, setPrompt] = useState<string>(INITIAL_ARCHITECTURAL_ITEMS[0].prompt);
  const [stylePreset, setStylePreset] = useState<StylePreset>(INITIAL_ARCHITECTURAL_ITEMS[0].stylePreset);
  const [buildingType, setBuildingType] = useState<BuildingType>(INITIAL_ARCHITECTURAL_ITEMS[0].buildingType);
  const [viewType, setViewType] = useState<ViewType>(INITIAL_ARCHITECTURAL_ITEMS[0].viewType);
  
  // CAD Metrics
  const [gridSpan, setGridSpan] = useState<string>(INITIAL_ARCHITECTURAL_ITEMS[0].metadata.gridSpan);
  const [cantileverSpan, setCantileverSpan] = useState<string>(INITIAL_ARCHITECTURAL_ITEMS[0].metadata.cantileverSpan);
  const [ceilingHeight, setCeilingHeight] = useState<string>(INITIAL_ARCHITECTURAL_ITEMS[0].metadata.ceilingHeight);
  const [aspectRatio, setAspectRatio] = useState<string>(INITIAL_ARCHITECTURAL_ITEMS[0].metadata.aspectRatio);
  const [resolution, setResolution] = useState<string>(INITIAL_ARCHITECTURAL_ITEMS[0].metadata.resolution);
  const [seed, setSeed] = useState<number>(INITIAL_ARCHITECTURAL_ITEMS[0].metadata.seed);
  const [samplingSteps, setSamplingSteps] = useState<number>(INITIAL_ARCHITECTURAL_ITEMS[0].metadata.samplingSteps);
  const [cfgScale, setCfgScale] = useState<number>(INITIAL_ARCHITECTURAL_ITEMS[0].metadata.cfgScale);

  // Environmental Sun Study
  const [sunStudy, setSunStudy] = useState<SunStudyConfig>({
    azimuth: 142,
    altitude: 38,
    timeOfDay: '15:30 Equinox',
    season: 'Equinox',
    luxIntensity: 18400
  });

  // UI state
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [showGrid, setShowGrid] = useState<boolean>(true);
  const [showCrosshairs, setShowCrosshairs] = useState<boolean>(true);
  const [isReportOpen, setIsReportOpen] = useState<boolean>(false);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generationProgress, setGenerationProgress] = useState<number>(0);
  const [isEnhancing, setIsEnhancing] = useState<boolean>(false);

  // Sync dark mode class on document
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Sync active item when selected
  const handleSelectItem = (item: RenderItem) => {
    setActiveItem(item);
    setPrompt(item.prompt);
    setStylePreset(item.stylePreset);
    setBuildingType(item.buildingType);
    setViewType(item.viewType);
    setLocks(item.locks);
    setGridSpan(item.metadata.gridSpan);
    setCantileverSpan(item.metadata.cantileverSpan);
    setCeilingHeight(item.metadata.ceilingHeight);
    setAspectRatio(item.metadata.aspectRatio);
    setResolution(item.metadata.resolution);
    setSeed(item.metadata.seed);
    setSamplingSteps(item.metadata.samplingSteps);
    setCfgScale(item.metadata.cfgScale);
  };

  // Toggle lock handler
  const handleToggleLock = (key: keyof ArchitecturalLocks) => {
    setLocks(prev => ({
      ...prev,
      [key]: {
        ...prev[key],
        locked: !prev[key].locked
      }
    }));
  };

  const handleUpdateLockValue = (key: keyof ArchitecturalLocks, value: string) => {
    setLocks(prev => ({
      ...prev,
      [key]: {
        ...prev[key],
        value
      }
    }));
  };

  // Enhance prompt with AIA standard terminology
  const handleEnhancePrompt = async () => {
    if (!prompt.trim()) return;
    setIsEnhancing(true);
    try {
      const res = await fetch('/api/enhance-prompt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt,
          stylePreset,
          buildingType,
          locks
        })
      });
      const data = await res.json();
      if (data.enhancedPrompt) {
        setPrompt(data.enhancedPrompt);
      }
    } catch (err) {
      console.error('Enhance error:', err);
    } finally {
      setIsEnhancing(false);
    }
  };

  // Synthesize new architectural render & structural model
  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setGenerationProgress(10);

    const progressInterval = setInterval(() => {
      setGenerationProgress(p => (p < 85 ? p + 15 : p));
    }, 250);

    try {
      const res = await fetch('/api/generate-architecture', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt,
          stylePreset,
          buildingType,
          viewType,
          locks,
          seed,
          samplingSteps,
          gridSpan,
          cantileverSpan,
          ceilingHeight
        })
      });

      const data = await res.json();
      clearInterval(progressInterval);
      setGenerationProgress(100);

      // Select curated high quality render image matching style
      const curatedImages: Record<StylePreset, { img: string; schematic: string }> = {
        'Scandinavian Timber': {
          img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85',
          schematic: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=85'
        },
        'Parametric Fluid': {
          img: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=2000&q=85',
          schematic: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=85'
        },
        'Brutalist Concrete': {
          img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=2000&q=85',
          schematic: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=85'
        },
        'Biophilic Glass': {
          img: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=2000&q=85',
          schematic: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=2000&q=85'
        },
        'Deconstructivism': {
          img: 'https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=2000&q=85',
          schematic: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2000&q=85'
        },
        'Corten & Earth': {
          img: 'https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=2000&q=85',
          schematic: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2000&q=85'
        },
        'Bauhaus Minimal': {
          img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=85',
          schematic: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=2000&q=85'
        },
        'High-Tech Steel': {
          img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=85',
          schematic: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=2000&q=85'
        }
      };

      const selectedAsset = curatedImages[stylePreset] || curatedImages['Scandinavian Timber'];

      const newItem: RenderItem = {
        id: `arch-${Date.now()}`,
        title: data.title || `${stylePreset} ${buildingType}`,
        prompt,
        enhancedPrompt: data.enhancedPrompt || prompt,
        stylePreset,
        buildingType,
        viewType,
        imageUrl: selectedAsset.img,
        schematicUrl: selectedAsset.schematic,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19) + ' UTC',
        locks: { ...locks },
        metadata: {
          seed,
          resolution,
          aspectRatio,
          model: 'gemini-3.7-flash / Arch-Diff v4.2',
          samplingSteps,
          cfgScale,
          structuralIntegrity: data.specs?.structuralIntegrity || 97,
          solarEfficiency: data.specs?.solarEfficiency || 91,
          embodiedCarbon: data.specs?.embodiedCarbon || '230 kgCO2e/m²',
          fenestrationRatio: '42%',
          cantileverSpan,
          gridSpan,
          ceilingHeight
        },
        specs: data.specs || activeItem.specs,
        annotations: data.annotations || activeItem.annotations,
        tags: [stylePreset.split(' ')[0], buildingType.split(' ')[0], 'AIA Spec', 'Parametric']
      };

      setItems([newItem, ...items]);
      setActiveItem(newItem);
    } catch (err) {
      console.error('Generation error:', err);
    } finally {
      setIsGenerating(false);
      setGenerationProgress(0);
    }
  };

  const handleAddAnnotation = (pin: Omit<AnnotationPin, 'id'>) => {
    const newPin: AnnotationPin = {
      ...pin,
      id: `pin-${Date.now()}`
    };
    const updated = {
      ...activeItem,
      annotations: [...activeItem.annotations, newPin]
    };
    setActiveItem(updated);
    setItems(items.map(i => i.id === updated.id ? updated : i));
  };

  const handleExport = (format: 'dxf' | 'pdf' | 'png' | 'json') => {
    if (format === 'json') {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(activeItem, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", `${activeItem.title.replace(/\s+/g, '_')}_AIA_BIM.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
    } else if (format === 'pdf') {
      setIsReportOpen(true);
    } else if (format === 'png') {
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", activeItem.imageUrl);
      downloadAnchor.setAttribute("download", `${activeItem.title.replace(/\s+/g, '_')}_4K_Render.jpg`);
      downloadAnchor.setAttribute("target", "_blank");
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
    } else if (format === 'dxf') {
      const dxfContent = `0\nSECTION\n2\nHEADER\n0\nENDSEC\n0\nSECTION\n2\nENTITIES\n0\nTEXT\n1\n${activeItem.title}\n0\nENDSEC\n0\nEOF`;
      const blob = new Blob([dxfContent], { type: 'application/dxf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${activeItem.title.replace(/\s+/g, '_')}_Schematic.dxf`;
      a.click();
    }
  };

  return (
    <div className="flex flex-col h-screen w-screen bg-[#f8f9fa] dark:bg-[#121212] text-[#191c1d] dark:text-[#f8f9fa] overflow-hidden">
      {/* Top Application Header */}
      <Header
        activeView={activeView}
        setActiveView={setActiveView}
        activeItem={activeItem}
        locks={locks}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        showGrid={showGrid}
        setShowGrid={setShowGrid}
        showCrosshairs={showCrosshairs}
        setShowCrosshairs={setShowCrosshairs}
        onOpenReport={() => setIsReportOpen(true)}
        onExport={handleExport}
      />

      {/* Main Workspace Layout */}
      <main className="flex-1 flex overflow-hidden relative">
        {activeView === 'studio' && (
          <>
            {/* Left Workspace Panel: History, Archetypes, Solar */}
            <SidebarLeft
              history={items}
              activeItem={activeItem}
              onSelectItem={handleSelectItem}
              stylePreset={stylePreset}
              setStylePreset={setStylePreset}
              buildingType={buildingType}
              setBuildingType={setBuildingType}
              viewType={viewType}
              setViewType={setViewType}
              sunStudy={sunStudy}
              setSunStudy={setSunStudy}
            />

            {/* Center Generative Drafting Canvas */}
            <StudioCanvas
              item={activeItem}
              locks={locks}
              onToggleLock={handleToggleLock}
              showGrid={showGrid}
              showCrosshairs={showCrosshairs}
              prompt={prompt}
              setPrompt={setPrompt}
              isGenerating={isGenerating}
              generationProgress={generationProgress}
              onGenerate={handleGenerate}
              onEnhancePrompt={handleEnhancePrompt}
              isEnhancing={isEnhancing}
              sunStudy={sunStudy}
              onAddAnnotation={handleAddAnnotation}
            />

            {/* Right Property & AIA Parameter Inspector */}
            <SidebarRight
              item={activeItem}
              locks={locks}
              onToggleLock={handleToggleLock}
              onUpdateLockValue={handleUpdateLockValue}
              gridSpan={gridSpan}
              setGridSpan={setGridSpan}
              cantileverSpan={cantileverSpan}
              setCantileverSpan={setCantileverSpan}
              ceilingHeight={ceilingHeight}
              setCeilingHeight={setCeilingHeight}
              aspectRatio={aspectRatio}
              setAspectRatio={setAspectRatio}
              resolution={resolution}
              setResolution={setResolution}
              seed={seed}
              setSeed={setSeed}
              samplingSteps={samplingSteps}
              setSamplingSteps={setSamplingSteps}
              cfgScale={cfgScale}
              setCfgScale={setCfgScale}
            />
          </>
        )}

        {activeView === 'gallery' && (
          <GalleryView
            items={items}
            onSelectItem={handleSelectItem}
            onOpenStudio={(item) => {
              handleSelectItem(item);
              setActiveView('studio');
            }}
          />
        )}

        {activeView === 'cad' && (
          <CadViewer
            item={activeItem}
            onExport={handleExport}
          />
        )}
      </main>

      {/* AIA Structural & Environmental Specification Modal */}
      <StructuralInspectorModal
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
        item={activeItem}
      />
    </div>
  );
}
