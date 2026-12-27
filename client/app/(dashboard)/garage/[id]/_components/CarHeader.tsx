import {Cog, Fuel, Gauge, Star, Timer, Waypoints} from 'lucide-react';

import EditCarButton from '@/app/(dashboard)/garage/_components/forms/EditCarButton';
import GlassPanel from '@/components/shared/GlassPanel';
import VehiclePhoto from '@/components/shared/VehiclePhoto';
import {Badge} from '@/components/ui/badge';
import {ownedVehiclePhotoUrl} from '@/lib/cars/photo';
import type {Car} from '@/types/car';

export default function CarHeader({car, isPrimary}: {car: Car; isPrimary: boolean}) {
    const name = `${car.brand} ${car.model}`;
    const performance = [
        {label: 'Power', value: car.horsepower, unit: 'hp', icon: Gauge},
        {label: 'Torque', value: car.torque, unit: 'Nm', icon: Timer},
    ];
    const specifications = [
        {label: 'Fuel', value: car.fuelType, icon: Fuel},
        {label: 'Transmission', value: car.transmission, icon: Cog},
        {label: 'Drivetrain', value: car.drivetrain?.toUpperCase(), icon: Waypoints},
    ];

    return (
        <header>
            <GlassPanel
                variant="solid"
                padding="none"
                className="grid overflow-hidden lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr]"
            >
                <div className="min-w-0 p-5 sm:p-7 lg:col-start-2 lg:row-start-1 lg:pb-4">
                    <div className="flex flex-wrap items-center gap-2">
                        <Badge>{car.year}</Badge>
                        {isPrimary ? (
                            <Badge tone="primary">
                                <Star className="size-3 fill-current" aria-hidden="true" />
                                Primary vehicle
                            </Badge>
                        ) : null}
                    </div>
                    <h1 className="page-title mt-3 [overflow-wrap:anywhere]">{name}</h1>
                    {car.nickname ? (
                        <p className="body-text mt-1 [overflow-wrap:anywhere]">{car.nickname}</p>
                    ) : null}
                    <div className="mt-4">
                        <EditCarButton car={car} />
                    </div>
                </div>

                <VehiclePhoto
                    src={ownedVehiclePhotoUrl(car)}
                    loading="eager"
                    alt={`Photo of ${name}`}
                    className="aspect-video rounded-none border-0 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:aspect-auto lg:min-h-80"
                    imageClassName="object-contain"
                    iconClassName="size-14"
                />

                <div className="min-w-0 space-y-4 p-5 sm:p-7 lg:col-start-2 lg:row-start-2 lg:pt-0">
                    <dl className="grid grid-cols-2 gap-3">
                        {performance.map(({label, value, unit, icon: Icon}) => (
                            <div key={label} className="min-w-0 rounded-xl border border-primary/20 bg-primary/5 p-3 sm:p-4">
                                <dt className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
                                    {label}
                                </dt>
                                <dd className="mt-2 font-heading text-2xl leading-tight font-semibold tabular-nums">
                                    {value ?? '—'}
                                    {value != null ? <span className="ml-1 text-sm font-medium text-muted-foreground">{unit}</span> : null}
                                </dd>
                            </div>
                        ))}
                    </dl>
                    <dl className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-border-subtle pt-4 sm:grid-cols-3">
                        {specifications.map(({label, value, icon: Icon}) => (
                            <div key={label} className="min-w-0">
                                <dt className="caption flex items-center gap-1.5">
                                    <Icon className="size-3.5 shrink-0" aria-hidden="true" />
                                    {label}
                                </dt>
                                <dd className="text-sm font-medium capitalize [overflow-wrap:anywhere]">{value ?? '—'}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </GlassPanel>
        </header>
    );
}
