export type BuildingType = 
  | 'Residential Villa'
  | 'High-Rise Tower'
  | 'Cultural Pavilion'
  | 'Civic Museum'
  | 'Adaptive Loft'
  | 'Urban Masterplan'
  | 'Parametric Canopy'
  | 'Biophilic Research Center';

export type StylePreset = 
  | 'Parametric Fluid'
  | 'Scandinavian Timber'
  | 'Brutalist Concrete'
  | 'Biophilic Glass'
  | 'Deconstructivism'
  | 'Bauhaus Minimal'
  | 'High-Tech Steel'
  | 'Corten & Earth';

export type ViewType = 
  | 'Exterior Perspective'
  | 'Golden Hour Dusk'
  | 'Schematic Axonometric'
  | 'Interior Section Cut'
  | 'Structural Blueprint'
  | 'Aerial Masterplan';

export interface ArchitecturalLocks {
  lighting: { locked: boolean; value: string };
  materials: { locked: boolean; value: string };
  structure: { locked: boolean; value: string };
  geometry: { locked: boolean; value: string };
  camera: { locked: boolean; value: string };
}

export interface AnnotationPin {
  id: string;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  title: string;
  note: string;
  category: 'spec' | 'defect' | 'material' | 'dimension' | 'structural';
}

export interface ArchitecturalSpecs {
  structuralSystem: string;
  glazingSpec: string;
  hvacIntegration: string;
  zoningCompliance: string;
  embodiedCarbon: string; // e.g. "310 kgCO2e/m²"
  solarEfficiency: number; // 0 - 100
  structuralIntegrity: number; // 0 - 100
  floorAreaRatio: string;
  estimatedBudget: string;
  materialsList: Array<{ name: string; percentage: number; color: string }>;
}

export interface RenderItem {
  id: string;
  title: string;
  prompt: string;
  enhancedPrompt?: string;
  negativePrompt?: string;
  stylePreset: StylePreset;
  buildingType: BuildingType;
  viewType: ViewType;
  imageUrl: string;
  schematicUrl?: string;
  wireframeUrl?: string;
  timestamp: string;
  locks: ArchitecturalLocks;
  metadata: {
    seed: number;
    resolution: string;
    aspectRatio: string;
    model: string;
    samplingSteps: number;
    cfgScale: number;
    structuralIntegrity: number;
    solarEfficiency: number;
    embodiedCarbon: string;
    fenestrationRatio: string;
    cantileverSpan: string;
    gridSpan: string;
    ceilingHeight: string;
  };
  specs: ArchitecturalSpecs;
  annotations: AnnotationPin[];
  tags: string[];
}

export interface CadRoom {
  id: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
  areaSqM: number;
  level: string;
  functionType: 'primary' | 'circulation' | 'service' | 'outdoor';
}

export interface SunStudyConfig {
  azimuth: number; // 0 to 360 degrees
  altitude: number; // 0 to 90 degrees
  timeOfDay: string;
  season: 'Summer Solstice' | 'Winter Solstice' | 'Equinox';
  luxIntensity: number;
}
