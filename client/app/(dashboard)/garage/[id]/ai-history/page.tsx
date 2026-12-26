import Link from 'next/link';
import {notFound, redirect} from 'next/navigation';
import {ArrowLeft, History} from 'lucide-react';

import RecommendationHistoryList from '@/components/ai/RecommendationHistoryList';
import RecommendationPagination from '@/components/ai/RecommendationPagination';
import {PageContainer} from '@/components/layout';
import GlassPanel from '@/components/shared/GlassPanel';
import EmptyState from '@/components/states/EmptyState';
import {Button} from '@/components/ui/button';
import {getServerCookieHeader} from '@/lib/auth/server-auth';
import {getServerCar} from '@/lib/cars/server-car';
import {isNotFoundError} from '@/lib/errors';
import AiService from '@/services/ai.service';

type VehicleAIHistoryPageProps = {
    params: Promise<{id: string}>;
    searchParams?: Promise<{page?: string | string[]}>;
};

const HISTORY_PAGE_SIZE = 10;

export default async function VehicleAIHistoryPage({
    params,
    searchParams,
}: VehicleAIHistoryPageProps) {
    const {id} = await params;
    const car = await getServerCar(id);
    const query = await searchParams;
    const rawPage = Array.isArray(query?.page) ? query.page[0] : query?.page;
    const requestedPage = Number(rawPage);
    const currentPage =
        Number.isSafeInteger(requestedPage) &&
        requestedPage > 0 &&
        requestedPage <= Math.floor(Number.MAX_SAFE_INTEGER / HISTORY_PAGE_SIZE)
            ? requestedPage
            : 1;

    const cookieHeader = await getServerCookieHeader();
    const {recommendations, pagination} = await AiService.getRecommendationsByCar(
        id,
        {page: currentPage, limit: HISTORY_PAGE_SIZE},
        {headers: {Cookie: cookieHeader}},
    ).catch((error: unknown) => {
        if (isNotFoundError(error)) {
            notFound();
        }

        throw error;
    });

    const basePath = `/garage/${id}/ai-history`;
    const lastPage = Math.max(1, pagination.totalPages);
    if (currentPage > lastPage) {
        redirect(lastPage === 1 ? basePath : `${basePath}?page=${lastPage}`);
    }

    const vehicleName = car.nickname || `${car.brand} ${car.model}`;
    const firstResult = (pagination.page - 1) * pagination.limit + 1;
    const lastResult = firstResult + recommendations.length - 1;

    return (
        <main className="page-shell">
            <PageContainer className="page-content content-stack">
                <Button
                    asChild
                    variant="ghost"
                    className="-ml-3 h-11 w-fit text-muted-foreground"
                >
                    <Link href={`/garage/${id}`}>
                        <ArrowLeft className="size-4" aria-hidden="true" />
                        Back to vehicle
                    </Link>
                </Button>

                <GlassPanel variant="elevated">
                    <div className="flex items-start gap-4">
                        <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                            <History className="size-6" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                            <p className="eyebrow">Vehicle AI history</p>
                            <h1 className="page-title mt-2 [overflow-wrap:anywhere]">
                                AI history for {vehicleName}
                            </h1>
                            <p className="body-text mt-3 [overflow-wrap:anywhere]">
                                Saved build plans, upgrade advice, build reviews
                                and cost analyses for your {car.brand} {car.model}
                                {' '}({car.year}).
                            </p>
                        </div>
                    </div>
                </GlassPanel>

                {recommendations.length === 0 ? (
                    <EmptyState
                        title="No saved advice for this vehicle"
                        description="Use one of this vehicle's AI tools to generate advice. Saved answers will appear here so you can revisit them later."
                        icon={<History className="size-5" aria-hidden="true" />}
                        action={
                            <Button asChild className="h-11">
                                <Link href={`/garage/${id}/build-plan`}>
                                    Open build planner
                                </Link>
                            </Button>
                        }
                    />
                ) : (
                    <>
                        <p className="text-sm text-muted-foreground" role="status">
                            Showing {firstResult}–{lastResult} of {pagination.total}
                            {' '}saved recommendations
                        </p>
                        <RecommendationHistoryList recommendations={recommendations} />
                    </>
                )}

                <RecommendationPagination pagination={pagination} basePath={basePath} />
            </PageContainer>
        </main>
    );
}
