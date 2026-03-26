import type { DesignResponse, IDesignRepository } from '../interfaces/design.interface.js';

export class InMemoryDesignRepository implements IDesignRepository {
  private designs: Map<string, DesignResponse> = new Map();

  async save(design: DesignResponse): Promise<void> {
    this.designs.set(design.id, design);
  }

  async findById(id: string): Promise<DesignResponse | null> {
    return this.designs.get(id) || null;
  }

  async findAll(): Promise<DesignResponse[]> {
    return Array.from(this.designs.values());
  }

  async delete(id: string): Promise<void> {
    this.designs.delete(id);
  }

  async update(id: string, updates: Partial<DesignResponse>): Promise<DesignResponse | null> {
    const existing = this.designs.get(id);
    if (!existing) return null;

    const updated = { ...existing, ...updates };
    this.designs.set(id, updated);
    return updated;
  }
}

export const designRepository = new InMemoryDesignRepository();
