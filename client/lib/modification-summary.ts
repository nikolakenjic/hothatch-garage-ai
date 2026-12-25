import type {Modification, ModificationStatus} from '@/types/modification';

export type ModificationSummary = {
    totalModifications: number;
    totalRecordedCost: number;
    recordedCostCount: number;
    countsByStatus: Record<ModificationStatus, number>;
    costByStatus: Record<ModificationStatus, number>;
};

export type VehicleModificationSummary = ModificationSummary & {
    recordedCostCountsByStatus: Record<ModificationStatus, number>;
};

export function summarizeModifications(
    modifications: readonly Pick<Modification, 'status' | 'cost'>[],
): VehicleModificationSummary {
    const summary: VehicleModificationSummary = {
        totalModifications: modifications.length,
        totalRecordedCost: 0,
        recordedCostCount: 0,
        countsByStatus: {planned: 0, ordered: 0, installed: 0, removed: 0},
        costByStatus: {planned: 0, ordered: 0, installed: 0, removed: 0},
        recordedCostCountsByStatus: {planned: 0, ordered: 0, installed: 0, removed: 0},
    };

    for (const modification of modifications) {
        const {status, cost} = modification;
        summary.countsByStatus[status] += 1;

        if (cost != null) {
            summary.recordedCostCount += 1;
            summary.totalRecordedCost += cost;
            summary.costByStatus[status] += cost;
            summary.recordedCostCountsByStatus[status] += 1;
        }
    }

    return summary;
}
