import Link from 'next/link';
import {ArrowRight} from 'lucide-react';

import AddCarSection from '@/app/(dashboard)/garage/_components/AddCarSection';
import CarCard from '@/app/(dashboard)/garage/_components/CarCard';
import {PageContainer, PageHeader} from '@/components/layout';
import GlassPanel from '@/components/shared/GlassPanel';
import {Button} from '@/components/ui/button';
import {getServerAuthenticatedUser, getServerCookieHeader} from '@/lib/auth/server-auth';
import AiService from '@/services/ai.service';
import CarService from '@/services/car.service';
import ModificationService from '@/services/modification.service';

import DashboardActivity from './_components/DashboardActivity';
import DashboardAdvice from './_components/DashboardAdvice';
import DashboardSummary from './_components/DashboardSummary';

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

    const carsCount = carsPage.pagination.totalCars;
    const accountName = user.displayName || user.username || user.email.split('@')[0];

    return (
        <main className="page-shell">
            <PageContainer className="space-y-8 py-8 md:py-10">
                <PageHeader
                    eyebrow="Dashboard"
                    title="Your garage at a glance"
                    description={`Welcome back, ${accountName}. Pick up where you left off.`}
                    actions={
                        <Button asChild variant="outline" className="h-11">
                            <Link href="/garage">
                                Open garage
                                <ArrowRight className="size-4" aria-hidden="true" />
                            </Link>
                        </Button>
                    }
                />

                <DashboardSummary carsCount={carsCount} summary={summary} />

                {carsCount === 0 ? (
                    <GlassPanel variant="solid" className="space-y-5">
                        <div>
                            <h2 className="section-title">Start your first build</h2>
                            <p className="body-text mt-2">
                                Add a vehicle, record the specifications you know, then track modifications and ask the AI advisor for a plan.
                            </p>
                        </div>
                        <AddCarSection />
                    </GlassPanel>
                ) : (
                    <section aria-labelledby="dashboard-vehicles-title" className="space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <h2 id="dashboard-vehicles-title" className="section-title">Your vehicles</h2>
                            <Link href="/garage" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-4">
                                View all {carsCount} vehicles
                                <ArrowRight className="size-4" aria-hidden="true" />
                            </Link>
                        </div>
                        <AddCarSection />
                        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                            {carsPage.cars.map((car) => (
                                <CarCard key={car._id} car={car} showDeleteAction={false} />
                            ))}
                        </div>
                    </section>
                )}

                <div className="grid items-start gap-6 lg:grid-cols-2">
                    <DashboardActivity modifications={recentModifications.slice(0, 5)} />
                    <DashboardAdvice recommendation={recommendations.recommendations[0]} />
                </div>
            </PageContainer>
        </main>
    );
}
