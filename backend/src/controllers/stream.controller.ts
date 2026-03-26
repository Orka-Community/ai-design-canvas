import type { Context } from 'koa';
import { designService } from '../services/design.service.js';
import type { DesignRequest, AgentStep } from '../interfaces/design.interface.js';

export class StreamController {
  async streamDesign(ctx: Context): Promise<void> {
    const request = ctx.request.body as DesignRequest;

    if (!request.prompt || !request.type) {
      ctx.status = 400;
      ctx.body = { error: 'Missing required fields: prompt and type' };
      return;
    }

    ctx.set({
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
      'X-Accel-Buffering': 'no',
    });

    ctx.status = 200;
    ctx.respond = false;

    const res = ctx.res;

    const sendEvent = (event: string, data: unknown) => {
      res.write(`event: ${event}\n`);
      res.write(`data: ${JSON.stringify(data)}\n\n`);
    };

    try {
      sendEvent('start', { message: 'Starting design generation...' });

      const design = await designService.createDesignWithStreaming(
        request,
        (step: AgentStep) => {
          sendEvent('step', step);
        }
      );

      sendEvent('complete', { design });
      sendEvent('done', { success: true });
    } catch (error) {
      sendEvent('error', { 
        message: error instanceof Error ? error.message : 'Failed to create design' 
      });
    } finally {
      res.end();
    }
  }
}

export const streamController = new StreamController();
