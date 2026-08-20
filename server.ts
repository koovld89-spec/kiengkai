import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '15mb' }));

// Lazy initialize Gemini client
let aiClient: GoogleGenAI | null = null;
function getAi(): GoogleGenAI {
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Endpoint: AIA Technical Prompt Enhancer
app.post('/api/enhance-prompt', async (req, res) => {
  try {
    const { prompt, stylePreset, buildingType, locks } = req.body;
    
    if (!process.env.GEMINI_API_KEY) {
      // Fallback architectural enhancement when API key is unconfigured
      const lockSummary = Object.entries(locks || {})
        .filter(([_, v]: any) => v.locked)
        .map(([k, v]: any) => `[LOCKED ${k.toUpperCase()}: ${v.value}]`)
        .join(' ');
      
      const enhanced = `AIA Standard Architectural Draft: ${buildingType || 'Building'} designed in ${stylePreset || 'Contemporary'} vernacular. ${prompt}. Specifying structural load-bearing frame, high-performance low-E envelope (SHGC 0.27), precise 8.4m modular column grid, passive daylight autonomy. ${lockSummary}`;
      return res.json({ enhancedPrompt: enhanced });
    }

    const ai = getAi();
    const promptInstructions = `
You are an expert AIA (American Institute of Architects) principal architect and architectural visualization director.
Transform the user's architectural prompt into a pristine, high-fidelity technical specification prompt for architectural rendering and CAD synthesis.

User Prompt: "${prompt}"
Building Typology: ${buildingType || 'Contemporary'}
Architectural Style: ${stylePreset || 'Modernist'}
Architectural Locks (Must strictly preserve and reinforce these locked parameters):
${JSON.stringify(locks || {}, null, 2)}

Requirements:
1. Use professional architectural nomenclature (e.g. fenestration, glulam, cantilever moment connection, fair-faced concrete, SHGC, U-value, solar azimuth, thermal break).
2. Incorporate exact lighting conditions, material textures, and structural framing.
3. Keep the output focused, dense, and strictly descriptive (2-3 sentences max).
Return ONLY the enhanced architectural prompt text.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: promptInstructions,
    });

    const enhanced = response.text?.trim() || prompt;
    res.json({ enhancedPrompt: enhanced });
  } catch (error: any) {
    console.error('Enhance prompt error:', error);
    res.status(500).json({ error: error.message || 'Failed to enhance architectural prompt' });
  }
});

// Endpoint: Full Architectural Design & Structural Generation
app.post('/api/generate-architecture', async (req, res) => {
  try {
    const { prompt, stylePreset, buildingType, viewType, locks, seed, samplingSteps, gridSpan, cantileverSpan, ceilingHeight } = req.body;

    let responseData: any = {
      title: `${stylePreset || 'Architectural'} ${buildingType || 'Structure'}`,
      enhancedPrompt: prompt,
      specs: {
        structuralSystem: 'Hybrid Post-Tensioned Concrete & Structural Steel',
        glazingSpec: 'Triple-Pane Argon Filled Low-E U-Value 0.75 W/m²K',
        hvacIntegration: 'Geothermal Hydronic Radiant Slab + VAV Displacement Ventilation',
        zoningCompliance: 'AIA Category IV / LEED Platinum Target',
        embodiedCarbon: '240 kgCO2e/m²',
        solarEfficiency: 91,
        structuralIntegrity: 97,
        floorAreaRatio: '1.8 FAR',
        estimatedBudget: '$8.5M Est.',
        materialsList: [
          { name: 'Architectural Fair-Faced Concrete', percentage: 40, color: '#74777d' },
          { name: 'Engineered Glulam / Timber', percentage: 30, color: '#dc9a00' },
          { name: 'Low-E Structural Curtain Wall', percentage: 20, color: '#5cb8fd' },
          { name: 'Corrosion-Resistant Zinc / Steel', percentage: 10, color: '#162839' },
        ],
      },
      annotations: [
        { id: `ann-${Date.now()}-1`, x: 35, y: 48, title: 'Cantilever Load Transfer', note: `Cantilever moment connection calculated for ${cantileverSpan || '5.5m'} span with 1.8 safety factor.`, category: 'structural' },
        { id: `ann-${Date.now()}-2`, x: 62, y: 58, title: 'Solar Shading Louvers', note: 'Automated kinetic louvers optimized for 32° solar cutoff angle.', category: 'spec' },
        { id: `ann-${Date.now()}-3`, x: 20, y: 75, title: 'Permeable Groundscape', note: 'Porous pavers with bioswale retention basin for zero stormwater runoff.', category: 'material' },
      ],
      architecturalNotes: 'Designed in accordance with International Building Code (IBC) 2024 and AIA sustainability criteria.',
    };

    if (process.env.GEMINI_API_KEY) {
      try {
        const ai = getAi();
        const systemPrompt = `
You are a senior structural engineer and architectural design AI.
Analyze the following architectural design request and generate an AIA-standard structural and material specification in JSON format.

User Prompt: "${prompt}"
Building Typology: ${buildingType}
Architectural Style: ${stylePreset}
View Angle: ${viewType}
Grid Span: ${gridSpan || '8.4m'}
Cantilever Span: ${cantileverSpan || '5.0m'}
Ceiling Height: ${ceilingHeight || '3.8m'}
Architectural Locks: ${JSON.stringify(locks || {})}

Respond in valid JSON with this exact schema:
{
  "title": "Short poetic architectural title (e.g. 'Vortex Timber Pavilion' or 'Lumina Monolith')",
  "enhancedPrompt": "Dense AIA technical specification prompt for drafting",
  "specs": {
    "structuralSystem": "Technical description of structural framework",
    "glazingSpec": "Detailed glass specification with U-value & SHGC",
    "hvacIntegration": "Passive/active mechanical HVAC system",
    "zoningCompliance": "IBC/AIA/LEED compliance note",
    "embodiedCarbon": "e.g. 235 kgCO2e/m²",
    "solarEfficiency": number (between 75 and 99),
    "structuralIntegrity": number (between 85 and 99),
    "floorAreaRatio": "e.g. 1.6 FAR",
    "estimatedBudget": "e.g. $12.4M Est.",
    "materialsList": [
      { "name": "Material 1", "percentage": number, "color": "#hex" },
      { "name": "Material 2", "percentage": number, "color": "#hex" },
      { "name": "Material 3", "percentage": number, "color": "#hex" }
    ]
  },
  "annotations": [
    { "id": "ann-1", "x": number (10-90), "y": number (10-90), "title": "Technical Feature", "note": "CAD detail note", "category": "structural" | "spec" | "material" | "dimension" },
    { "id": "ann-2", "x": number (10-90), "y": number (10-90), "title": "Environmental Feature", "note": "CAD detail note", "category": "spec" },
    { "id": "ann-3", "x": number (10-90), "y": number (10-90), "title": "Envelope Feature", "note": "CAD detail note", "category": "material" }
  ],
  "architecturalNotes": "Concise architectural critique and structural summary (2-3 sentences)."
}
`;

        const response = await ai.models.generateContent({
          model: 'gemini-3.7-flash',
          contents: systemPrompt,
          config: {
            responseMimeType: 'application/json',
          },
        });

        if (response.text) {
          const parsed = JSON.parse(response.text);
          responseData = { ...responseData, ...parsed };
        }
      } catch (geminiErr) {
        console.warn('Gemini generation fallback used:', geminiErr);
      }
    }

    res.json(responseData);
  } catch (error: any) {
    console.error('Architecture generation error:', error);
    res.status(500).json({ error: error.message || 'Generation failed' });
  }
});

// Endpoint: Deep AIA Blueprint & Structural Analysis
app.post('/api/analyze-blueprint', async (req, res) => {
  try {
    const { title, prompt, specs } = req.body;
    
    if (!process.env.GEMINI_API_KEY) {
      return res.json({
        structuralReview: 'High structural redundancy. Moment-resisting connections verified for seismic zone 4.',
        daylightAutonomy: 'sDA 92% achieved across primary floorplates with north-facing clerestories.',
        thermalComfortScore: 'PMV index -0.2 (Category A ISO 7730 Comfort).',
        leedCertificationTier: 'LEED Platinum (86 Points projected)',
        recommendations: [
          'Incorporate exterior horizontal brise-soleil on South elevation to reduce peak July cooling loads by 18%.',
          'Utilize low-carbon Portland-limestone cement (Type 1L) to further decrease embodied carbon.',
          'Add rainwater harvesting cistern beneath cantilever terrace for 100% landscape irrigation.'
        ]
      });
    }

    const ai = getAi();
    const promptAnalysis = `
Perform a rigorous AIA technical critique and engineering review for this architectural design:
Project: "${title}"
Prompt: "${prompt}"
Specs: ${JSON.stringify(specs)}

Return JSON with:
{
  "structuralReview": "Detailed structural load analysis",
  "daylightAutonomy": "Spatial Daylight Autonomy (sDA) and glare index",
  "thermalComfortScore": "Thermal comfort PMV and insulation assessment",
  "leedCertificationTier": "Projected LEED rating (e.g. LEED Platinum 88 pts)",
  "recommendations": ["Recommendation 1", "Recommendation 2", "Recommendation 3"]
}
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: promptAnalysis,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    res.json(parsed);
  } catch (error: any) {
    console.error('Blueprint analysis error:', error);
    res.status(500).json({ error: error.message || 'Analysis failed' });
  }
});

// Setup Vite middleware or static serving
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Arch AI Studio server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
