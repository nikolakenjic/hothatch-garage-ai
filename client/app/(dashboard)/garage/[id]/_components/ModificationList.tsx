import {Wrench} from 'lucide-react';

import AddModificationButton from '@/app/(dashboard)/garage/_components/forms/AddModificationButton';
import DeleteModificationButton from '@/app/(dashboard)/garage/_components/forms/DeleteModificationButton';
import EditModificationButton from '@/app/(dashboard)/garage/_components/forms/EditModificationButton';
import GlassPanel from '@/components/shared/GlassPanel';
import ModificationStatusBadge from '@/components/shared/ModificationStatusBadge';
import EmptyState from '@/components/states/EmptyState';
import {Badge} from '@/components/ui/badge';
import {formatEuro} from '@/lib/currency';
import {modificationCategoryLabels} from '@/lib/modification-options';
import type {Modification, ModificationStatus} from '@/types/modification';

const displayOrder: readonly ModificationStatus[] = ['installed', 'ordered', 'planned', 'removed'];

export default function ModificationList({carId, modifications}: {
    carId: string;
    modifications: Modification[];
}) {
    const groups = displayOrder
        .map((status) => ({status, items: modifications.filter((item) => item.status === status)}))
        .filter(({items}) => items.length > 0);

    return (
        <section aria-labelledby="vehicle-modifications-title" className="min-w-0">
            <GlassPanel variant="solid" padding="none" className="overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle px-4 py-4 sm:px-5">
                    <div className="min-w-0">
                        <h2 id="vehicle-modifications-title" className="section-title">Modifications</h2>
                        <p className="caption mt-0.5">{modifications.length} recorded</p>
                    </div>
                    <AddModificationButton carId={carId} />
                </div>

                <div className="space-y-5 p-4 sm:p-5">
                    {groups.length === 0 ? (
                        <EmptyState
                            title="No modifications yet"
                            description="Add an upgrade to track its status and cost."
                            icon={<Wrench className="size-5" aria-hidden="true" />}
                        />
                    ) : groups.map(({status, items}) => (
                        <section key={status} aria-labelledby={`modifications-${status}`}>
                            <h3 id={`modifications-${status}`} className="mb-2 flex items-center gap-2">
                                <ModificationStatusBadge status={status} />
                                <span className="caption">{items.length} {items.length === 1 ? 'item' : 'items'}</span>
                            </h3>
                            <ul className="divide-y divide-border-subtle overflow-hidden rounded-xl border border-border-subtle bg-background/50">
                                {items.map((modification) => <ModificationRow key={modification._id} modification={modification} />)}
                            </ul>
                        </section>
                    ))}
                </div>
            </GlassPanel>
        </section>
    );
}

function ModificationRow({modification}: {modification: Modification}) {
    const part = [modification.brand, modification.partNumber].filter(Boolean).join(' · ');
    return (
        <li className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 p-3.5 sm:p-4">
            <div className="min-w-0 flex-[1_1_13rem]">
                <div className="flex flex-wrap items-center gap-2">
                    <h4 className="min-w-0 text-sm font-semibold [overflow-wrap:anywhere]">{modification.title}</h4>
                    <Badge>{modificationCategoryLabels[modification.category]}</Badge>
                </div>
                {part ? <p className="caption mt-1 [overflow-wrap:anywhere]">{part}</p> : null}
                {modification.description ? (
                    <p className="mt-1 text-sm text-muted-foreground [overflow-wrap:anywhere]">{modification.description}</p>
                ) : null}
                <p className="caption mt-1 font-medium tabular-nums">
                    {modification.cost != null ? formatEuro(modification.cost) : 'Cost not recorded'}
                </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
                <EditModificationButton mod={modification} />
                <DeleteModificationButton modId={modification._id} title={modification.title} />
            </div>
        </li>
    );
}
