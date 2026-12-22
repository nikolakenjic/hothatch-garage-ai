import Link from 'next/link';
import {ArrowRight, CarFront} from 'lucide-react';

import GlassPanel from '@/components/shared/GlassPanel';
import {Button} from '@/components/ui/button';
import type {Car} from '@/types/car';

export default function DashboardVehicles({cars}: {cars: Car[]}) {
    return (
        <section aria-labelledby="recent-vehicles-title" className="min-w-0">
            <GlassPanel variant="solid" padding="none" className="h-full">
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-4 pt-4 sm:px-6 sm:pt-5">
                    <h2 id="recent-vehicles-title" className="section-title">
                        Recent vehicles
                    </h2>
                    <Button asChild size="sm" variant="ghost" className="text-primary">
                        <Link href="/garage">
                            View garage
                            <ArrowRight aria-hidden="true" />
                        </Link>
                    </Button>
                </div>
                <ul className="mt-2 divide-y divide-border-subtle px-4 pb-2 sm:px-6">
                    {cars.map((car) => {
                        const name = `${car.brand} ${car.model}`;
                        const details = [
                            car.year,
                            car.fuelType,
                            car.horsepower == null ? undefined : `${car.horsepower} hp`,
                            car.transmission,
                        ].filter((value) => value != null);
                        return (
                            <li key={car._id}>
                                <Link
                                    href={`/garage/${car._id}`}
                                    className="keyboard-focus group flex min-w-0 items-center gap-3 rounded-lg py-3 hover:text-primary sm:gap-4"
                                >
                                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-primary/10 text-primary">
                                        <CarFront className="size-5" aria-hidden="true" />
                                    </span>
                                    <span className="min-w-0 flex-1">
                                        <span className="block text-sm font-semibold [overflow-wrap:anywhere]">
                                            {name}
                                        </span>
                                        {car.nickname ? (
                                            <span className="block caption [overflow-wrap:anywhere]">{car.nickname}</span>
                                        ) : null}
                                        <span className="mt-1 block text-xs text-muted-foreground">
                                            {details.join(' · ')}
                                        </span>
                                    </span>
                                    <ArrowRight className="size-4 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </GlassPanel>
        </section>
    );
}
