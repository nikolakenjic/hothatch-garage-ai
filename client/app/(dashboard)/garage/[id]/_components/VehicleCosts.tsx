import GlassPanel from '@/components/shared/GlassPanel';
import ModificationStatusBadge from '@/components/shared/ModificationStatusBadge';
import {formatEuro} from '@/lib/currency';
import {modificationStatuses} from '@/lib/modification-options';
import type {VehicleModificationSummary} from '@/lib/modification-summary';

export default function VehicleCosts({summary}: {summary: VehicleModificationSummary}) {
    return (
        <section aria-labelledby="vehicle-costs-title" className="min-w-0">
            <GlassPanel variant="solid" className="p-4 sm:p-5">
                <h2 id="vehicle-costs-title" className="section-title">Recorded costs</h2>
                <dl className="mt-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border-subtle pb-3">
                        <dt className="text-sm font-medium">Total recorded</dt>
                        <dd className="font-heading text-2xl font-semibold tabular-nums">
                            {summary.recordedCostCount ? formatEuro(summary.totalRecordedCost) : '—'}
                        </dd>
                    </div>
                    {modificationStatuses.map((status) => (
                        <div key={status} className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle py-2.5 last:border-0">
                            <dt><ModificationStatusBadge status={status} /></dt>
                            <dd className="text-sm font-medium tabular-nums">
                                {summary.recordedCostCountsByStatus[status] ? formatEuro(summary.costByStatus[status]) : '—'}
                            </dd>
                        </div>
                    ))}
                </dl>
                <p className="caption mt-2">
                    Costs entered for {summary.recordedCostCount} of {summary.totalModifications} modifications.
                    Totals include planned costs.
                </p>
            </GlassPanel>
        </section>
    );
}
