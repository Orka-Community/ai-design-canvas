import { v4 as uuidv4 } from 'uuid';
import type {
  BrandProfile,
  BrandAnalysisInput,
  IBrandService,
} from '../interfaces/design.interface.js';
import { brandRepository } from '../repositories/brand.repository.js';
import { designAgent } from '../agents/design.agent.js';

export class BrandService implements IBrandService {
  async analyzeBrand(input: BrandAnalysisInput): Promise<BrandProfile> {
    const prompt = `
Analyze this brand and create a comprehensive brand profile:

Brand Name: ${input.name}
${input.website ? `Website: ${input.website}` : ''}
${input.description ? `Description: ${input.description}` : ''}
${input.industry ? `Industry: ${input.industry}` : ''}
${input.existingColors?.length ? `Existing Colors: ${input.existingColors.join(', ')}` : ''}

Create a brand profile with:
1. Primary, secondary, and accent colors that work well together
2. Background and text colors for good contrast
3. Typography recommendations (heading and body fonts)
4. Overall style classification (modern, classic, minimal, bold, playful)

Return the result as a JSON object with this structure:
{
  "colors": { "primary": "#hex", "secondary": "#hex", "accent": "#hex", "background": "#hex", "text": "#hex" },
  "typography": { "headingFont": "FontName", "bodyFont": "FontName" },
  "style": "modern|classic|minimal|bold|playful"
}
`;

    const result = await designAgent.run(prompt);

    const brandProfile = this.parseBrandProfile(result.output, input);

    await brandRepository.save(brandProfile);

    return brandProfile;
  }

  async saveBrand(brand: BrandProfile): Promise<void> {
    await brandRepository.save(brand);
  }

  async getBrand(id: string): Promise<BrandProfile | null> {
    return brandRepository.findById(id);
  }

  async getAllBrands(): Promise<BrandProfile[]> {
    return brandRepository.findAll();
  }

  async deleteBrand(id: string): Promise<void> {
    return brandRepository.delete(id);
  }

  private parseBrandProfile(output: string, input: BrandAnalysisInput): BrandProfile {
    try {
      const jsonMatch = output.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          id: uuidv4(),
          name: input.name,
          colors: parsed.colors || this.getDefaultColors(),
          typography: parsed.typography || this.getDefaultTypography(),
          style: parsed.style || 'modern',
          industry: input.industry,
          description: input.description,
        };
      }
    } catch {
      console.warn('Failed to parse brand profile, using defaults');
    }

    return {
      id: uuidv4(),
      name: input.name,
      colors: this.getDefaultColors(),
      typography: this.getDefaultTypography(),
      style: 'modern',
      industry: input.industry,
      description: input.description,
    };
  }

  private getDefaultColors() {
    return {
      primary: '#6366f1',
      secondary: '#8b5cf6',
      accent: '#ec4899',
      background: '#ffffff',
      text: '#1f2937',
    };
  }

  private getDefaultTypography() {
    return {
      headingFont: 'Inter',
      bodyFont: 'Inter',
    };
  }
}

export const brandService = new BrandService();
