import Link from 'next/link';
import {ArrowRight, Star} from 'lucide-react';

import GlassPanel from '@/components/shared/GlassPanel';
import VehiclePhoto from '@/components/shared/VehiclePhoto';
import {Button} from '@/components/ui/button';
import {ownedVehiclePhotoUrl} from '@/lib/cars/photo';
import type {Car} from '@/types/car';

export default function DashboardVehicles({cars, primaryCar}: {cars: Car[]; primaryCar: Car | null}) {
    return (
        <section aria-labelledby="dashboard-vehicles-title" className="min-w-0">
            <GlassPanel variant="solid" padding="none" className="h-full">
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-4 pt-4 sm:px-6 sm:pt-5">
                    <h2 id="dashboard-vehicles-title" className="section-title">
                        Your vehicles
                    </h2>
                    <Button asChild size="sm" variant="ghost" className="text-primary">
                        <Link href="/garage">
                            View garage
                            <ArrowRight aria-hidden="true" />
                        </Link>
                    </Button>
                </div>

                <div className="space-y-4 px-4 pt-2 pb-4 sm:px-6">
                    {primaryCar ? (
                        <div className="rounded-xl border border-primary/25 bg-primary/5 px-3 pt-3 sm:px-4">
                            <h3 className="flex items-center gap-2 text-xs font-semibold text-primary">
                                <Star className="size-4 fill-current" aria-hidden="true" />
                                Primary vehicle
                            </h3>
                            <VehicleLink car={primaryCar} />
                        </div>
                    ) : (
                        <p className="caption">Set a primary vehicle in your garage to see it here.</p>
                    )}
                    {cars.length > 0 ? (
                        <div>
                            <h3 className="caption font-medium">Recent vehicles</h3>
                            <ul className="divide-y divide-border-subtle">
                                {cars.map((car) => (
                                    <li key={car._id}><VehicleLink car={car} /></li>
                                ))}
                            </ul>
                        </div>
                    ) : null}
                </div>
            </GlassPanel>
        </section>
    );
}

function VehicleLink({car}: {car: Car}) {
    const name = `${car.brand} ${car.model}`;
    const details = [
        car.year,
        car.fuelType,
        car.horsepower == null ? undefined : `${car.horsepower} hp`,
        car.transmission,
    ].filter((value) => value != null);
    return (
        <Link
            href={`/garage/${car._id}`}
            className="keyboard-focus group flex min-w-0 items-center gap-3 rounded-lg py-3 hover:text-primary sm:gap-4"
        >
            <VehiclePhoto
                src={ownedVehiclePhotoUrl(car, 'thumbnail')}
                className="size-11 shrink-0"
                iconClassName="size-5"
            />
            <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold [overflow-wrap:anywhere]">{name}</span>
                {car.nickname ? (
                    <span className="block caption [overflow-wrap:anywhere]">{car.nickname}</span>
                ) : null}
                <span className="mt-1 block text-xs text-muted-foreground">{details.join(' · ')}</span>
            </span>
            <ArrowRight className="size-4 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
        </Link>
    );
}
