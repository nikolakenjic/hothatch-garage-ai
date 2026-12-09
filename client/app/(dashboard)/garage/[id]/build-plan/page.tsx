import {getServerCar} from '@/lib/cars/server-car';
import {PageContainer} from '@/components/layout';
import AIPageHeader from '@/components/ai/AIPageHeader';
import GlassPanel from '@/components/shared/GlassPanel';

import BuildPlanForm from './_components/BuildPlanForm';

type VehicleAIPageProps = {
    params: Promise<{id: string}>;
};

export default async function BuildPlanPage({params}: VehicleAIPageProps) {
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
                    title="Build planner"
                    description={`Create a prioritized upgrade plan for your ${vehicleName}, using your budget, goal, and recorded build.`}
                />
                <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
                    <GlassPanel variant="solid" padding="lg">
                        <BuildPlanForm carId={id} />
                    </GlassPanel>

                    <GlassPanel variant="solid" padding="lg" className="h-fit">
                        <p className="eyebrow">How it works</p>

                        <h2 className="section-title mt-3">
                            What the planner considers
                        </h2>

                        <p className="body-text mt-3">
                            The recommendation combines your stated goal with
                            the vehicle and modification data already stored in
                            your garage.
                        </p>

                        <div className="mt-6 space-y-4">
                            <PlannerGuidance
                                title="Current build"
                                description="Installed modifications are considered so the planner does not repeat completed upgrades."
                            />

                            <PlannerGuidance
                                title="Upgrade order"
                                description="The result prioritizes sensible sequencing, including reliability and safety dependencies."
                            />

                            <PlannerGuidance
                                title="Budget alignment"
                                description="Recommendations are organized around the budget you provide rather than unlimited spending."
                            />
                        </div>
                    </GlassPanel>
                </div>
            </PageContainer>
        </main>
    );
}

type PlannerGuidanceProps = {
    title: string;
    description: string;
};

function PlannerGuidance({title, description}: PlannerGuidanceProps) {
    return (
        <div className="rounded-xl border border-border-subtle bg-surface-muted/40 p-4">
            <p className="text-sm font-semibold text-foreground">{title}</p>

            <p className="mt-1 text-sm leading-6 text-muted-foreground">
                {description}
            </p>
        </div>
    );
}
