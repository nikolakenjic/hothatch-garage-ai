import Link from 'next/link';
import {ChevronLeft, ChevronRight} from 'lucide-react';

import {Button} from '@/components/ui/button';
import type {RecommendationsPagination} from '@/types/ai';

type RecommendationPaginationProps = {
    pagination: RecommendationsPagination;
    basePath: string;
};

export default function RecommendationPagination({
    pagination,
    basePath,
}: RecommendationPaginationProps) {
    if (pagination.totalPages <= 1) {
        return null;
    }

    const pageHref = (page: number) =>
        page === 1 ? basePath : `${basePath}?page=${page}`;

    return (
        <nav
            aria-label="Recommendation history pagination"
            className="flex items-center justify-between gap-3"
        >
            {pagination.page > 1 ? (
                <Button asChild variant="outline" className="h-11">
                    <Link href={pageHref(pagination.page - 1)}>
                        <ChevronLeft className="size-4" aria-hidden="true" />
                        Previous
                    </Link>
                </Button>
            ) : (
                <Button variant="outline" className="h-11" disabled>
                    <ChevronLeft className="size-4" aria-hidden="true" />
                    Previous
                </Button>
            )}

            <p className="text-center text-sm text-muted-foreground" aria-current="page">
                Page {pagination.page} of {pagination.totalPages}
            </p>

            {pagination.page < pagination.totalPages ? (
                <Button asChild variant="outline" className="h-11">
                    <Link href={pageHref(pagination.page + 1)}>
                        Next
                        <ChevronRight className="size-4" aria-hidden="true" />
                    </Link>
                </Button>
            ) : (
                <Button variant="outline" className="h-11" disabled>
                    Next
                    <ChevronRight className="size-4" aria-hidden="true" />
                </Button>
            )}
        </nav>
    );
}
