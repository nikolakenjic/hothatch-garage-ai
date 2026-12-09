import {getServerCar} from '@/lib/cars/server-car';
import {PageContainer} from '@/components/layout';
import AIPageHeader from '@/components/ai/AIPageHeader';
import GlassPanel from '@/components/shared/GlassPanel';

import BuildReviewForm from './_components/BuildReviewForm';

type VehicleAIPageProps = {
    params: Promise<{id: string}>;
};

export default async function BuildReviewPage({params}: VehicleAIPageProps) {
    const {id} = await params;
    const car = await getServerCar(id);
    const vehicleName = `${car.brand} ${car.model}`;

    return (
        <main className="page-shell">
            <PageContainer className="space-y-8 py-8 md:py-10">
                <AIPageHeader
                    backHref={`/garage/${id}`}
                    backLabel={`Back to ${vehicleName}`}
                    eyebrow="Vehicle AI"
                    title="Build review"
                    description={`Review the balance, reliability, and current setup of your ${vehicleName}.`}
                />
                <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
                    <GlassPanel variant="solid" padding="lg">
                        <BuildReviewForm carId={id} />
                    </GlassPanel>

                    <GlassPanel variant="solid" padding="lg" className="h-fit">
                        <p className="eyebrow">Review criteria</p>

                        <h2 className="section-title mt-3">
                            What the advisor evaluates
                        </h2>

                        <p className="body-text mt-3">
                            The review considers the complete vehicle setup,
                            rather than judging one modification in isolation.
                        </p>

                        <div className="mt-6 space-y-4">
                            <ReviewGuidance
                                title="Build balance"
                                description="The advisor checks whether power, handling, braking, and supporting upgrades work together."
                            />

                            <ReviewGuidance
                                title="Missing foundations"
                                description="Important reliability, safety, and chassis upgrades can be identified before further performance changes."
                            />

                            <ReviewGuidance
                                title="Practical next steps"
                                description="The result includes a prioritized list of realistic improvements for a daily-driven hot hatch."
                            />
                        </div>
                    </GlassPanel>
                </div>
            </PageContainer>
        </main>
    );
}

type ReviewGuidanceProps = {
    title: string;
    description: string;
};

function ReviewGuidance({title, description}: ReviewGuidanceProps) {
    return (
        <div className="rounded-xl border border-border-subtle bg-surface-muted/40 p-4">
            <p className="text-sm font-semibold text-foreground">{title}</p>

            <p className="mt-1 text-sm leading-6 text-muted-foreground">
                {description}
            </p>
        </div>
    );
}
