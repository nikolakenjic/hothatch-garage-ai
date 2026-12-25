import {VehicleAdvisorWorkspace} from '@/components/ai/AdvisorWorkspace';

export default function CostAnalysisPage({params}: {params: Promise<{id: string}>}) {
    return <VehicleAdvisorWorkspace tool="cost-analysis" params={params} />;
}
