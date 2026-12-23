import {CarFront} from 'lucide-react';

import EmptyState from '@/components/states/EmptyState';
import AddCarSection from './AddCarSection';

export default function EmptyGarage() {
    return (
        <section aria-label="Empty garage">
            <EmptyState
                title="Your garage is empty"
                description="Add your first vehicle to save its specifications, track modifications and plan your next upgrade."
                icon={<CarFront className="size-5" aria-hidden="true" />}
                action={<AddCarSection />}
            />
        </section>
    );
}
