import { ReActAgent } from '@orka-js/agent';
import { OpenAIAdapter } from '@orka-js/openai';
import { config } from '../config/env.js';
import { designTools } from '../tools/design.tools.js';

const DESIGN_AGENT_SYSTEM_PROMPT = `You are an expert design agent. Create professional visual designs using the available tools.

Approach:
1. Analyze the request with analyze_prompt
2. Generate layout with generate_layout
3. Apply brand styling with apply_brand_style
4. Output final design as JSON

Be concise in your reasoning.`;

export class DesignAgentFactory {
  private static instance: ReActAgent | null = null;

  static create(): ReActAgent {
    if (this.instance) {
      return this.instance;
    }

    const llm = new OpenAIAdapter({
      apiKey: config.openai.apiKey,
      model: 'gpt-4-turbo-preview',
    });

    const agentConfig = {
      goal: 'Create beautiful, on-brand, editable visual designs collaboratively with users',
      tools: designTools,
      systemPrompt: DESIGN_AGENT_SYSTEM_PROMPT,
      maxSteps: 6,
      verbose: config.server.nodeEnv === 'development',
    };

    this.instance = new ReActAgent(agentConfig, llm);

    return this.instance;
  }

  static reset(): void {
    this.instance = null;
  }
}

export const designAgent = DesignAgentFactory.create();
