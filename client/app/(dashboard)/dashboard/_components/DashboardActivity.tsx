import Link from 'next/link';
import {ArrowUpRight, Wrench} from 'lucide-react';

import GlassPanel from '@/components/shared/GlassPanel';
import {modificationStatusLabels} from '@/lib/modification-options';
import type {Modification} from '@/types/modification';

type DashboardActivityProps = {
    modifications: Modification[];
};

const dateFormatter = new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
});

export default function DashboardActivity({modifications}: DashboardActivityProps) {
    return (
        <section aria-labelledby="recent-modifications-title" className="min-w-0">
            <GlassPanel variant="solid" className="h-full">
                <div className="flex items-center gap-3">
                    <Wrench className="size-5 text-primary" aria-hidden="true" />
                    <h2 id="recent-modifications-title" className="section-title">Latest build changes</h2>
                </div>
                {modifications.length === 0 ? (
                    <div className="mt-5 space-y-3">
                        <p className="body-text">
                            No modifications recorded yet. Open a vehicle to start tracking your build.
                        </p>
                        <Link href="/garage" className="inline-flex min-h-11 items-center text-sm font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-4">
                            Open garage
                        </Link>
                    </div>
                ) : (
                    <ul className="mt-5 divide-y divide-border-subtle">
                        {modifications.map((modification) => (
                            <li key={modification._id}>
                                <Link
                                    href={`/garage/${modification.car}`}
                                    className="flex min-h-16 items-center justify-between gap-4 rounded-lg py-4 outline-none hover:bg-surface-muted/50 focus-visible:ring-2 focus-visible:ring-ring"
                                >
                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-semibold text-foreground">{modification.title}</p>
                                        <p className="mt-1 text-xs text-muted-foreground">
                                            {modificationStatusLabels[modification.status]} · Updated{' '}
                                            <time dateTime={modification.updatedAt}>
                                                {dateFormatter.format(new Date(modification.updatedAt))}
                                            </time>
                                        </p>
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
