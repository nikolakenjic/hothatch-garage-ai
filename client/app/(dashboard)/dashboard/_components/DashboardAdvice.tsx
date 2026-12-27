import Link from 'next/link';
import {ArrowRight, ChevronDown, Sparkles} from 'lucide-react';

import RecommendationContent from '@/components/ai/RecommendationContent';
import GlassPanel from '@/components/shared/GlassPanel';
import {Badge} from '@/components/ui/badge';
import {Button} from '@/components/ui/button';
import {recommendationLabels} from '@/lib/recommendation-options';
import type {RecommendationHistoryItem} from '@/types/ai';

type DashboardAdviceProps = {
    recommendation?: RecommendationHistoryItem;
};

const dateFormatter = new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
});

export default function DashboardAdvice({recommendation}: DashboardAdviceProps) {
    const historyHref = recommendation?.car
        ? `/garage/${recommendation.car}/ai-history`
        : '/ai/history';

    return (
        <section aria-labelledby="latest-advice-title" className="min-w-0">
            <GlassPanel variant="solid" className="h-full">
                <div className="flex items-center gap-3">
                    <Sparkles className="size-5 shrink-0 text-primary" aria-hidden="true" />
                    <h2 id="latest-advice-title" className="section-title">Latest saved AI advice</h2>
                </div>
                {recommendation ? (
                    <div className="mt-4 space-y-4">
                        <div className="flex flex-wrap items-center gap-2">
                            <Badge tone="primary">{recommendationLabels[recommendation.type]}</Badge>
                            <time className="caption" dateTime={recommendation.createdAt}>
                                {dateFormatter.format(new Date(recommendation.createdAt))}
                            </time>
                        </div>
                        <details className="group rounded-lg border border-border-subtle bg-surface-muted/50">
                            <summary className="keyboard-focus flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 rounded-lg px-3 text-sm font-semibold [&::-webkit-details-marker]:hidden">
                                Read saved answer
                                <ChevronDown className="size-4 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
                            </summary>
                            <div className="border-t border-border-subtle px-3 py-4 sm:px-4">
                                <RecommendationContent content={recommendation.content} />
                            </div>
                        </details>
                        <Button variant="link" size="sm" asChild className="px-0">
                            <Link href={historyHref}>
                                Open related history
                                <ArrowRight aria-hidden="true" />
                            </Link>
                        </Button>
                    </div>
                ) : (
                    <div className="mt-4 space-y-3">
                        <p className="body-text">Saved advice will appear here. You can start with a car recommendation or ask about a vehicle in your garage.</p>
                        <Button asChild variant="outline">
                            <Link href="/ai">Explore AI Advisor</Link>
                        </Button>
                    </div>
                )}
            </GlassPanel>
        </section>
    );
}
