import {CarFront, LockKeyhole} from 'lucide-react';

import GlassPanel from '@/components/shared/GlassPanel';
import VehiclePhoto from '@/components/shared/VehiclePhoto';
import EmptyState from '@/components/states/EmptyState';
import {Badge} from '@/components/ui/badge';
import {publicVehiclePhotoUrl} from '@/lib/cars/photo';
import type {PublicCar} from '@/types/user';

export default function PublicGarage({username, publicGarage, cars}: {
    username: string;
    publicGarage: boolean;
    cars: PublicCar[];
}) {
    if (!publicGarage) {
        return (
            <section aria-labelledby="shared-vehicles-title">
                <GlassPanel variant="solid" className="flex items-start gap-3">
                    <LockKeyhole className="mt-1 size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                    <div>
                        <h2 id="shared-vehicles-title" className="section-title">Garage visibility</h2>
                        <p className="body-text mt-1">This owner keeps their vehicles, photos and garage statistics private.</p>
                    </div>
                </GlassPanel>
            </section>
        );
    }

    return (
        <section aria-labelledby="shared-vehicles-title" className="section-stack">
            <h2 id="shared-vehicles-title" className="section-title">Shared vehicles</h2>
            {cars.length === 0 ? (
                <EmptyState title="No vehicles shared yet" icon={<CarFront className="size-5" aria-hidden="true" />} />
            ) : (
                <ul className="dashboard-grid-3">
                    {cars.map((car) => <li key={car.id} className="min-w-0"><PublicVehicleCard car={car} username={username} /></li>)}
                </ul>
            )}
        </section>
    );
}

function PublicVehicleCard({car, username}: {car: PublicCar; username: string}) {
    const name = `${car.brand} ${car.model}`;
    const specs = [
        {label: 'Fuel', value: car.fuelType},
        {label: 'Transmission', value: car.transmission},
        {label: 'Power', value: car.horsepower != null ? `${car.horsepower} hp` : undefined},
        {label: 'Drivetrain', value: car.drivetrain?.toUpperCase()},
    ];

    return (
        <article className="h-full overflow-hidden rounded-2xl border border-border-subtle bg-surface">
            <VehiclePhoto
                src={publicVehiclePhotoUrl(username, car.id, car.photo, 'thumbnail')}
                alt={`Photo of ${name}`}
                className="aspect-video rounded-none border-0 border-b border-border-subtle"
            />
            <div className="space-y-3 p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="card-title min-w-0 [overflow-wrap:anywhere]">{name}</h3>
                    <Badge>{car.year}</Badge>
                </div>
                {car.nickname ? <p className="caption [overflow-wrap:anywhere]">{car.nickname}</p> : null}
                <dl className="grid grid-cols-2 gap-3 border-t border-border-subtle pt-3">
                    {specs.map(({label, value}) => (
                        <div key={label} className="min-w-0">
                            <dt className="caption">{label}</dt>
                            <dd className="text-sm font-medium capitalize [overflow-wrap:anywhere]">{value ?? '—'}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </article>
    );
}
