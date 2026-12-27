import {CarFront, CircleDollarSign, Wrench} from 'lucide-react';

import GlassPanel from '@/components/shared/GlassPanel';
import ModificationStatusBadge from '@/components/shared/ModificationStatusBadge';
import {formatEuro} from '@/lib/currency';
import {modificationStatuses} from '@/lib/modification-options';
import type {ModificationSummary} from '@/lib/modification-summary';
import type {ModificationStatus} from '@/types/modification';

type DashboardSummaryProps = {
    carsCount: number;
    summary: ModificationSummary;
};

const progressColors: Record<ModificationStatus, string> = {
    planned: 'bg-primary',
    ordered: 'bg-status-ordered-border',
    installed: 'bg-status-installed-border',
    removed: 'bg-muted-foreground/55',
};

export default function DashboardSummary({carsCount, summary}: DashboardSummaryProps) {
    const stats = [
        {label: 'Vehicles', value: carsCount, description: 'In your garage', icon: CarFront},
        {
            label: 'Modifications',
            value: summary.totalModifications,
            description: 'Across all statuses',
            icon: Wrench,
        },
        {
            label: 'Recorded cost',
            value: summary.recordedCostCount > 0 ? formatEuro(summary.totalRecordedCost) : '—',
            description: summary.recordedCostCount > 0
                ? `Recorded for ${summary.recordedCostCount} of ${summary.totalModifications} modifications`
                : 'No costs recorded yet',
            icon: CircleDollarSign,
        },
    ];

    return (
        <section aria-label="Garage summary">
            <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
                {stats.map(({label, value, description, icon: Icon}, index) => (
                    <GlassPanel
                        key={label}
                        variant="solid"
                        padding="none"
                        className={`min-w-0 p-4 sm:px-6 sm:py-5 ${index === 2 ? 'col-span-2 sm:col-span-1' : ''}`}
                    >
                        <dt className="flex items-start gap-2 text-sm font-medium text-muted-foreground">
                            <Icon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                            {label}
                        </dt>
                        <dd className="mt-2">
                            <span className="block font-heading text-2xl leading-none font-semibold tabular-nums [overflow-wrap:anywhere] sm:text-3xl">
                                {value}
                            </span>
                            <span className="caption mt-2 block">{description}</span>
                        </dd>
                    </GlassPanel>
                ))}
            </dl>
        </section>
    );
}

export function DashboardBuildProgress({summary}: {summary: ModificationSummary}) {
    return (
        <section aria-labelledby="build-progress-title" className="min-w-0">
            <GlassPanel variant="solid" padding="none" className="h-full px-4 py-5 sm:px-6">
                <h2 id="build-progress-title" className="section-title">Build progress</h2>
                {summary.totalModifications > 0 ? (
                    <div aria-hidden="true" className="mt-4 flex h-2 gap-0.5 overflow-hidden rounded-full bg-muted">
                        {modificationStatuses.map((status) =>
                            summary.countsByStatus[status] > 0 ? (
                                <span
                                    key={status}
                                    className={progressColors[status]}
                                    style={{flexGrow: summary.countsByStatus[status]}}
                                />
                            ) : null,
                        )}
                    </div>
                ) : (
                    <p className="body-text mt-3">Your build progress will appear here once you add a modification.</p>
                )}
                <dl className="mt-4 divide-y divide-border-subtle">
                    {modificationStatuses.map((status) => (
                        <div key={status} className="grid grid-cols-[1fr_auto_auto] items-center gap-3 py-2 text-sm">
                            <dt className="min-w-0"><ModificationStatusBadge status={status} /></dt>
                            <dd className="min-w-6 text-right font-semibold tabular-nums">
                                {summary.countsByStatus[status]}
                                <span className="sr-only"> modifications</span>
                            </dd>
                            <dd className="min-w-14 text-right tabular-nums text-muted-foreground">
                                {summary.recordedCostCount > 0 && summary.countsByStatus[status] > 0
                                    ? formatEuro(summary.costByStatus[status])
                                    : '—'}
                            </dd>
                        </div>
                    ))}
                </dl>
                {summary.recordedCostCount > 0 ? (
                    <p className="caption mt-2">Recorded totals include planned costs.</p>
                ) : null}
            </GlassPanel>
        </section>
    );
}
