'use client';

import {Settings2} from 'lucide-react';

import FormDialog from '@/components/shared/FormDialog';
import {Button} from '@/components/ui/button';
import type {Car} from '@/types/car';

import EditCarForm from './EditCarForm';

type EditCarButtonProps = {
    car: Car;
};

export default function EditCarButton({car}: EditCarButtonProps) {
    return (
        <FormDialog
            wide
            title="Edit vehicle"
            description={`Update the details and specifications of your ${car.brand} ${car.model}.`}
            trigger={
                <Button type="button" variant="outline" className="h-11">
                    <Settings2 className="size-4" aria-hidden="true" />
                    Edit vehicle
                </Button>
            }
        >
            {({onSuccess, onSavingChange}) => (
                <EditCarForm car={car} onSuccess={onSuccess} onSavingChange={onSavingChange} />
            )}
        </FormDialog>
    );
}
