import {getServerCar} from '@/lib/cars/server-car';
import {PageContainer} from '@/components/layout';
import AIPageHeader from '@/components/ai/AIPageHeader';
import GlassPanel from '@/components/shared/GlassPanel';

import NextUpgradeForm from './_components/NextUpgradeForm';

type VehicleAIPageProps = {
    params: Promise<{id: string}>;
};

export default async function NextUpgradePage({params}: VehicleAIPageProps) {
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
                    title="Next upgrade"
                    description={`Choose a useful next upgrade for your ${vehicleName}, using your goal, budget, and previous advice.`}
                />
                <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
                    <GlassPanel variant="solid" padding="lg">
                        <NextUpgradeForm carId={id} />
                    </GlassPanel>

                    <GlassPanel variant="solid" padding="lg" className="h-fit">
                        <p className="eyebrow">Advisor logic</p>

                        <h2 className="section-title mt-3">
                            How the next move is selected
                        </h2>

                        <p className="body-text mt-3">
                            The advisor compares your current setup with your
                            goal and avoids recommending upgrades already
                            installed.
                        </p>

                        <div className="mt-6 space-y-4">
                            <GuidanceItem
                                title="Safety and reliability first"
                                description="Supporting upgrades can be prioritized before additional power when the build requires them."
                            />

                            <GuidanceItem
                                title="Previous advice"
                                description="Recent recommendations are considered to reduce repetitive or conflicting suggestions."
                            />

                            <GuidanceItem
                                title="Realistic priorities"
                                description="The result favors useful upgrades that fit a daily-driven hot hatch and your available budget."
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
        <div className="rounded-xl border border-border-subtle bg-surface-muted/40 p-4">
            <p className="text-sm font-semibold text-foreground">{title}</p>

            <p className="mt-1 text-sm leading-6 text-muted-foreground">
                {description}
            </p>
        </div>
    );
}
