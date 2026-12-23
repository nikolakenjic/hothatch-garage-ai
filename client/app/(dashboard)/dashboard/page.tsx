import type {Metadata} from 'next';
import Link from 'next/link';
import {CarFront, Sparkles} from 'lucide-react';

import AddCarSection from '@/app/(dashboard)/garage/_components/AddCarSection';
import {PageContainer} from '@/components/layout';
import GlassPanel from '@/components/shared/GlassPanel';
import EmptyState from '@/components/states/EmptyState';
import {Button} from '@/components/ui/button';
import {getServerAuthenticatedUser, getServerCookieHeader} from '@/lib/auth/server-auth';
import {isNotFoundError} from '@/lib/errors';
import AiService from '@/services/ai.service';
import CarService from '@/services/car.service';
import ModificationService from '@/services/modification.service';

import DashboardActivity from './_components/DashboardActivity';
import DashboardAdvice from './_components/DashboardAdvice';
import DashboardSummary, {DashboardBuildProgress} from './_components/DashboardSummary';
import DashboardVehicles from './_components/DashboardVehicles';

export const metadata: Metadata = {title: 'Dashboard'};

export default async function DashboardPage() {
    const [user, cookieHeader] = await Promise.all([
        getServerAuthenticatedUser(),
        getServerCookieHeader(),
    ]);
    const requestConfig = {headers: {Cookie: cookieHeader}};
    const [carsPage, summary, recentModifications, recommendations] = await Promise.all([
        CarService.getCars({page: 1, limit: 3}, requestConfig),
        ModificationService.getSummary(requestConfig),
        ModificationService.getRecent(requestConfig),
        AiService.getRecommendations({page: 1, limit: 1}, requestConfig),
    ]);

    const primaryCarId = user.primaryCarId;
    const primaryCar = primaryCarId
        ? carsPage.cars.find((car) => car._id === primaryCarId) ??
          await CarService.getCarById(primaryCarId, requestConfig).catch((error: unknown) => {
              if (isNotFoundError(error)) return null;
              throw error;
          })
        : null;
    const recentCars = carsPage.cars.filter((car) => car._id !== primaryCar?._id);
    const carsCount = carsPage.pagination.totalCars;
    const accountName = user.displayName || user.username || user.email.split('@')[0];

    return (
        <main className="page-shell">
            <PageContainer className="page-content content-stack">
                <GlassPanel
                    variant="solid"
                    padding="lg"
                    className="relative isolate bg-linear-to-br from-primary/10 via-surface to-surface"
                >
                    <header className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                        <div className="min-w-0">
                            <p className="mb-2 text-sm font-medium text-primary [overflow-wrap:anywhere]">
                                Welcome back, {accountName}
                            </p>
                            <h1 className="page-title">Garage overview</h1>
                        </div>
                        <div className="flex flex-wrap items-center gap-3">
                            {carsCount > 0 ? <AddCarSection /> : null}
                            <Button asChild size="lg" variant="outline">
                                <Link href="/ai">
                                    <Sparkles aria-hidden="true" />
                                    AI Advisor
                                </Link>
                            </Button>
                        </div>
                    </header>
                </GlassPanel>

                <DashboardSummary carsCount={carsCount} summary={summary} />

                <div className="dashboard-grid lg:grid-cols-[1.35fr_1fr]">
                    {carsCount === 0 ? (
                        <EmptyState
                            title="Start your garage"
                            description="Add a vehicle to track its specifications, upgrades and costs."
                            icon={<CarFront className="size-5" aria-hidden="true" />}
                            action={<AddCarSection />}
                        />
                    ) : (
                        <DashboardVehicles cars={recentCars} primaryCar={primaryCar} />
                    )}
                    <DashboardBuildProgress summary={summary} />
                </div>

                <div className="dashboard-grid lg:grid-cols-2">
                    <DashboardActivity
                        modifications={recentModifications.slice(0, 5)}
                        hasCars={carsCount > 0}
                    />
                    <DashboardAdvice recommendation={recommendations.recommendations[0]} />
                </div>
            </PageContainer>
        </main>
    );
}
