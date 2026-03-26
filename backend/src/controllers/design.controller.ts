import type { Context } from 'koa';
import { designService } from '../services/design.service.js';
import type { DesignRequest } from '../interfaces/design.interface.js';

export class DesignController {
  async createDesign(ctx: Context): Promise<void> {
    try {
      const request = ctx.request.body as DesignRequest;

      if (!request.prompt || !request.type) {
        ctx.status = 400;
        ctx.body = { error: 'Missing required fields: prompt and type' };
        return;
      }

      const design = await designService.createDesign(request);

      ctx.status = 201;
      ctx.body = { success: true, data: design };
    } catch (error) {
      ctx.status = 500;
      ctx.body = {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to create design',
      };
    }
  }

  async improveDesign(ctx: Context): Promise<void> {
    try {
      const { id } = ctx.params;
      const { feedback } = ctx.request.body as { feedback: string };

      if (!feedback) {
        ctx.status = 400;
        ctx.body = { error: 'Missing required field: feedback' };
        return;
      }

      const design = await designService.improveDesign(id, feedback);

      ctx.status = 200;
      ctx.body = { success: true, data: design };
    } catch (error) {
      ctx.status = 500;
      ctx.body = {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to improve design',
      };
    }
  }

  async getSuggestions(ctx: Context): Promise<void> {
    try {
      const { id } = ctx.params;

      const suggestions = await designService.getSuggestions(id);

      ctx.status = 200;
      ctx.body = { success: true, data: suggestions };
    } catch (error) {
      ctx.status = 500;
      ctx.body = {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to get suggestions',
      };
    }
  }

  async getDesign(ctx: Context): Promise<void> {
    try {
      const { id } = ctx.params;

      const design = await designService.getDesign(id);

      if (!design) {
        ctx.status = 404;
        ctx.body = { error: 'Design not found' };
        return;
      }

      ctx.status = 200;
      ctx.body = { success: true, data: design };
    } catch (error) {
      ctx.status = 500;
      ctx.body = {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to get design',
      };
    }
  }

  async getAllDesigns(ctx: Context): Promise<void> {
    try {
      const designs = await designService.getAllDesigns();

      ctx.status = 200;
      ctx.body = { success: true, data: designs };
    } catch (error) {
      ctx.status = 500;
      ctx.body = {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to get designs',
      };
    }
  }

  async deleteDesign(ctx: Context): Promise<void> {
    try {
      const { id } = ctx.params;

      await designService.deleteDesign(id);

      ctx.status = 200;
      ctx.body = { success: true, message: 'Design deleted' };
    } catch (error) {
      ctx.status = 500;
      ctx.body = {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to delete design',
      };
    }
  }
}

export const designController = new DesignController();
