import React, { useState, useRef, useCallback } from 'react';
import { SlidersHorizontal } from 'lucide-react';

interface ComparisonSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  aspectRatio?: string;
}

export const ComparisonSlider: React.FC<ComparisonSliderProps> = ({
  beforeImage,
  afterImage,
  beforeLabel = 'Architectural Render',
  afterLabel = 'CAD Schematic / Blueprint',
  aspectRatio = '16/9'
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback(
    (clientX: number) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
      setSliderPosition(percentage);
    },
    []
  );

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  };

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseUp={() => setIsDragging(false)}
      onMouseLeave={() => setIsDragging(false)}
      onTouchMove={handleTouchMove}
      className="relative w-full overflow-hidden select-none cursor-ew-resize rounded-lg border border-[#c4c6cd]/50 shadow-md bg-[#121212]"
      style={{ aspectRatio: aspectRatio.replace(':', '/') }}
    >
      {/* Background Image (After / Schematic) */}
      <img
        src={afterImage}
        alt={afterLabel}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />

      {/* Foreground Image (Before / Render) with clip path */}
      <div
        className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
        style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
      >
        <img
          src={beforeImage}
          alt={beforeLabel}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
      </div>

      {/* Hairline Divider Line */}
      <div
        className="absolute top-0 bottom-0 w-[2px] bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] z-20 pointer-events-none"
        style={{ left: `${sliderPosition}%` }}
      >
        {/* Technical Slider Handle Button */}
        <div
          onMouseDown={() => setIsDragging(true)}
          onTouchStart={() => setIsDragging(true)}
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#162839] border-2 border-white text-white flex items-center justify-center shadow-lg pointer-events-auto cursor-grab active:cursor-grabbing hover:scale-105 transition-transform"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
        </div>
      </div>

      {/* Floating Mode Badges */}
      <div className="absolute top-3 left-3 z-30 pointer-events-none">
        <span className="label-caps px-2 py-1 rounded bg-[#162839]/80 backdrop-blur-md text-white border border-white/20">
          {beforeLabel}
        </span>
      </div>

      <div className="absolute top-3 right-3 z-30 pointer-events-none">
        <span className="label-caps px-2 py-1 rounded bg-[#006397]/80 backdrop-blur-md text-white border border-white/20">
          {afterLabel}
        </span>
      </div>

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
        <span className="data-mono text-[10px] px-2 py-0.5 rounded bg-black/60 backdrop-blur-md text-slate-300">
          SPLIT RATIO: {Math.round(sliderPosition)}% / {Math.round(100 - sliderPosition)}%
        </span>
      </div>
    </div>
  );
};
