import Link from 'next/link';
import {notFound} from 'next/navigation';
import {ArrowLeft} from 'lucide-react';

import {PageContainer} from '@/components/layout';
import {Button} from '@/components/ui/button';
import {getServerAuthenticatedUser, getServerCookieHeader} from '@/lib/auth/server-auth';
import {getServerCar} from '@/lib/cars/server-car';
import {isNotFoundError} from '@/lib/errors';
import {summarizeModifications} from '@/lib/modification-summary';
import ModificationService from '@/services/modification.service';

import CarHeader from './_components/CarHeader';
import ModificationList from './_components/ModificationList';
import VehicleAdvisor from './_components/VehicleAdvisor';
import VehicleCosts from './_components/VehicleCosts';

type Props = {
    params: Promise<{id: string}>;
};

export default async function CarDetailPage({params}: Props) {
    const {id} = await params;
    const [car, user, cookieHeader] = await Promise.all([
        getServerCar(id),
        getServerAuthenticatedUser(),
        getServerCookieHeader(),
    ]);
    const modifications = await ModificationService.getModifications(car._id, {
        headers: {Cookie: cookieHeader},
    }).catch((error: unknown) => {
        if (isNotFoundError(error)) notFound();
        throw error;
    });
    const summary = summarizeModifications(modifications);

    return (
        <main className="page-shell">
            <PageContainer className="page-content content-stack">
                <Button
                    asChild
                    variant="ghost"
                    size="sm"
                    className="-ml-3 w-fit text-muted-foreground hover:text-foreground"
                >
                    <Link href="/garage">
                        <ArrowLeft className="size-4" aria-hidden="true" />
                        Back to garage
                    </Link>
                </Button>

                <CarHeader car={car} isPrimary={user.primaryCarId === car._id} />

                <div className="dashboard-grid items-start lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
                    <ModificationList carId={car._id} modifications={modifications} />
                    <div className="section-stack min-w-0">
                        <VehicleCosts summary={summary} />
                        <VehicleAdvisor carId={car._id} />
                    </div>
                </div>
            </PageContainer>
        </main>
    );
}
