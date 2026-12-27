import {History} from 'lucide-react';

import RecommendationContent from '@/components/ai/RecommendationContent';
import GlassPanel from '@/components/shared/GlassPanel';
import {Badge} from '@/components/ui/badge';
import {recommendationLabels} from '@/lib/recommendation-options';
import type {RecommendationHistoryItem} from '@/types/ai';

export default function RecentRecommendation({recommendation}: {recommendation?: RecommendationHistoryItem}) {
    return (
        <section aria-labelledby="advisor-recent-title">
            <GlassPanel variant="solid">
                <h2 id="advisor-recent-title" className="section-title flex items-center gap-3">
                    <History className="size-5 shrink-0 text-primary" aria-hidden="true" />
                    Latest saved advice
                </h2>
                {recommendation ? (
                    <div className="mt-4 space-y-3">
                        <div className="flex flex-wrap items-center gap-2">
                            <Badge tone="primary">{recommendationLabels[recommendation.type]}</Badge>
                            {recommendation.carName ? <span className="caption min-w-0 [overflow-wrap:anywhere]">{recommendation.carName}</span> : null}
                        </div>
                        <RecommendationContent content={recommendation.content} />
                    </div>
                ) : <p className="body-text mt-3">Your first recommendation will appear here after you generate it.</p>}
            </GlassPanel>
        </section>
    );
}
