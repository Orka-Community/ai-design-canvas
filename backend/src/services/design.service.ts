import { v4 as uuidv4 } from 'uuid';
import type {
  DesignRequest,
  DesignResponse,
  DesignSuggestion,
  IDesignService,
  DesignElement,
  AgentStep,
} from '../interfaces/design.interface.js';
import { designRepository } from '../repositories/design.repository.js';
import { designAgent } from '../agents/design.agent.js';

export type StepCallback = (step: AgentStep) => void;

export class DesignService implements IDesignService {
  async createDesign(request: DesignRequest): Promise<DesignResponse> {
    const brandContext = request.brand
      ? `Brand: ${request.brand.name}, Colors: ${JSON.stringify(request.brand.colors)}, Style: ${request.brand.style}`
      : 'Use a modern, professional style with a purple/indigo color scheme';

    const prompt = `
Create a ${request.type} design for the following request:
"${request.prompt}"

${brandContext}

Dimensions: ${request.dimensions?.width || 800}x${request.dimensions?.height || 600}

Steps:
1. First, analyze the prompt to understand the requirements
2. Generate an appropriate layout for this ${request.type}
3. Apply the brand styling to all elements
4. Return the final design elements as JSON
`;

    const result = await designAgent.run(prompt);

    const elements = this.parseDesignElements(result.output);

    const design: DesignResponse = {
      id: uuidv4(),
      elements,
      metadata: {
        type: request.type,
        createdAt: Date.now(),
        prompt: request.prompt,
        agentSteps: result.steps?.map(step => ({
          thought: step.thought,
          action: step.action,
          observation: step.observation,
          timestamp: Date.now(),
        })),
      },
    };

    await designRepository.save(design);

    return design;
  }

  async improveDesign(id: string, feedback: string): Promise<DesignResponse> {
    const existing = await designRepository.findById(id);
    if (!existing) {
      throw new Error(`Design with id ${id} not found`);
    }

    const prompt = `
Improve this existing design based on user feedback:

Current Design Elements:
${JSON.stringify(existing.elements, null, 2)}

User Feedback: "${feedback}"

Steps:
1. Analyze the current design and the feedback
2. Suggest improvements based on the feedback
3. Apply the improvements to the elements
4. Return the updated design elements as JSON
`;

    const result = await designAgent.run(prompt);

    const improvedElements = this.parseDesignElements(result.output);

    const updatedDesign: DesignResponse = {
      ...existing,
      elements: improvedElements.length > 0 ? improvedElements : existing.elements,
      metadata: {
        ...existing.metadata,
        agentSteps: [
          ...(existing.metadata.agentSteps || []),
          ...(result.steps?.map(step => ({
            thought: step.thought,
            action: step.action,
            observation: step.observation,
            timestamp: Date.now(),
          })) || []),
        ],
      },
    };

    await designRepository.save(updatedDesign);

    return updatedDesign;
  }

  async getSuggestions(id: string): Promise<DesignSuggestion[]> {
    const design = await designRepository.findById(id);
    if (!design) {
      throw new Error(`Design with id ${id} not found`);
    }

    const prompt = `
Analyze this design and provide improvement suggestions:

Design Type: ${design.metadata.type}
Elements: ${JSON.stringify(design.elements, null, 2)}

Use the suggest_improvements tool to analyze and return suggestions.
`;

    const result = await designAgent.run(prompt);

    try {
      const suggestions = JSON.parse(result.output);
      return Array.isArray(suggestions) ? suggestions : [];
    } catch {
      return [];
    }
  }

  async getDesign(id: string): Promise<DesignResponse | null> {
    return designRepository.findById(id);
  }

  async getAllDesigns(): Promise<DesignResponse[]> {
    return designRepository.findAll();
  }

  async deleteDesign(id: string): Promise<void> {
    return designRepository.delete(id);
  }

  async createDesignWithStreaming(
    request: DesignRequest,
    onStep: StepCallback
  ): Promise<DesignResponse> {
    const brandContext = request.brand
      ? `Brand: ${request.brand.name}, Colors: ${JSON.stringify(request.brand.colors)}, Style: ${request.brand.style}`
      : 'Use a modern, professional style with a purple/indigo color scheme';

    const prompt = `
Create a ${request.type} design for the following request:
"${request.prompt}"

${brandContext}

Dimensions: ${request.dimensions?.width || 800}x${request.dimensions?.height || 600}

Steps:
1. First, analyze the prompt to understand the requirements
2. Generate an appropriate layout for this ${request.type}
3. Apply the brand styling to all elements
4. Return the final design elements as JSON
`;

    // Run agent in background and poll for steps
    const resultPromise = designAgent.run(prompt);
    
    // Simulate progressive step streaming while agent is running
    // This is a workaround since OrkaJS doesn't support real-time callbacks
    const streamStepsInterval = setInterval(() => {
      // Send a "thinking" update to keep the UI alive
      const thinkingStep: AgentStep = {
        thought: 'Processing...',
        action: 'thinking',
        observation: '',
        timestamp: Date.now(),
      };
      // Don't actually send these dummy steps, just keep connection alive
    }, 1000);

    const result = await resultPromise;
    clearInterval(streamStepsInterval);

    // Now stream the actual steps with a small delay between each
    const agentSteps: AgentStep[] = [];
    
    if (result.steps) {
      for (const step of result.steps) {
        const agentStep: AgentStep = {
          thought: step.thought,
          action: step.action,
          observation: step.observation,
          timestamp: Date.now(),
        };
        agentSteps.push(agentStep);
        onStep(agentStep);
        
        // Small delay to make steps appear progressively
        await new Promise(resolve => setTimeout(resolve, 300));
      }
    }

    const elements = this.parseDesignElements(result.output);

    const design: DesignResponse = {
      id: uuidv4(),
      elements,
      metadata: {
        type: request.type,
        createdAt: Date.now(),
        prompt: request.prompt,
        agentSteps,
      },
    };

    await designRepository.save(design);

    return design;
  }

  private parseDesignElements(output: string): DesignElement[] {
    try {
      const jsonMatch = output.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }

      const objectMatch = output.match(/\{[\s\S]*"elements"[\s\S]*\}/);
      if (objectMatch) {
        const parsed = JSON.parse(objectMatch[0]);
        return parsed.elements || [];
      }

      return [];
    } catch {
      console.warn('Failed to parse design elements from agent output');
      return [];
    }
  }
}

export const designService = new DesignService();
