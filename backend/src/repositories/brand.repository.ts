import type { BrandProfile } from '../interfaces/design.interface.js';

export class InMemoryBrandRepository {
  private brands: Map<string, BrandProfile> = new Map();

  async save(brand: BrandProfile): Promise<void> {
    this.brands.set(brand.id, brand);
  }

  async findById(id: string): Promise<BrandProfile | null> {
    return this.brands.get(id) || null;
  }

  async findAll(): Promise<BrandProfile[]> {
    return Array.from(this.brands.values());
  }

  async delete(id: string): Promise<void> {
    this.brands.delete(id);
  }
}

export const brandRepository = new InMemoryBrandRepository();
