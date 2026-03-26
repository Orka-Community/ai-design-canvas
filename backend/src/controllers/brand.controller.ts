import type { Context } from 'koa';
import { brandService } from '../services/brand.service.js';
import type { BrandAnalysisInput } from '../interfaces/design.interface.js';

export class BrandController {
  async analyzeBrand(ctx: Context): Promise<void> {
    try {
      const input = ctx.request.body as BrandAnalysisInput;

      if (!input.name) {
        ctx.status = 400;
        ctx.body = { error: 'Missing required field: name' };
        return;
      }

      const brand = await brandService.analyzeBrand(input);

      ctx.status = 201;
      ctx.body = { success: true, data: brand };
    } catch (error) {
      ctx.status = 500;
      ctx.body = {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to analyze brand',
      };
    }
  }

  async getBrand(ctx: Context): Promise<void> {
    try {
      const { id } = ctx.params;

      const brand = await brandService.getBrand(id);

      if (!brand) {
        ctx.status = 404;
        ctx.body = { error: 'Brand not found' };
        return;
      }

      ctx.status = 200;
      ctx.body = { success: true, data: brand };
    } catch (error) {
      ctx.status = 500;
      ctx.body = {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to get brand',
      };
    }
  }

  async getAllBrands(ctx: Context): Promise<void> {
    try {
      const brands = await brandService.getAllBrands();

      ctx.status = 200;
      ctx.body = { success: true, data: brands };
    } catch (error) {
      ctx.status = 500;
      ctx.body = {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to get brands',
      };
    }
  }

  async deleteBrand(ctx: Context): Promise<void> {
    try {
      const { id } = ctx.params;

      await brandService.deleteBrand(id);

      ctx.status = 200;
      ctx.body = { success: true, message: 'Brand deleted' };
    } catch (error) {
      ctx.status = 500;
      ctx.body = {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to delete brand',
      };
    }
  }
}

export const brandController = new BrandController();
