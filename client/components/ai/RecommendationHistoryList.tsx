import Link from 'next/link';
import {Badge} from '@/components/ui/badge';
import {Bot, CalendarDays, CarFront} from 'lucide-react';

import GlassPanel from '@/components/shared/GlassPanel';
import RecommendationContent from '@/components/ai/RecommendationContent';
import {recommendationLabels} from '@/lib/recommendation-options';
import {RecommendationHistoryItem} from '@/types/ai';

type RecommendationHistoryListProps = {
    recommendations: RecommendationHistoryItem[];
};

const dateFormatter = new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
});

export default function RecommendationHistoryList({
    recommendations,
}: RecommendationHistoryListProps) {
    if (recommendations.length === 0) {
        return (
            <GlassPanel variant="solid">
                <div className="flex min-h-64 flex-col items-center justify-center px-6 py-14 text-center">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                        <Bot className="size-5" aria-hidden="true" />
                    </div>

                    <h2 className="section-title mt-5">
                        No AI recommendations yet
                    </h2>

                    <p className="body-text mt-2 max-w-md">
                        Generate a car recommendation or use an AI tool on a saved vehicle.
                    </p>
                </div>
            </GlassPanel>
        );
    }

    return (
        <section aria-label="AI recommendation history" className="space-y-4">
            {recommendations.map((recommendation) => (
                <GlassPanel
                    key={recommendation._id}
                    variant="solid"
                    className="overflow-hidden"
                >
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                        <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                                <Badge tone="primary">
                                    {recommendationLabels[recommendation.type]}
                                </Badge>

                                {recommendation.car ? (
                                    <span className="inline-flex min-w-0 items-center gap-1.5 text-xs text-muted-foreground">
                                        <CarFront
                                            className="size-3.5"
                                            aria-hidden="true"
                                        />
                                        {recommendation.carName ? (
                                            <Link href={`/garage/${recommendation.car}`} className="keyboard-focus rounded text-primary hover:underline [overflow-wrap:anywhere]">
                                                {recommendation.carName}
                                            </Link>
                                        ) : 'Garage vehicle'}
                                    </span>
                                ) : null}
                            </div>

                            <div className="mt-4">
                                <RecommendationContent content={recommendation.content} />
                            </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground">
                            <CalendarDays
                                className="size-4"
                                aria-hidden="true"
                            />
                            {dateFormatter.format(
                                new Date(recommendation.createdAt),
                            )}
                        </div>
                    </div>
                </GlassPanel>
            ))}
        </section>
    );
}
