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
            className="grid grid-cols-2 items-center gap-3 sm:grid-cols-[auto_1fr_auto]"
        >
            <p
                className="col-span-2 text-center text-sm text-muted-foreground sm:order-2 sm:col-span-1"
                aria-current="page"
            >
                Page {pagination.page} of {pagination.totalPages}
            </p>

            {pagination.page > 1 ? (
                <Button asChild variant="outline" className="h-11 min-w-0 sm:order-1">
                    <Link href={pageHref(pagination.page - 1)}>
                        <ChevronLeft className="size-4" aria-hidden="true" />
                        Previous
                    </Link>
                </Button>
            ) : (
                <Button variant="outline" className="h-11 min-w-0 sm:order-1" disabled>
                    <ChevronLeft className="size-4" aria-hidden="true" />
                    Previous
                </Button>
            )}

            {pagination.page < pagination.totalPages ? (
                <Button asChild variant="outline" className="h-11 min-w-0 sm:order-3">
                    <Link href={pageHref(pagination.page + 1)}>
                        Next
                        <ChevronRight className="size-4" aria-hidden="true" />
                    </Link>
                </Button>
            ) : (
                <Button variant="outline" className="h-11 min-w-0 sm:order-3" disabled>
                    Next
                    <ChevronRight className="size-4" aria-hidden="true" />
                </Button>
            )}
        </nav>
    );
}
