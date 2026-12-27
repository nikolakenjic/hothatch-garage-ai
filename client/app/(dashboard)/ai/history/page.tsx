import {redirect} from 'next/navigation';

import AIPageHeader from '@/components/ai/AIPageHeader';
import RecommendationHistoryList from '@/components/ai/RecommendationHistoryList';
import RecommendationPagination from '@/components/ai/RecommendationPagination';
import {PageContainer} from '@/components/layout';
import {getServerCookieHeader} from '@/lib/auth/server-auth';
import AiService from '@/services/ai.service';

export const metadata = {
    title: 'Saved AI advice',
    description: 'Revisit your car recommendations, build plans and upgrade advice.',
};

type Props = {
    searchParams?: Promise<{page?: string | string[]}>;
};

const HISTORY_PAGE_SIZE = 10;

export default async function AIHistoryPage({searchParams}: Props) {
    const query = await searchParams;
    const requestedPage = Number(Array.isArray(query?.page) ? query.page[0] : query?.page);
    const currentPage = Number.isSafeInteger(requestedPage)
        && requestedPage > 0
        && requestedPage <= Math.floor(Number.MAX_SAFE_INTEGER / HISTORY_PAGE_SIZE)
        ? requestedPage
        : 1;

    const cookieHeader = await getServerCookieHeader();
    const {recommendations, pagination} = await AiService.getRecommendations(
        {page: currentPage, limit: HISTORY_PAGE_SIZE},
        {headers: {Cookie: cookieHeader}},
    );

    const lastPage = Math.max(1, pagination.totalPages);
    if (currentPage > lastPage) {
        redirect(lastPage === 1 ? '/ai/history' : `/ai/history?page=${lastPage}`);
    }

    return (
        <main className="page-shell">
            <PageContainer className="page-content content-stack">
                <AIPageHeader
                    backHref="/ai"
                    backLabel="Back to AI advisor"
                    eyebrow="AI Advisor"
                    title="Saved AI advice"
                    description="Browse car recommendations, build plans, upgrade advice, reviews and cost analyses."
                />
                <RecommendationHistoryList recommendations={recommendations} />
                <RecommendationPagination pagination={pagination} basePath="/ai/history" />
            </PageContainer>
        </main>
    );
}
