import Link from 'next/link';
import {ArrowUpRight, CarFront, Star} from 'lucide-react';

import GlassPanel from '@/components/shared/GlassPanel';
import {Badge} from '@/components/ui/badge';
import {Button} from '@/components/ui/button';
import {formatEuro} from '@/lib/currency';
import {cn} from '@/lib/utils';
import type {Car} from '@/types/car';

import DeleteCarButton from './forms/DeleteCarButton';
import type {GarageView} from './GarageViewSwitch';

export default function CarCard({car, view, isPrimary, primarySelectionPending, onTogglePrimary}: {
    car: Car;
    view: GarageView;
    isPrimary: boolean;
    primarySelectionPending: boolean;
    onTogglePrimary: () => void;
}) {
    const carName = `${car.brand} ${car.model}`;
    const stats = car.modificationStats;
    const isList = view === 'list';
    const details = [
        car.fuelType,
        car.transmission,
        car.drivetrain?.toUpperCase(),
    ].filter(Boolean);
    const metrics = [
        {label: 'Power', value: car.horsepower != null ? `${car.horsepower} hp` : '—'},
        {label: 'Mods', value: stats?.totalModifications ?? '—'},
        {
            label: 'Recorded cost',
            value: stats && stats.recordedCostCount > 0 ? formatEuro(stats.totalRecordedCost) : '—',
        },
    ];

    return (
        <GlassPanel
            variant="solid"
            padding="none"
            className={cn(
                'flex h-full flex-col border-border-subtle',
                isList && 'md:flex-row md:items-stretch',
                isPrimary && 'border-primary/40',
            )}
        >
            <Link
                href={`/garage/${car._id}`}
                className={cn(
                    'keyboard-focus group flex min-w-0 flex-1 flex-col rounded-2xl p-4 sm:p-5',
                    isList && 'md:grid md:grid-cols-[4.5rem_minmax(0,1fr)_minmax(0,1fr)_auto] md:items-center md:gap-5',
                )}
            >
                <div
                    className={cn(
                        'relative flex h-24 items-center justify-center overflow-hidden rounded-xl border border-primary/15 bg-linear-to-br from-primary/15 to-surface-muted text-primary',
                        isList && 'h-16 md:h-18',
                    )}
                >
                    <CarFront className={isList ? 'size-7' : 'size-10'} aria-hidden="true" />
                    {!isList ? <Badge className="absolute top-2.5 right-2.5">{car.year}</Badge> : null}
                </div>

                <div className={cn('mt-4 min-w-0', isList && 'md:mt-0')}>
                    <h3 className="card-title [overflow-wrap:anywhere] group-hover:text-primary">{carName}</h3>
                    {car.nickname ? (
                        <p className="mt-1 text-sm font-medium [overflow-wrap:anywhere]">{car.nickname}</p>
                    ) : null}
                    <p className="caption mt-0.5 [overflow-wrap:anywhere]">
                        {(isList ? [car.year, ...details] : details).join(' · ') || 'Specifications not added'}
                    </p>
                </div>

                <dl className={cn(
                    'mt-4 grid grid-cols-[minmax(0,1fr)_minmax(0,0.7fr)_minmax(0,1.25fr)] gap-2 border-t border-border-subtle pt-3',
                    isList && 'md:mt-0 md:border-t-0 md:border-l md:pt-0 md:pl-4',
                )}>
                    {metrics.map(({label, value}) => (
                        <div key={label} className="min-w-0">
                            <dt className="caption leading-tight">{label}</dt>
                            <dd className="mt-1 text-sm font-semibold tabular-nums [overflow-wrap:anywhere]">{value}</dd>
                        </div>
                    ))}
                </dl>

                <span className={cn(
                    'mt-4 flex items-center justify-between gap-2 text-sm font-semibold text-primary',
                    isList && 'md:mt-0 md:justify-center',
                )}>
                    <span className={isList ? 'md:sr-only' : undefined}>Open vehicle</span>
                    <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                </span>
            </Link>
            <div className={cn(
                'flex flex-wrap justify-between gap-1 border-t border-border-subtle px-3 py-1.5',
                isList && 'md:flex-col md:items-stretch md:justify-center md:border-t-0 md:border-l',
            )}>
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className={cn('h-11 gap-2 sm:h-9', isPrimary ? 'text-primary' : 'text-muted-foreground')}
                    aria-label={`Set primary vehicle: ${carName} (${car.year})`}
                    aria-pressed={isPrimary}
                    title={isPrimary ? 'Clear primary vehicle' : 'Set as primary vehicle'}
                    disabled={primarySelectionPending}
                    onClick={onTogglePrimary}
                >
                    <Star className={cn('size-4', isPrimary && 'fill-current')} aria-hidden="true" />
                    {isPrimary ? 'Primary' : 'Set primary'}
                </Button>
                <DeleteCarButton carId={car._id} carName={`${carName} (${car.year})`} />
            </div>
        </GlassPanel>
    );
}
