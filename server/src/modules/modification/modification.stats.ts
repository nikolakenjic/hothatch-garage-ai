import type {Types} from 'mongoose';

import {Modification, type ModificationStatus} from './modification.model';

export type ModificationStats = {
    totalModifications: number;
    totalRecordedCost: number;
    recordedCostCount: number;
    countsByStatus: Record<ModificationStatus, number>;
    costByStatus: Record<ModificationStatus, number>;
};

type AggregatedStats = Pick<
    ModificationStats,
    'totalModifications' | 'totalRecordedCost' | 'recordedCostCount'
> & Record<`${ModificationStatus}Count` | `${ModificationStatus}Cost`, number>;

const countStatus = (status: ModificationStatus) => ({
    $sum: {$cond: [{$eq: ['$status', status]}, 1, 0]},
});

const sumStatusCost = (status: ModificationStatus) => ({
    $sum: {
        $cond: [{$eq: ['$status', status]}, {$ifNull: ['$cost', 0]}, 0],
    },
});

export const getModificationStatsForCars = async (
    carIds: Types.ObjectId[],
): Promise<ModificationStats> => {
    let stats: AggregatedStats | undefined;

    if (carIds.length > 0) {
        [stats] = await Modification.aggregate<AggregatedStats>([
            {$match: {car: {$in: carIds}}},
            {
                $group: {
                    _id: null,
                    totalModifications: {$sum: 1},
                    totalRecordedCost: {$sum: {$ifNull: ['$cost', 0]}},
                    recordedCostCount: {
                        $sum: {$cond: [{$isNumber: '$cost'}, 1, 0]},
                    },
                    plannedCount: countStatus('planned'),
                    orderedCount: countStatus('ordered'),
                    installedCount: countStatus('installed'),
                    removedCount: countStatus('removed'),
                    plannedCost: sumStatusCost('planned'),
                    orderedCost: sumStatusCost('ordered'),
                    installedCost: sumStatusCost('installed'),
                    removedCost: sumStatusCost('removed'),
                },
            },
        ]);
    }

    return {
        totalModifications: stats?.totalModifications ?? 0,
        totalRecordedCost: stats?.totalRecordedCost ?? 0,
        recordedCostCount: stats?.recordedCostCount ?? 0,
        countsByStatus: {
            planned: stats?.plannedCount ?? 0,
            ordered: stats?.orderedCount ?? 0,
            installed: stats?.installedCount ?? 0,
            removed: stats?.removedCount ?? 0,
        },
        costByStatus: {
            planned: stats?.plannedCost ?? 0,
            ordered: stats?.orderedCost ?? 0,
            installed: stats?.installedCost ?? 0,
            removed: stats?.removedCost ?? 0,
        },
    };
};

export type CarModificationStats = Pick<
    ModificationStats,
    'totalModifications' | 'totalRecordedCost' | 'recordedCostCount'
>;

export async function getPerCarModificationStats(
    carIds: Types.ObjectId[],
): Promise<Map<string, CarModificationStats>> {
    if (carIds.length === 0) return new Map();

    const rows = await Modification.aggregate<CarModificationStats & {_id: Types.ObjectId}>([
        {$match: {car: {$in: carIds}}},
        {
            $group: {
                _id: '$car',
                totalModifications: {$sum: 1},
                totalRecordedCost: {$sum: '$cost'},
                recordedCostCount: {$sum: {$cond: [{$isNumber: '$cost'}, 1, 0]}},
            },
        },
    ]);

    return new Map(rows.map(({_id, ...stats}) => [_id.toString(), stats]));
}
