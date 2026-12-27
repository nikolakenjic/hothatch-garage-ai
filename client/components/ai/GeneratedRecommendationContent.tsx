'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import {History} from 'lucide-react';

import {Button} from '@/components/ui/button';

const RecommendationMarkdown = dynamic(
    () => import('@/components/ai/RecommendationMarkdown'),
    {
        loading: () => (
            <p className="text-sm text-muted-foreground" role="status">
                Loading response…
            </p>
        ),
    },
);

type GeneratedRecommendationContentProps = {
    content: string;
    historyHref: string;
};

export default function GeneratedRecommendationContent({
    content,
    historyHref,
}: GeneratedRecommendationContentProps) {
    return (
        <div className="mt-6 min-w-0 space-y-4">
            <Button asChild variant="outline" className="h-auto min-h-11 w-full whitespace-normal py-3 sm:w-auto">
                <Link href={historyHref}>
                    <History className="size-4" aria-hidden="true" />
                    View saved AI advice
                </Link>
            </Button>

            <div className="min-w-0 rounded-xl border border-border-subtle bg-surface-muted/40 p-3 sm:p-5">
                <RecommendationMarkdown content={content} />
            </div>
        </div>
    );
}
