import React, { useState } from 'react';
import { 
  FileCode2, 
  X, 
  Download, 
  Printer, 
  ShieldCheck, 
  Leaf, 
  Layers, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle,
  Building,
  Thermometer,
  Wind
} from 'lucide-react';
import { RenderItem } from '../types';

interface StructuralInspectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: RenderItem;
}

export const StructuralInspectorModal: React.FC<StructuralInspectorModalProps> = ({
  isOpen,
  onClose,
  item
}) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiCritique, setAiCritique] = useState<{
    structuralReview?: string;
    daylightAutonomy?: string;
    thermalComfortScore?: string;
    leedCertificationTier?: string;
    recommendations?: string[];
  } | null>(null);

  if (!isOpen) return null;

  const handleRunDeepAnalysis = async () => {
    setIsAnalyzing(true);
    try {
      const res = await fetch('/api/analyze-blueprint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: item.title,
          prompt: item.prompt,
          specs: item.specs
        })
      });
      const data = await res.json();
      setAiCritique(data);
    } catch (e) {
      console.error(e);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 select-none">
      <div className="bg-[#ffffff] dark:bg-[#162839] text-[#191c1d] dark:text-[#f8f9fa] w-full max-w-4xl max-h-[90vh] rounded-lg border border-[#c4c6cd] dark:border-slate-700 shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="p-4 border-b border-[#c4c6cd]/50 dark:border-slate-800 flex items-center justify-between bg-[#f8f9fa] dark:bg-[#1e2226]">
          <div className="flex items-center gap-2">
            <FileCode2 className="w-5 h-5 text-[#006397] dark:text-[#5cb8fd]" />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold tracking-tight text-[#162839] dark:text-white">
                  AIA Architectural Technical Specification Document
                </h2>
                <span className="label-caps px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[10px]">
                  AIA SECTION 01 33 00
                </span>
              </div>
              <p className="data-mono text-[11px] text-[#74777d]">
                Project: {item.title} • Seed #{item.metadata.seed} • {item.metadata.timestamp}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="p-1.5 rounded border border-[#c4c6cd]/60 hover:bg-[#edeeef] text-xs flex items-center gap-1 text-[#43474c] dark:text-[#c4c6cd]"
              title="Print AIA Sheet"
            >
              <Printer className="w-4 h-4" />
              <span className="hidden sm:inline">Print Spec</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-sm hover:bg-[#edeeef] dark:hover:bg-[#2c3e50] text-[#74777d] hover:text-black dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Top Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 font-mono-tech">
            <div className="p-3 rounded bg-[#f3f4f5] dark:bg-[#1e2226] border border-[#c4c6cd]/40 dark:border-slate-800">
              <span className="text-[10px] text-[#74777d] block uppercase">Structural Bay</span>
              <strong className="text-base text-[#162839] dark:text-white">{item.metadata.gridSpan}</strong>
              <span className="text-[10px] text-[#74777d] block mt-1">Modular Column Grid</span>
            </div>

            <div className="p-3 rounded bg-[#f3f4f5] dark:bg-[#1e2226] border border-[#c4c6cd]/40 dark:border-slate-800">
              <span className="text-[10px] text-[#74777d] block uppercase">Embodied Carbon</span>
              <strong className="text-base text-emerald-600">{item.specs.embodiedCarbon}</strong>
              <span className="text-[10px] text-[#74777d] block mt-1">LEED Platinum Target</span>
            </div>

            <div className="p-3 rounded bg-[#f3f4f5] dark:bg-[#1e2226] border border-[#c4c6cd]/40 dark:border-slate-800">
              <span className="text-[10px] text-[#74777d] block uppercase">Daylight Autonomy</span>
              <strong className="text-base text-[#dc9a00]">{item.specs.solarEfficiency}% sDA</strong>
              <span className="text-[10px] text-[#74777d] block mt-1">Direct Lux Optimized</span>
            </div>

            <div className="p-3 rounded bg-[#f3f4f5] dark:bg-[#1e2226] border border-[#c4c6cd]/40 dark:border-slate-800">
              <span className="text-[10px] text-[#74777d] block uppercase">Est. Construction Cost</span>
              <strong className="text-base text-[#006397] dark:text-[#5cb8fd]">{item.specs.estimatedBudget}</strong>
              <span className="text-[10px] text-[#74777d] block mt-1">FAR {item.specs.floorAreaRatio}</span>
            </div>
          </div>

          {/* Detailed AIA Engineering Specs */}
          <div className="space-y-4">
            <h3 className="label-caps text-xs text-[#006397] dark:text-[#5cb8fd] border-b border-[#c4c6cd]/40 pb-1">
              1.0 Architectural & Structural Systems Specification
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono-tech">
              <div className="p-3 rounded border border-[#c4c6cd]/40 bg-[#f8f9fa] dark:bg-[#1e2226]">
                <div className="flex items-center gap-1.5 text-[#162839] dark:text-white font-bold mb-1">
                  <Building className="w-4 h-4 text-[#006397]" />
                  <span>Primary Structural System</span>
                </div>
                <p className="text-[11px] text-[#43474c] dark:text-[#c4c6cd] leading-relaxed">
                  {item.specs.structuralSystem}
                </p>
              </div>

              <div className="p-3 rounded border border-[#c4c6cd]/40 bg-[#f8f9fa] dark:bg-[#1e2226]">
                <div className="flex items-center gap-1.5 text-[#162839] dark:text-white font-bold mb-1">
                  <Thermometer className="w-4 h-4 text-[#dc9a00]" />
                  <span>Thermal Envelope & Glazing</span>
                </div>
                <p className="text-[11px] text-[#43474c] dark:text-[#c4c6cd] leading-relaxed">
                  {item.specs.glazingSpec}
                </p>
              </div>

              <div className="p-3 rounded border border-[#c4c6cd]/40 bg-[#f8f9fa] dark:bg-[#1e2226]">
                <div className="flex items-center gap-1.5 text-[#162839] dark:text-white font-bold mb-1">
                  <Wind className="w-4 h-4 text-emerald-600" />
                  <span>Mechanical & HVAC Integration</span>
                </div>
                <p className="text-[11px] text-[#43474c] dark:text-[#c4c6cd] leading-relaxed">
                  {item.specs.hvacIntegration}
                </p>
              </div>

              <div className="p-3 rounded border border-[#c4c6cd]/40 bg-[#f8f9fa] dark:bg-[#1e2226]">
                <div className="flex items-center gap-1.5 text-[#162839] dark:text-white font-bold mb-1">
                  <ShieldCheck className="w-4 h-4 text-purple-600" />
                  <span>Zoning & Code Compliance</span>
                </div>
                <p className="text-[11px] text-[#43474c] dark:text-[#c4c6cd] leading-relaxed">
                  {item.specs.zoningCompliance}
                </p>
              </div>
            </div>
          </div>

          {/* Bill of Materials (BOM) */}
          <div className="space-y-3">
            <h3 className="label-caps text-xs text-[#006397] dark:text-[#5cb8fd] border-b border-[#c4c6cd]/40 pb-1">
              2.0 Material Assembly Composition (BOM)
            </h3>

            <div className="space-y-2">
              {item.specs.materialsList.map((mat, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-mono-tech">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded" style={{ backgroundColor: mat.color }} />
                      <span className="font-semibold text-[#162839] dark:text-white">{mat.name}</span>
                    </div>
                    <span className="text-[#74777d]">{mat.percentage}% of envelope mass</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#edeeef] dark:bg-[#2c3e50] rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${mat.percentage}%`, backgroundColor: mat.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Structural Review & Critique Section */}
          <div className="p-4 rounded-lg bg-[#f0f7ff] dark:bg-[#001d31] border border-[#5cb8fd]/40 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#006397] dark:text-[#5cb8fd]" />
                <h4 className="text-xs font-bold text-[#00476e] dark:text-[#cce5ff] uppercase tracking-wider font-mono-tech">
                  Gemini 3.7 AIA Engineering Analysis
                </h4>
              </div>

              {!aiCritique && (
                <button
                  onClick={handleRunDeepAnalysis}
                  disabled={isAnalyzing}
                  className="px-3 py-1 text-xs bg-[#006397] text-white rounded font-medium shadow-xs hover:bg-[#00476e] disabled:opacity-50 flex items-center gap-1.5 font-mono-tech"
                >
                  {isAnalyzing ? 'Computing Structural Stress...' : 'Run AIA Review'}
                </button>
              )}
            </div>

            {aiCritique ? (
              <div className="space-y-3 text-xs font-mono-tech text-[#001d31] dark:text-[#cce5ff] animate-in fade-in">
                <div>
                  <strong className="block text-[#00476e] dark:text-white">Structural Stress & Redundancy:</strong>
                  <p className="mt-0.5 text-[11px] leading-relaxed">{aiCritique.structuralReview}</p>
                </div>

                <div>
                  <strong className="block text-[#00476e] dark:text-white">Daylight Autonomy & Comfort:</strong>
                  <p className="mt-0.5 text-[11px] leading-relaxed">{aiCritique.daylightAutonomy}</p>
                </div>

                {aiCritique.recommendations && (
                  <div>
                    <strong className="block text-[#00476e] dark:text-white mb-1">AIA Optimization Recommendations:</strong>
                    <ul className="list-disc list-inside space-y-1 text-[11px]">
                      {aiCritique.recommendations.map((rec, i) => (
                        <li key={i}>{rec}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-[11px] font-mono-tech text-[#00476e]/70 dark:text-[#cce5ff]/70 leading-relaxed">
                Click 'Run AIA Review' to generate a full structural stress calculation, solar microclimate assessment, and LEED Platinum point projection for this prompt configuration.
              </p>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-3 bg-[#f8f9fa] dark:bg-[#1e2226] border-t border-[#c4c6cd]/50 dark:border-slate-800 flex items-center justify-between text-xs font-mono-tech">
          <span className="text-[#74777d]">
            AIA DOCUMENT E202-2026 BIM PROTOCOL EXHIBIT
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-[#162839] text-white dark:bg-[#5cb8fd] dark:text-[#162839] rounded font-medium shadow-xs hover:opacity-90"
          >
            Close Document
          </button>
        </div>
      </div>
    </div>
  );
};
