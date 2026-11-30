/**
 * StickyRegion Registry (P11 Sticky Budget)
 *
 * Enforces the sticky element budget: at most two sticky elements may be
 * present simultaneously (Header top + optional MobileNav bottom or a single
 * task-decision action bar). Prevents stacking multiple sticky layers that
 * could obscure content or focus rings.
 */

export type StickySlot = 'top' | 'bottom';

export interface StickyRegionEntry {
  id: string;
  slot: StickySlot;
}

export const MAX_STICKY_REGIONS = 2;

export class StickyRegionRegistry {
  private regions: Map<string, StickyRegionEntry> = new Map();

  /**
   * Checks whether a sticky region can be registered without exceeding the budget
   * or conflicting with an occupied slot.
   */
  canRegister(id: string, slot: StickySlot): boolean {
    if (this.regions.has(id)) {
      return this.regions.get(id)?.slot === slot;
    }
    if (this.regions.size >= MAX_STICKY_REGIONS) {
      return false;
    }
    for (const entry of this.regions.values()) {
      if (entry.slot === slot) {
        return false;
      }
    }
    return true;
  }

  /**
   * Registers a sticky region in the given slot.
   * Returns true if registered (or already registered in the same slot),
   * false if rejected by the sticky budget or slot conflict.
   */
  register(id: string, slot: StickySlot): boolean {
    if (!this.canRegister(id, slot)) {
      return false;
    }
    this.regions.set(id, { id, slot });
    return true;
  }

  /**
   * Unregisters a sticky region by ID.
   */
  unregister(id: string): void {
    this.regions.delete(id);
  }

  /**
   * Returns all currently active sticky regions.
   */
  getActive(): StickyRegionEntry[] {
    return Array.from(this.regions.values());
  }

  /**
   * Returns the count of currently active sticky regions.
   */
  count(): number {
    return this.regions.size;
  }

  /**
   * Clears all registered sticky regions.
   */
  clear(): void {
    this.regions.clear();
  }
}

/**
 * Default shared StickyRegion registry instance consumed by PageShell and sticky components.
 */
export const stickyRegionRegistry = new StickyRegionRegistry();

export function registerStickyRegion(id: string, slot: StickySlot): boolean {
  return stickyRegionRegistry.register(id, slot);
}

export function unregisterStickyRegion(id: string): void {
  stickyRegionRegistry.unregister(id);
}

export function getActiveStickyRegions(): StickyRegionEntry[] {
  return stickyRegionRegistry.getActive();
}

export function clearStickyRegions(): void {
  stickyRegionRegistry.clear();
}
