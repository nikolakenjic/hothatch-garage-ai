import {PageHeader} from '@/components/layout';

import AddCarSection from './AddCarSection';

export default function GarageHeader({showAdd}: {showAdd: boolean}) {
    return (
        <PageHeader
            title="My garage"
            description="Find a vehicle and pick up where you left off."
            actions={showAdd ? <AddCarSection /> : undefined}
        />
    );
}
