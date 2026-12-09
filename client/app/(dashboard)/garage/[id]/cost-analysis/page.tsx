import {getServerCar} from '@/lib/cars/server-car';
import {PageContainer} from '@/components/layout';
import AIPageHeader from '@/components/ai/AIPageHeader';
import GlassPanel from '@/components/shared/GlassPanel';

import CostAnalysisForm from './_components/CostAnalysisForm';

type VehicleAIPageProps = {
    params: Promise<{id: string}>;
};

export default async function CostAnalysisPage({params}: VehicleAIPageProps) {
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
                    title="Cost analysis"
                    description={`Review recorded modification costs and upgrade priorities for your ${vehicleName}.`}
                />
                <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
                    <GlassPanel variant="solid" padding="lg">
                        <CostAnalysisForm carId={id} />
                    </GlassPanel>

                    <GlassPanel variant="solid" padding="lg" className="h-fit">
                        <p className="eyebrow">Analysis criteria</p>

                        <h2 className="section-title mt-3">
                            How spending priorities are evaluated
                        </h2>

                        <p className="body-text mt-3">
                            The advisor compares upgrade value against your
                            stated goal, current modifications, and available
                            budget.
                        </p>

                        <div className="mt-6 space-y-4">
                            <AnalysisGuidance
                                title="Best value upgrades"
                                description="The analysis highlights changes that produce meaningful results without unnecessary spending."
                            />

                            <AnalysisGuidance
                                title="Poor-value choices"
                                description="Expensive upgrades with limited benefit for your stated goal are identified and deprioritized."
                            />

                            <AnalysisGuidance
                                title="Spending sequence"
                                description="The result provides a practical order for allocating the available budget."
                            />
                        </div>
                    </GlassPanel>
                </div>
            </PageContainer>
        </main>
    );
}

type AnalysisGuidanceProps = {
    title: string;
    description: string;
};

function AnalysisGuidance({title, description}: AnalysisGuidanceProps) {
    return (
        <div className="rounded-xl border border-border-subtle bg-surface-muted/40 p-4">
            <p className="text-sm font-semibold text-foreground">{title}</p>

            <p className="mt-1 text-sm leading-6 text-muted-foreground">
                {description}
            </p>
        </div>
    );
}
