import {VehicleAdvisorWorkspace} from '@/components/ai/AdvisorWorkspace';

export default function BuildPlanPage({params}: {params: Promise<{id: string}>}) {
    return <VehicleAdvisorWorkspace tool="build-plan" params={params} />;
}
