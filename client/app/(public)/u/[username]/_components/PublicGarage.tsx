import GlassPanel from '@/components/shared/GlassPanel';
import VehiclePhoto from '@/components/shared/VehiclePhoto';
import {publicVehiclePhotoUrl} from '@/lib/cars/photo';
import {PublicCar} from '@/types/user';

type PublicGarageProps = {
    username: string;
    publicGarage: boolean;
    cars: PublicCar[];
};

export default function PublicGarage({username, publicGarage, cars}: PublicGarageProps) {
    if (!publicGarage) {
        return (
            <GlassPanel>
                <h2 className="section-title">Garage</h2>
                <p className="body-text mt-2">
                    This user has chosen not to share their garage publicly.
                </p>
            </GlassPanel>
        );
    }

    if (cars.length === 0) {
        return (
            <GlassPanel>
                <h2 className="section-title">Garage</h2>
                <p className="body-text mt-2">No vehicles shared yet.</p>
            </GlassPanel>
        );
    }

    return (
        <GlassPanel>
            <h2 className="section-title">Public garage</h2>
            <p className="body-text mt-2">Vehicle details shared by this owner.</p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
                {cars.map((car) => (
                    <article
                        key={car.id}
                        className="min-w-0 rounded-xl border border-border-subtle bg-surface-muted p-4 sm:p-5"
                    >
                        <VehiclePhoto
                            src={publicVehiclePhotoUrl(username, car.id, car.photo)}
                            className="mb-4 aspect-[16/9]"
                        />
                        <h3 className="card-title [overflow-wrap:anywhere]">
                            {car.brand} {car.model}
                        </h3>
                        {car.nickname ? (
                            <p className="body-text mt-1 [overflow-wrap:anywhere]">{car.nickname}</p>
                        ) : null}
                        <dl className="mt-4 grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-x-3 gap-y-3 text-sm [&_dd]:text-right [&_dd]:text-foreground [&_dd]:[overflow-wrap:anywhere] [&_dt]:text-muted-foreground">
                            <dt>Model year</dt>
                            <dd>{car.year}</dd>
                            <dt>Fuel</dt>
                            <dd>{car.fuelType || 'Not added'}</dd>
                            <dt>Power</dt>
                            <dd>{car.horsepower != null ? `${car.horsepower} hp` : 'Not added'}</dd>
                            <dt>Transmission</dt>
                            <dd>{car.transmission || 'Not added'}</dd>
                        </dl>
                    </article>
                ))}
            </div>
        </GlassPanel>
    );
}
