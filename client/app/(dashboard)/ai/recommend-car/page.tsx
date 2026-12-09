import {PageContainer} from '@/components/layout';
import AIPageHeader from '@/components/ai/AIPageHeader';
import GlassPanel from '@/components/shared/GlassPanel';

import RecommendCarForm from './_components/RecommendCarForm';

export default function RecommendCarPage() {
    return (
        <main className="page-shell">
            <PageContainer className="space-y-8 py-8 md:py-10">
                <AIPageHeader
                    backHref="/ai"
                    backLabel="Back to AI advisor"
                    eyebrow="Global AI advisor"
                    title="Find your next hot hatch"
                    description="Tell us your budget, preferred fuel type, and how you plan to use the car. Get one focused recommendation with a clear reason."
                />

                <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
                    <GlassPanel variant="elevated" padding="lg" className="min-w-0">
                        <RecommendCarForm />
                    </GlassPanel>

                    <GlassPanel variant="solid" className="min-w-0 self-start">
                        <h2 className="card-title">
                            What makes a useful recommendation?
                        </h2>

                        <div className="mt-5 space-y-4">
                            <GuidanceItem
                                title="Use a realistic budget"
                                description="Include the approximate purchase budget and market currency."
                            />
                            <GuidanceItem
                                title="Describe the real use case"
                                description="Daily driving, mountain roads, weekend fun, or occasional track use all lead to different choices."
                            />
                            <GuidanceItem
                                title="Mention important priorities"
                                description="Reliability, steering feel, fuel economy, practicality, and tuning potential can change the result."
                            />
                        </div>
                    </GlassPanel>
                </div>
            </PageContainer>
        </main>
    );
}

type GuidanceItemProps = {
    title: string;
    description: string;
};

function GuidanceItem({title, description}: GuidanceItemProps) {
    return (
        <div>
            <p className="text-sm font-semibold text-foreground">{title}</p>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
                {description}
            </p>
        </div>
    );
}
