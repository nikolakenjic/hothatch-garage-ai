import Link from 'next/link';
import {ArrowUpRight, Wrench} from 'lucide-react';

import GlassPanel from '@/components/shared/GlassPanel';
import ModificationStatusBadge from '@/components/shared/ModificationStatusBadge';
import type {Modification} from '@/types/modification';

type DashboardActivityProps = {
    modifications: Modification[];
    hasCars: boolean;
};

const dateFormatter = new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
});

export default function DashboardActivity({modifications, hasCars}: DashboardActivityProps) {
    return (
        <section aria-labelledby="recent-modifications-title" className="min-w-0">
            <GlassPanel variant="solid" className="h-full">
                <div className="flex items-center gap-3">
                    <Wrench className="size-5 shrink-0 text-primary" aria-hidden="true" />
                    <h2 id="recent-modifications-title" className="section-title">
                        Recent activity
                    </h2>
                </div>
                {modifications.length === 0 ? (
                    <div className="mt-4">
                        <p className="body-text">
                            {hasCars
                                ? 'No modifications yet. Open a vehicle to record your first upgrade.'
                                : 'Updates will appear here when you add modifications to a vehicle.'}
                        </p>
                        {hasCars ? (
                            <Link href="/garage" className="keyboard-focus mt-2 inline-flex min-h-11 items-center rounded-sm text-sm font-semibold text-primary hover:underline">
                                Open garage
                            </Link>
                        ) : null}
                    </div>
                ) : (
                    <ul className="mt-3 divide-y divide-border-subtle">
                        {modifications.map((modification) => (
                            <li key={modification._id}>
                                <Link
                                    href={`/garage/${modification.car}`}
                                    className="keyboard-focus flex min-h-16 items-center justify-between gap-3 rounded-lg py-3 hover:text-primary"
                                >
                                    <div className="min-w-0">
                                        <p className="text-sm font-semibold [overflow-wrap:anywhere]">{modification.title}</p>
                                        <div className="mt-1.5 flex flex-wrap items-center gap-2">
                                            <ModificationStatusBadge status={modification.status} />
                                            <time className="caption" dateTime={modification.updatedAt}>
                                                {dateFormatter.format(new Date(modification.updatedAt))}
                                            </time>
                                        </div>
                                    </div>
                                    <ArrowUpRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                                </Link>
                            </li>
                        ))}
                    </ul>
                )}
            </GlassPanel>
        </section>
    );
}
