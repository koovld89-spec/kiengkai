import { RenderItem, CadRoom } from '../types';

export const INITIAL_ARCHITECTURAL_ITEMS: RenderItem[] = [
  {
    id: 'arch-001',
    title: 'Komorebi Cantilever Pavilion',
    prompt: 'Parametric glulam timber canopy over board-formed fair-faced concrete podium, floor-to-ceiling structural triple glazing, cantilevered 6.2m terrace overlooking reflecting pool, golden hour low-angle sunlight 18 degrees.',
    enhancedPrompt: 'AIA Documented Render: Modernist biophilic cultural pavilion, 8.4m structural column grid, glue-laminated timber diagrid roof with zinc flashing, electrochromic Low-E glass curtain wall (SHGC 0.28), board-formed architectural concrete shear walls, 18° low-angle golden hour solar azimuth, 6.2m post-tensioned cantilever deck.',
    stylePreset: 'Scandinavian Timber',
    buildingType: 'Cultural Pavilion',
    viewType: 'Golden Hour Dusk',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85',
    schematicUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=85',
    timestamp: '2026-08-20 09:42:10 UTC',
    locks: {
      lighting: { locked: true, value: 'Golden Hour 18° Warm Lux 12500' },
      materials: { locked: true, value: 'Glulam Timber & Architectural Concrete' },
      structure: { locked: false, value: '8.4m Modular Bay' },
      geometry: { locked: false, value: 'Cantilever 6.2m' },
      camera: { locked: true, value: 'Eye-level 35mm f/4.0 1.6m elevation' }
    },
    metadata: {
      seed: 849204,
      resolution: '3840 x 2160 (4K UHD)',
      aspectRatio: '16:9',
      model: 'gemini-3.7-flash / Arch-Diff v4.2',
      samplingSteps: 48,
      cfgScale: 7.5,
      structuralIntegrity: 98,
      solarEfficiency: 92,
      embodiedCarbon: '215 kgCO2e/m²',
      fenestrationRatio: '38%',
      cantileverSpan: '6.20 m',
      gridSpan: '8.40 m',
      ceilingHeight: '4.20 m'
    },
    specs: {
      structuralSystem: 'Glulam Diagrid Roof + Post-Tensioned Concrete Slab',
      glazingSpec: 'Triple-Pane Argon Filled Low-E U-Value 0.72 W/m²K',
      hvacIntegration: 'Geothermal Hydronic Radiant Floor + Displacement Air',
      zoningCompliance: 'AIA Type I-B Fire Resistive / LEED Platinum Tier',
      embodiedCarbon: '215 kgCO2e/m²',
      solarEfficiency: 92,
      structuralIntegrity: 98,
      floorAreaRatio: '1.42 FAR',
      estimatedBudget: '$4.2M Est.',
      materialsList: [
        { name: 'Glue-Laminated Larch Timber', percentage: 45, color: '#dc9a00' },
        { name: 'Fair-Faced Board Concrete', percentage: 30, color: '#74777d' },
        { name: 'Low-E Structural Glass', percentage: 20, color: '#5cb8fd' },
        { name: 'Pre-weathered Zinc Cladding', percentage: 5, color: '#162839' }
      ]
    },
    annotations: [
      { id: 'ann-1', x: 38, y: 45, title: 'Cantilever Overhang', note: '6.2m post-tensioned glulam-steel composite beam moment connection.', category: 'structural' },
      { id: 'ann-2', x: 65, y: 55, title: 'Thermal Envelope', note: 'Continuous thermal break at curtain wall junction; SHGC 0.26.', category: 'spec' },
      { id: 'ann-3', x: 22, y: 78, title: 'Reflecting Water Basin', note: 'Passive evaporative microclimate cooling; greywater recycling basin.', category: 'material' }
    ],
    tags: ['Timber', 'Cultural', 'Passive House', 'LEED Platinum', 'Cantilever', 'Golden Hour']
  },
  {
    id: 'arch-002',
    title: 'Monolith High-Rise Helix',
    prompt: 'Parametric twisting glass and brushed titanium skyscraper tower, aerodynamic chamfered corners, internal biophilic sky-gardens every 4 floors, mist atmosphere, architectural overcast perspective.',
    enhancedPrompt: 'AIA Master Skyscraper: 64-story mixed-use aerodynamic tower with 1.8 degree rotational floorplate twist, outrigger steel diagrid with tuned mass damper at level 58, triple-skin ventilated facade with integrated automated louver louvers.',
    stylePreset: 'Parametric Fluid',
    buildingType: 'High-Rise Tower',
    viewType: 'Exterior Perspective',
    imageUrl: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=2000&q=85',
    schematicUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=85',
    timestamp: '2026-08-19 16:15:30 UTC',
    locks: {
      lighting: { locked: false, value: 'Diffused Overcast 6500K' },
      materials: { locked: true, value: 'Anodized Titanium & Fritted Low-Iron Glass' },
      structure: { locked: true, value: 'Diagrid Steel Mega-Columns' },
      geometry: { locked: true, value: 'Twisting Helix 1.8°/Fl' },
      camera: { locked: false, value: 'Worm-eye 24mm tilt-shift' }
    },
    metadata: {
      seed: 491024,
      resolution: '3840 x 2160 (4K UHD)',
      aspectRatio: '16:9',
      model: 'gemini-3.7-flash / Arch-Diff v4.2',
      samplingSteps: 54,
      cfgScale: 8.0,
      structuralIntegrity: 96,
      solarEfficiency: 89,
      embodiedCarbon: '385 kgCO2e/m²',
      fenestrationRatio: '62%',
      cantileverSpan: '3.40 m',
      gridSpan: '12.00 m',
      ceilingHeight: '3.85 m'
    },
    specs: {
      structuralSystem: 'Concrete Core + Peripheral Steel Diagrid + Tuned Mass Damper',
      glazingSpec: 'Double-Skin Cavity Facade with Ceramic Frit Pattern (40% Density)',
      hvacIntegration: 'Variable Air Volume (VAV) with Enthalpy Energy Recovery Wheels',
      zoningCompliance: 'AIA High-Rise IBC 2024 / Wind Tunnel Tested Category IV',
      embodiedCarbon: '385 kgCO2e/m²',
      solarEfficiency: 89,
      structuralIntegrity: 96,
      floorAreaRatio: '14.8 FAR',
      estimatedBudget: '$240M Est.',
      materialsList: [
        { name: 'Anodized Titanium Panels', percentage: 40, color: '#74777d' },
        { name: 'Fritted Double-Skin Glass', percentage: 45, color: '#5cb8fd' },
        { name: 'Structural Grade S355 Steel', percentage: 15, color: '#162839' }
      ]
    },
    annotations: [
      { id: 'ann-4', x: 50, y: 30, title: 'Aerodynamic Drag Relief', note: 'Vortex shedding corner notches reduce lateral wind load by 24%.', category: 'structural' },
      { id: 'ann-5', x: 48, y: 62, title: 'Sky Garden Void', note: '4-story biophilic atrium promoting natural stack ventilation.', category: 'spec' }
    ],
    tags: ['High-Rise', 'Parametric', 'Titanium', 'Wind Engineering', 'Sky Garden']
  },
  {
    id: 'arch-003',
    title: 'Brutalist Villa Brutal-07',
    prompt: 'Monolithic raw concrete brutalist residence, geometric shadow play, deep recessed fenestration, black steel framed pivot doors, desert landscape xeriscaping, dramatic midday sun.',
    enhancedPrompt: 'AIA Brutalist Masterpiece: Heavy monolithic thermal mass board-marked concrete volume, deep 1.4m architectural reveals to mitigate solar heat gain, minimalist frameless clerestory slot windows, custom black blackened steel pivot portals.',
    stylePreset: 'Brutalist Concrete',
    buildingType: 'Residential Villa',
    viewType: 'Exterior Perspective',
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=2000&q=85',
    schematicUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=85',
    timestamp: '2026-08-18 11:20:00 UTC',
    locks: {
      lighting: { locked: true, value: 'Direct Solar Noon 45° Angle' },
      materials: { locked: true, value: 'Raw Monolithic Fair-Faced Concrete' },
      structure: { locked: true, value: 'Cast-in-place Shear Walls 350mm' },
      geometry: { locked: false, value: 'Orthogonal Interlocking Cubes' },
      camera: { locked: false, value: '50mm Architectural Orthogonal' }
    },
    metadata: {
      seed: 923184,
      resolution: '3840 x 2160 (4K UHD)',
      aspectRatio: '16:9',
      model: 'gemini-3.7-flash / Arch-Diff v4.2',
      samplingSteps: 42,
      cfgScale: 7.0,
      structuralIntegrity: 99,
      solarEfficiency: 94,
      embodiedCarbon: '290 kgCO2e/m²',
      fenestrationRatio: '24%',
      cantileverSpan: '4.50 m',
      gridSpan: '6.00 m',
      ceilingHeight: '3.60 m'
    },
    specs: {
      structuralSystem: 'Cast-In-Place Reinforced Monolithic Concrete (C35/45)',
      glazingSpec: 'Deep-Recessed Thermal Break Argon Double Glazing (U=1.1)',
      hvacIntegration: 'Passive Thermal Mass Night-Purge Cooling + Radiant In-Slab',
      zoningCompliance: 'Wildland-Urban Interface (WUI) Class A Fire Retardant',
      embodiedCarbon: '290 kgCO2e/m²',
      solarEfficiency: 94,
      structuralIntegrity: 99,
      floorAreaRatio: '0.45 FAR',
      estimatedBudget: '$2.8M Est.',
      materialsList: [
        { name: 'Board-Formed Architectural Concrete', percentage: 70, color: '#74777d' },
        { name: 'Blackened Patinated Steel', percentage: 15, color: '#162839' },
        { name: 'Recessed Low-Iron Glass', percentage: 15, color: '#5cb8fd' }
      ]
    },
    annotations: [
      { id: 'ann-6', x: 42, y: 50, title: 'Thermal Mass Envelope', note: '350mm concrete wall provides 10-hour thermal thermal lag phase shift.', category: 'spec' }
    ],
    tags: ['Brutalist', 'Concrete', 'Monolithic', 'Thermal Mass', 'Villa']
  },
  {
    id: 'arch-004',
    title: 'Aura Biophilic Research Institute',
    prompt: 'Curvilinear organic glass and white carbon composite bio-dome research center, lush interior rainforest atrium visible through structural lattice, tranquil reflecting pond, morning mist.',
    enhancedPrompt: 'AIA Biophilic Research Complex: Freeform ETFE air-cushion pneumatic envelope supported by parametric steel diagrid arches, 100% natural daylighting daylight autonomy (sDA 94%), integrated greywater phytoremediation botanical wetland.',
    stylePreset: 'Biophilic Glass',
    buildingType: 'Biophilic Research Center',
    viewType: 'Exterior Perspective',
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=2000&q=85',
    schematicUrl: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=2000&q=85',
    timestamp: '2026-08-17 08:05:14 UTC',
    locks: {
      lighting: { locked: false, value: 'Morning Soft Mist 5000K' },
      materials: { locked: true, value: 'ETFE Cushions & Recycled White Steel' },
      structure: { locked: true, value: 'Parametric Spatial Truss' },
      geometry: { locked: false, value: 'Toroidal Freeform' },
      camera: { locked: true, value: 'Frontal Wide Perspective' }
    },
    metadata: {
      seed: 673910,
      resolution: '3840 x 2160 (4K UHD)',
      aspectRatio: '16:9',
      model: 'gemini-3.7-flash / Arch-Diff v4.2',
      samplingSteps: 50,
      cfgScale: 7.8,
      structuralIntegrity: 95,
      solarEfficiency: 96,
      embodiedCarbon: '180 kgCO2e/m²',
      fenestrationRatio: '78%',
      cantileverSpan: '8.00 m',
      gridSpan: '16.00 m',
      ceilingHeight: '12.00 m'
    },
    specs: {
      structuralSystem: 'Lightweight Spatial Steel Truss + 3-Layer ETFE Cushions',
      glazingSpec: 'UV-Permeable ETFE Fluoropolymer Matrix with Printed Frit Shading',
      hvacIntegration: 'Natural Stack-Effect Buoyancy Ventilation with Actuated Louvers',
      zoningCompliance: 'Institutional / Living Building Challenge Full Certification',
      embodiedCarbon: '180 kgCO2e/m²',
      solarEfficiency: 96,
      structuralIntegrity: 95,
      floorAreaRatio: '0.85 FAR',
      estimatedBudget: '$68M Est.',
      materialsList: [
        { name: 'ETFE Cushion Membranes', percentage: 50, color: '#5cb8fd' },
        { name: 'White Powder-Coated Steel', percentage: 35, color: '#162839' },
        { name: 'Stabilized Rammed Earth Floors', percentage: 15, color: '#dc9a00' }
      ]
    },
    annotations: [
      { id: 'ann-7', x: 55, y: 40, title: 'ETFE Solar Control', note: 'Triple-layer pneumatically pressurized cushions with adjustable printed dot matrix.', category: 'spec' }
    ],
    tags: ['Biophilic', 'ETFE', 'Living Building', 'Parametric', 'Canopy']
  },
  {
    id: 'arch-005',
    title: 'Corten Origami Cultural Center',
    prompt: 'Folded geometric weathered corten steel cladding and fluted opaque glass panels, dramatic angular rooflines, urban public plaza with linear lighting strips, dusk blue hour.',
    enhancedPrompt: 'AIA Cultural Facility: Faceted origami self-weathering Cor-Ten steel rainscreen facade, structural steel moment frames with Vierendeel trusses bridging a 24m column-free gallery span, continuous linear LED light troughs.',
    stylePreset: 'Corten & Earth',
    buildingType: 'Civic Museum',
    viewType: 'Golden Hour Dusk',
    imageUrl: 'https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=2000&q=85',
    schematicUrl: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2000&q=85',
    timestamp: '2026-08-16 19:30:20 UTC',
    locks: {
      lighting: { locked: true, value: 'Blue Hour Dusk 3000K Artificial Accent' },
      materials: { locked: true, value: 'Cor-Ten Weathered Steel & Fluted Glass' },
      structure: { locked: true, value: 'Vierendeel Long-Span Truss' },
      geometry: { locked: true, value: 'Folded Origami Facets' },
      camera: { locked: false, value: 'Perspective 28mm' }
    },
    metadata: {
      seed: 318492,
      resolution: '3840 x 2160 (4K UHD)',
      aspectRatio: '16:9',
      model: 'gemini-3.7-flash / Arch-Diff v4.2',
      samplingSteps: 46,
      cfgScale: 7.2,
      structuralIntegrity: 97,
      solarEfficiency: 90,
      embodiedCarbon: '275 kgCO2e/m²',
      fenestrationRatio: '32%',
      cantileverSpan: '7.80 m',
      gridSpan: '24.00 m',
      ceilingHeight: '6.50 m'
    },
    specs: {
      structuralSystem: 'Hybrid Steel Vierendeel Trusses + Composite Concrete Slabs',
      glazingSpec: 'Cast Fluted Privacy Glazing with Aerogel Insulation Core',
      hvacIntegration: 'Underfloor Air Distribution (UFAD) with Variable Air Volume',
      zoningCompliance: 'AIA Assembly A-3 / Museum Climate Standards Class AA',
      embodiedCarbon: '275 kgCO2e/m²',
      solarEfficiency: 90,
      structuralIntegrity: 97,
      floorAreaRatio: '2.1 FAR',
      estimatedBudget: '$18.5M Est.',
      materialsList: [
        { name: 'Pre-Oxidized Cor-Ten Steel', percentage: 55, color: '#dc9a00' },
        { name: 'Fluted Insulated Channel Glass', percentage: 25, color: '#5cb8fd' },
        { name: 'Dark Slate Pavers', percentage: 20, color: '#162839' }
      ]
    },
    annotations: [
      { id: 'ann-8', x: 50, y: 55, title: 'Origami Fold Rainscreen', note: 'Back-ventilated Cor-Ten steel cassette panels with EPDM thermal gasket isolators.', category: 'material' }
    ],
    tags: ['Corten', 'Origami', 'Museum', 'Long-Span', 'Blue Hour']
  },
  {
    id: 'arch-006',
    title: 'Bauhaus Minimal Loft Haus',
    prompt: 'Minimalist white stucco and black slender steel frame pavilion house, open plan layout, sunken conversation pit, terrazzo floors, Japanese zen courtyard garden with maple tree.',
    enhancedPrompt: 'AIA Bauhaus Modernist Residence: Pure geometric cubic volumes, 6.0m steel grid with ultra-slim Swiss minimal framing profiles (20mm sightline), seamless ground terrazzo flooring with in-slab radiant heating.',
    stylePreset: 'Bauhaus Minimal',
    buildingType: 'Adaptive Loft',
    viewType: 'Interior Section Cut',
    imageUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=85',
    schematicUrl: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=2000&q=85',
    timestamp: '2026-08-15 14:10:00 UTC',
    locks: {
      lighting: { locked: true, value: 'Indirect North Skylight Diffuse' },
      materials: { locked: true, value: 'Monolithic White Stucco & Venetian Terrazzo' },
      structure: { locked: true, value: 'Steel Post & Beam 6.0m' },
      geometry: { locked: false, value: 'Cubic Minimalist' },
      camera: { locked: false, value: '35mm Eye Level 1.5m' }
    },
    metadata: {
      seed: 712390,
      resolution: '3840 x 2160 (4K UHD)',
      aspectRatio: '16:9',
      model: 'gemini-3.7-flash / Arch-Diff v4.2',
      samplingSteps: 40,
      cfgScale: 7.0,
      structuralIntegrity: 98,
      solarEfficiency: 93,
      embodiedCarbon: '220 kgCO2e/m²',
      fenestrationRatio: '45%',
      cantileverSpan: '2.50 m',
      gridSpan: '6.00 m',
      ceilingHeight: '3.40 m'
    },
    specs: {
      structuralSystem: 'Slender Steel Columns (100x100mm) + Cross-Laminated Timber Ceilings',
      glazingSpec: 'Ultra-Slim Minimal Frame Motorized Sliding Walls (Uw 0.85)',
      hvacIntegration: 'Geothermal Ground-Source Heat Pump + Concealed Architectural Linear Diffusers',
      zoningCompliance: 'Residential Single Family R-1 / Net-Zero Ready',
      embodiedCarbon: '220 kgCO2e/m²',
      solarEfficiency: 93,
      structuralIntegrity: 98,
      floorAreaRatio: '0.6 FAR',
      estimatedBudget: '$1.9M Est.',
      materialsList: [
        { name: 'Venetian Mineral Terrazzo', percentage: 40, color: '#e7e8e9' },
        { name: 'Fine-Grain Smooth White Stucco', percentage: 35, color: '#f8f9fa' },
        { name: 'Black Slim Steel Framework', percentage: 25, color: '#162839' }
      ]
    },
    annotations: [
      { id: 'ann-9', x: 45, y: 70, title: 'Sunken Living Lounge', note: '450mm recessed seating platform with integrated concealed perimeter warm glow lighting.', category: 'dimension' }
    ],
    tags: ['Bauhaus', 'Minimalism', 'Terrazzo', 'Net-Zero', 'Interior Loft']
  }
];

export const MOCK_CAD_ROOMS: CadRoom[] = [
  { id: 'room-1', name: 'Main Gallery Atrium', x: 120, y: 80, width: 260, height: 180, color: '#2c3e50', areaSqM: 185, level: 'Level 01', functionType: 'primary' },
  { id: 'room-2', name: 'Cantilever Terrace', x: 380, y: 80, width: 140, height: 180, color: '#dc9a00', areaSqM: 98, level: 'Level 01', functionType: 'outdoor' },
  { id: 'room-3', name: 'Architectural Archive', x: 120, y: 260, width: 150, height: 130, color: '#162839', areaSqM: 78, level: 'Level 01', functionType: 'primary' },
  { id: 'room-4', name: 'Central Lightwell & Stair', x: 270, y: 260, width: 110, height: 130, color: '#5cb8fd', areaSqM: 57, level: 'Level 01', functionType: 'circulation' },
  { id: 'room-5', name: 'HVAC & MEP Plant', x: 380, y: 260, width: 140, height: 130, color: '#74777d', areaSqM: 72, level: 'Level 01', functionType: 'service' }
];

export const ARCHITECTURAL_VOCABULARY_SUGGESTIONS = [
  'Cantilevered glulam diagrid with low-E structural electrochromic glazing',
  'Post-tensioned fair-faced architectural concrete with deep shadow reveals',
  'Double-skin aerodynamic facade with automated micro-perforated louvers',
  'Origami folded Cor-Ten weathering steel with continuous linear LED light wash',
  'Biophilic ETFE pneumatic cushion vault with natural stack-effect buoyancy cooling',
  'Slender Swiss minimal frameless sliding glass portals with terrazzo seamless ground floor',
  'Trombe wall passive solar thermal collector with integrated cross-ventilation dampers',
  'Parametric carbon-fiber reinforced spatial roof shell with tessellated skylights'
];
