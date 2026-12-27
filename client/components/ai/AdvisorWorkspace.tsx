import Link from 'next/link';
import {History, Info} from 'lucide-react';

import {PageContainer} from '@/components/layout';
import GlassPanel from '@/components/shared/GlassPanel';
import {Button} from '@/components/ui/button';
import {advisorTools, type VehicleAdvisorTool} from '@/lib/ai-advisor';
import {getServerCar} from '@/lib/cars/server-car';

import AIPageHeader from './AIPageHeader';
import AdvisorRequestForm from './AdvisorRequestForm';

type Props = {tool: 'recommend-car'; carId?: never; vehicleName?: never}
    | {tool: VehicleAdvisorTool; carId: string; vehicleName: string};

export default function AdvisorWorkspace(props: Props) {
    const {tool, carId, vehicleName} = props;
    const config = advisorTools[tool];
    const historyHref = carId ? `/garage/${carId}/ai-history` : '/ai/history';

    return (
        <main className="page-shell">
            <PageContainer className="page-content content-stack">
                <AIPageHeader
                    backHref={carId ? `/garage/${carId}` : '/ai'}
                    backLabel={carId ? 'Back to vehicle' : 'Back to AI advisor'}
                    eyebrow={vehicleName ?? 'AI Advisor'}
                    title={config.title}
                    description={config.description}
                />
                <div className="dashboard-grid items-start lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]">
                    <GlassPanel variant="solid" padding="lg" className="min-w-0">
                        {tool === 'recommend-car'
                            ? <AdvisorRequestForm tool={tool} />
                            : <AdvisorRequestForm tool={tool} carId={carId} />}
                    </GlassPanel>
                    <aside aria-labelledby="advisor-guidance">
                        <GlassPanel variant="solid" className="space-y-4">
                            <h2 id="advisor-guidance" className="card-title flex items-center gap-2">
                                <Info className="size-4 shrink-0 text-primary" aria-hidden="true" />
                                What to include
                            </h2>
                            <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
                                {config.guidance.map((tip) => <li key={tip}>{tip}</li>)}
                            </ul>
                            <Button asChild variant="outline" className="h-11">
                                <Link href={historyHref}>
                                    <History className="size-4" aria-hidden="true" />
                                    Saved advice
                                </Link>
                            </Button>
                        </GlassPanel>
                    </aside>
                </div>
            </PageContainer>
        </main>
    );
}

export async function VehicleAdvisorWorkspace({tool, params}: {
    tool: VehicleAdvisorTool;
    params: Promise<{id: string}>;
}) {
    const {id} = await params;
    const car = await getServerCar(id);

    return <AdvisorWorkspace tool={tool} carId={car._id} vehicleName={`${car.brand} ${car.model}`} />;
}
