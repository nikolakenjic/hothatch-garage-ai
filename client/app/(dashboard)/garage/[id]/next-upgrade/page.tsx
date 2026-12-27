import {VehicleAdvisorWorkspace} from '@/components/ai/AdvisorWorkspace';

export default function NextUpgradePage({params}: {params: Promise<{id: string}>}) {
    return <VehicleAdvisorWorkspace tool="next-upgrade" params={params} />;
}
