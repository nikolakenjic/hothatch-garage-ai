import {VehicleAdvisorWorkspace} from '@/components/ai/AdvisorWorkspace';

export default function BuildReviewPage({params}: {params: Promise<{id: string}>}) {
    return <VehicleAdvisorWorkspace tool="build-review" params={params} />;
}
