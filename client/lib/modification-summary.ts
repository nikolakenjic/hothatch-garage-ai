import type {Modification, ModificationStatus} from '@/types/modification';

export type ModificationSummary = {
    totalModifications: number;
    totalRecordedCost: number;
    recordedCostCount: number;
    countsByStatus: Record<ModificationStatus, number>;
    costByStatus: Record<ModificationStatus, number>;
};

export function summarizeModifications(
    modifications: readonly Pick<Modification, 'status' | 'cost'>[],
): ModificationSummary {
    const summary: ModificationSummary = {
        totalModifications: modifications.length,
        totalRecordedCost: 0,
        recordedCostCount: 0,
        countsByStatus: {planned: 0, ordered: 0, installed: 0, removed: 0},
        costByStatus: {planned: 0, ordered: 0, installed: 0, removed: 0},
    };

    for (const modification of modifications) {
        summary.countsByStatus[modification.status] += 1;

        if (modification.cost != null) {
            summary.recordedCostCount += 1;
            summary.totalRecordedCost += modification.cost;
            summary.costByStatus[modification.status] += modification.cost;
        }
    }

    return summary;
}
