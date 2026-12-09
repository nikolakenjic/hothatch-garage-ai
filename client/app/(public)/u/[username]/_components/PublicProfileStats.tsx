import GlassPanel from '@/components/shared/GlassPanel';
import {formatEuro} from '@/lib/currency';
import {PublicProfileStats as PublicProfileStatsType} from '@/types/user';

type Props = {
    stats: PublicProfileStatsType | null;
};

export default function PublicProfileStats({stats}: Props) {
    if (!stats) {
        return (
            <GlassPanel>
                <h2 className="section-title">Statistics</h2>
                <p className="body-text mt-2">
                    This user has chosen to keep their garage statistics private.
                </p>
            </GlassPanel>
        );
    }

    return (
        <GlassPanel>
            <h2 className="section-title">Garage statistics</h2>
            <dl className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4">
                <div className="min-w-0 rounded-xl border border-border-subtle bg-surface-muted p-4 sm:p-5">
                    <dt className="text-sm text-muted-foreground">Vehicles</dt>
                    <dd className="mt-3 text-2xl font-black [overflow-wrap:anywhere] sm:text-3xl">
                        {stats.totalCars}
                    </dd>
                </div>
                <div className="min-w-0 rounded-xl border border-border-subtle bg-surface-muted p-4 sm:p-5">
                    <dt className="text-sm text-muted-foreground [overflow-wrap:anywhere]">Modifications</dt>
                    <dd className="mt-3 text-2xl font-black [overflow-wrap:anywhere] sm:text-3xl">
                        {stats.totalModifications}
                    </dd>
                </div>
                <div className="col-span-2 min-w-0 rounded-xl border border-border-subtle bg-surface-muted p-4 sm:p-5 lg:col-span-1">
                    <dt className="text-sm text-muted-foreground">Recorded cost</dt>
                    <dd className="mt-3 text-2xl font-black [overflow-wrap:anywhere] sm:text-3xl">
                        {formatEuro(stats.totalRecordedCost)}
                        <p className="body-text mt-2 font-normal">
                            Entered costs across all modification statuses, not payments.
                        </p>
                    </dd>
                </div>
            </dl>
        </GlassPanel>
    );
}
