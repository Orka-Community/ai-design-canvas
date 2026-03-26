import type { Tool } from '@orka-js/agent';
import type { DesignElement, BrandProfile, DesignType } from '../interfaces/design.interface.js';
import {
  extractMainTopic,
  suggestElements,
  detectColorMood,
  suggestLayout,
  extractSections,
  getDefaultBrand,
  getColorHex,
  generateLayoutElements,
  applyBrandToElement,
  analyzeAndSuggest,
  generateTextContent,
  parseJsonSafe,
} from '../utils/design.utils.js';

export const analyzePromptTool: Tool = {
  name: 'analyze_prompt',
  description: 'Analyze the user prompt to understand design requirements, extract key elements, colors, and style preferences',
  parameters: [
    { name: 'prompt', type: 'string', description: 'The user design prompt', required: true },
    { name: 'designType', type: 'string', description: 'Type of design (slides, social, document, etc.)', required: true },
  ],
  execute: async (input) => {
    const prompt = input.prompt as string;
    const designType = input.designType as DesignType;

    const analysis = {
      mainTopic: extractMainTopic(prompt),
      suggestedElements: suggestElements(designType),
      colorMood: detectColorMood(prompt),
      layoutStyle: suggestLayout(designType),
      contentSections: extractSections(prompt),
    };

    return { output: JSON.stringify(analysis, null, 2) };
  },
};

export const generateLayoutTool: Tool = {
  name: 'generate_layout',
  description: 'Generate a canvas layout structure based on design type and requirements',
  parameters: [
    { name: 'designType', type: 'string', description: 'Type of design', required: true },
    { name: 'sections', type: 'string', description: 'Comma-separated list of sections (e.g., "header,content,footer")', required: true },
    { name: 'brandColors', type: 'string', description: 'Comma-separated brand colors (e.g., "purple,indigo")', required: false },
    { name: 'brandStyle', type: 'string', description: 'Brand style (modern, classic, minimal, bold, playful)', required: false },
  ],
  execute: async (input) => {
    const designType = input.designType as DesignType;
    
    // Parse sections - handle both array and comma-separated string
    let sections: string[] = [];
    const sectionsInput = input.sections as string;
    if (sectionsInput) {
      try {
        sections = JSON.parse(sectionsInput);
      } catch {
        // If not valid JSON, treat as comma-separated
        sections = sectionsInput.split(',').map(s => s.trim()).filter(Boolean);
      }
    }
    
    // Build brand from simple inputs
    const brand = getDefaultBrand();
    if (input.brandColors) {
      const colors = (input.brandColors as string).split(',').map(c => c.trim());
      if (colors[0]) brand.colors.primary = getColorHex(colors[0]);
      if (colors[1]) brand.colors.secondary = getColorHex(colors[1]);
    }
    if (input.brandStyle) {
      brand.style = input.brandStyle as BrandProfile['style'];
    }

    const elements = generateLayoutElements(designType, sections, brand);

    return { output: JSON.stringify(elements, null, 2) };
  },
};

export const applyBrandStyleTool: Tool = {
  name: 'apply_brand_style',
  description: 'Apply brand colors and typography to design elements. Returns styled elements.',
  parameters: [
    { name: 'elements', type: 'string', description: 'JSON array of design elements', required: true },
    { name: 'primaryColor', type: 'string', description: 'Primary brand color (e.g., "purple" or "#8b5cf6")', required: false },
    { name: 'secondaryColor', type: 'string', description: 'Secondary brand color', required: false },
    { name: 'style', type: 'string', description: 'Brand style (modern, classic, minimal, bold, playful)', required: false },
  ],
  execute: async (input) => {
    // Parse elements - handle both string and object
    const elements = parseJsonSafe<DesignElement[]>(input.elements, []);
    
    // Build brand from simple inputs
    const brand = getDefaultBrand();
    if (input.primaryColor) {
      brand.colors.primary = getColorHex(input.primaryColor as string);
    }
    if (input.secondaryColor) {
      brand.colors.secondary = getColorHex(input.secondaryColor as string);
    }
    if (input.style) {
      brand.style = input.style as BrandProfile['style'];
    }

    const styledElements = elements.map(el => applyBrandToElement(el, brand));

    return { output: JSON.stringify(styledElements, null, 2) };
  },
};

export const suggestImprovementsTool: Tool = {
  name: 'suggest_improvements',
  description: 'Analyze current design and suggest improvements based on design principles',
  parameters: [
    { name: 'elements', type: 'string', description: 'JSON array of current design elements', required: true },
    { name: 'designType', type: 'string', description: 'Type of design', required: true },
  ],
  execute: async (input) => {
    const elements = parseJsonSafe<DesignElement[]>(input.elements, []);
    const designType = input.designType as DesignType;

    const suggestions = analyzeAndSuggest(elements, designType);

    return { output: JSON.stringify(suggestions, null, 2) };
  },
};

export const generateContentTool: Tool = {
  name: 'generate_content',
  description: 'Generate text content for design elements based on the prompt',
  parameters: [
    { name: 'elementType', type: 'string', description: 'Type of element (heading, subheading, body, cta)', required: true },
    { name: 'context', type: 'string', description: 'Context or topic for the content', required: true },
    { name: 'tone', type: 'string', description: 'Tone of voice (professional, casual, bold, minimal)', required: false },
  ],
  execute: async (input) => {
    const elementType = input.elementType as string;
    const context = input.context as string;
    const tone = (input.tone as string) || 'professional';

    const content = generateTextContent(elementType, context, tone);

    return { output: content };
  },
};

export const designTools = [
  analyzePromptTool,
  generateLayoutTool,
  applyBrandStyleTool,
  suggestImprovementsTool,
  generateContentTool,
];
