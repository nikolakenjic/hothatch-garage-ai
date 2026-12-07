import Link from 'next/link';
import {ArrowRight, Sparkles} from 'lucide-react';

import RecommendationContent from '@/components/ai/RecommendationContent';
import GlassPanel from '@/components/shared/GlassPanel';
import {recommendationLabels} from '@/lib/recommendation-options';
import type {RecommendationHistoryItem} from '@/types/ai';

type DashboardAdviceProps = {
    recommendation?: RecommendationHistoryItem;
};

export default function DashboardAdvice({recommendation}: DashboardAdviceProps) {
    const historyHref = recommendation?.car
        ? `/garage/${recommendation.car}/ai-history`
        : '/ai/history';

    return (
        <section aria-labelledby="latest-advice-title" className="min-w-0">
            <GlassPanel variant="solid" className="h-full">
                <div className="flex items-center gap-3">
                    <Sparkles className="size-5 text-primary" aria-hidden="true" />
                    <h2 id="latest-advice-title" className="section-title">Latest saved AI advice</h2>
                </div>
                {recommendation ? (
                    <div className="mt-5 space-y-4">
                        <span className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                            {recommendationLabels[recommendation.type]}
                        </span>
                        <RecommendationContent content={recommendation.content} />
                        <Link
                            href={historyHref}
                            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
                        >
                            Open related history
                            <ArrowRight className="size-4" aria-hidden="true" />
                        </Link>
                    </div>
                ) : (
                    <div className="mt-5 space-y-3">
                        <p className="body-text">
                            Your saved advice will appear here. Start with a car recommendation or use the tools on a garage vehicle.
                        </p>
                        <Link href="/ai" className="inline-flex min-h-11 items-center text-sm font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-4">
                            Explore AI advisor
                        </Link>
                    </div>
                )}
            </GlassPanel>
        </section>
    );
}
