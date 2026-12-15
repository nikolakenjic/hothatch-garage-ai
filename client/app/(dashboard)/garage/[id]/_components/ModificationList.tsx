import {CircleDollarSign, PackageOpen, Wrench} from 'lucide-react';

import DeleteModificationButton from '@/app/(dashboard)/garage/_components/forms/DeleteModificationButton';
import EditModificationButton from '@/app/(dashboard)/garage/_components/forms/EditModificationButton';
import GlassPanel from '@/components/shared/GlassPanel';
import {formatEuro} from '@/lib/currency';
import type {ModificationSummary} from '@/lib/modification-summary';
import {
    modificationCategoryLabels,
    modificationStatuses,
    modificationStatusLabels,
} from '@/lib/modification-options';
import type {Modification, ModificationStatus} from '@/types/modification';

type ModificationListProps = {
    modifications: Modification[];
    summary: ModificationSummary;
};

const statusStyles: Record<ModificationStatus, string> = {
    planned: 'border-primary/25 bg-primary/10 text-primary',
    ordered: 'border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-300',
    installed: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300',
    removed: 'border-border bg-muted/50 text-muted-foreground',
};

export default function ModificationList({
    modifications,
    summary,
}: ModificationListProps) {

    return (
        <GlassPanel padding="none" className="overflow-hidden">
            <div className="border-b border-border p-6 md:p-8">
                <div className="flex items-start gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-muted/50">
                        <Wrench className="size-5 text-muted-foreground" aria-hidden="true" />
                    </div>
                    <div>
                        <h2 className="text-xl font-semibold tracking-tight text-foreground">
                            Modifications
                        </h2>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Track upgrades from planning through installation and removal.
                        </p>
                    </div>
                </div>

                {modifications.length > 0 ? (
                    <dl className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {modificationStatuses.map((status) => (
                            <div key={status} className="flex items-center justify-between gap-2 rounded-lg bg-muted/40 px-3 py-2">
                                <dt className="text-xs text-muted-foreground">
                                    {modificationStatusLabels[status]}
                                </dt>
                                <dd className="text-sm font-semibold text-foreground">
                                    {summary.countsByStatus[status]}
                                </dd>
                            </div>
                        ))}
                    </dl>
                ) : null}
            </div>

            {modifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center px-6 py-14 text-center md:px-8">
                    <div className="flex size-12 items-center justify-center rounded-2xl border border-border bg-muted/50">
                        <PackageOpen className="size-5 text-muted-foreground" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-foreground">
                        No modifications yet
                    </h3>
                    <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
                        Start documenting upgrades and track their progress here.
                    </p>
                </div>
            ) : (
                <>
                    <div className="space-y-3 p-6 md:p-8">
                        {modifications.map((modification) => (
                            <ModificationCard
                                key={modification._id}
                                modification={modification}
                            />
                        ))}
                    </div>

                    <div className="space-y-4 border-t border-border bg-muted/20 px-6 py-5 md:px-8">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex items-center gap-3">
                                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background/60">
                                    <CircleDollarSign className="size-4 text-muted-foreground" aria-hidden="true" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-foreground">
                                        Recorded cost
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        Costs entered for {summary.recordedCostCount} of {summary.totalModifications} modifications.
                                    </p>
                                </div>
                            </div>
                            <p className="text-2xl font-semibold tracking-tight text-foreground">
                                {formatEuro(summary.totalRecordedCost)}
                            </p>
                        </div>

                        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                            {modificationStatuses.map((status) => (
                                <div key={status} className="min-w-0 rounded-lg border border-border bg-background/60 px-3 py-2">
                                    <dt className="text-xs text-muted-foreground">
                                        {modificationStatusLabels[status]}
                                    </dt>
                                    <dd className="mt-1 break-words text-sm font-semibold text-foreground">
                                        {formatEuro(summary.costByStatus[status])}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                        <p className="text-xs text-muted-foreground">
                            Includes recorded amounts across all statuses. Planned costs are not money already spent.
                        </p>
                    </div>
                </>
            )}
        </GlassPanel>
    );
}

type ModificationCardProps = {
    modification: Modification;
};

function ModificationCard({modification}: ModificationCardProps) {
    return (
        <div className="flex flex-col gap-4 rounded-xl border border-border bg-background/60 p-4 transition-colors hover:bg-muted/30 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                    <p className="break-words text-sm font-semibold text-foreground">
                        {modification.title}
                    </p>
                    <span className="inline-flex rounded-full border border-border bg-muted/50 px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                        {modificationCategoryLabels[modification.category]}
                    </span>
                    <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusStyles[modification.status]}`}>
                        {modificationStatusLabels[modification.status]}
                    </span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                    {modification.cost != null
                        ? formatEuro(modification.cost)
                        : 'Cost not recorded'}
                </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
                <EditModificationButton mod={modification} />
                <DeleteModificationButton modId={modification._id} title={modification.title} />
            </div>
        </div>
    );
}
