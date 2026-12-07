import {CarFront, CircleDollarSign, Wrench} from 'lucide-react';

import GlassPanel from '@/components/shared/GlassPanel';
import {formatEuro} from '@/lib/currency';
import {modificationStatuses, modificationStatusLabels} from '@/lib/modification-options';
import type {ModificationSummary} from '@/lib/modification-summary';

type DashboardSummaryProps = {
    carsCount: number;
    summary: ModificationSummary;
};

export default function DashboardSummary({carsCount, summary}: DashboardSummaryProps) {
    const stats = [
        {label: 'Vehicles', value: carsCount, description: 'In your personal garage', icon: CarFront},
        {label: 'Modifications', value: summary.totalModifications, description: 'Across all build statuses', icon: Wrench},
        {label: 'Recorded cost', value: formatEuro(summary.totalRecordedCost), description: `${summary.recordedCostCount} ${summary.recordedCostCount === 1 ? 'modification' : 'modifications'} with a recorded cost`, icon: CircleDollarSign},
    ];

    return (
        <section aria-labelledby="garage-summary-title" className="space-y-5">
            <h2 id="garage-summary-title" className="sr-only">Garage summary</h2>
            <dl className="grid gap-4 sm:grid-cols-3">
                {stats.map(({label, value, description, icon: Icon}) => (
                    <GlassPanel key={label} variant="solid" padding="lg">
                        <dt className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Icon className="size-4 shrink-0" aria-hidden="true" />
                            {label}
                        </dt>
                        <dd className="mt-3">
                            <span className="block break-words font-heading text-3xl font-bold tracking-tight text-foreground">
                                {value}
                            </span>
                            <span className="mt-2 block text-xs text-muted-foreground">{description}</span>
                        </dd>
                    </GlassPanel>
                ))}
            </dl>

            <GlassPanel variant="solid">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <h3 className="card-title">Build progress</h3>
                    <p className="text-xs text-muted-foreground">Recorded costs grouped by status, not payments.</p>
                </div>
                <dl className="mt-5 grid grid-cols-2 gap-5 sm:grid-cols-4">
                    {modificationStatuses.map((status) => (
                        <div key={status} className="min-w-0 border-l-2 border-primary/30 pl-4">
                            <dt className="text-sm text-muted-foreground">{modificationStatusLabels[status]}</dt>
                            <dd className="mt-1 text-xl font-semibold text-foreground">
                                {summary.countsByStatus[status]}
                            </dd>
                            <dd className="mt-1 break-words text-xs text-muted-foreground">
                                {formatEuro(summary.costByStatus[status])}
                            </dd>
                        </div>
                    ))}
                </dl>
            </GlassPanel>
        </section>
    );
}
