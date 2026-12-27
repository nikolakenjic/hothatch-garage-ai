import {CarFront, Wallet, Wrench} from 'lucide-react';

import GlassPanel from '@/components/shared/GlassPanel';
import {formatEuro} from '@/lib/currency';
import type {PublicProfileStats as ProfileStats} from '@/types/user';

export default function PublicProfileStats({stats}: {stats: ProfileStats}) {
    const hasCosts = (stats.recordedCostCount ?? (stats.totalRecordedCost > 0 ? 1 : 0)) > 0;
    const metrics = [
        {label: 'Vehicles', value: stats.totalCars, icon: CarFront},
        {label: 'Modifications', value: stats.totalModifications, icon: Wrench},
        {label: 'Recorded cost', value: hasCosts ? formatEuro(stats.totalRecordedCost) : '—', icon: Wallet},
    ];

    return (
        <section aria-labelledby="garage-stats-title" className="space-y-3">
            <h2 id="garage-stats-title" className="section-title">Garage statistics</h2>
            <dl className="grid gap-3 sm:grid-cols-3 sm:gap-4">
                {metrics.map(({label, value, icon: Icon}) => (
                    <GlassPanel key={label} variant="solid" padding="sm" className="min-w-0">
                        <dt className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
                            {label}
                        </dt>
                        <dd className="mt-2 font-heading text-2xl font-semibold tabular-nums [overflow-wrap:anywhere]">{value}</dd>
                    </GlassPanel>
                ))}
            </dl>
            <p className="caption">Recorded cost includes planned modifications.</p>
        </section>
    );
}
