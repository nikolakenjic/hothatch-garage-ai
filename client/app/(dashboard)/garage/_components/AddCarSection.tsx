'use client';

import {Plus} from 'lucide-react';

import FormDialog from '@/components/shared/FormDialog';
import {Button} from '@/components/ui/button';

import AddCarForm from './AddCarForm';

export default function AddCarSection() {
    return (
        <FormDialog
            wide
            title="Add a car to your garage"
            description="Start with the vehicle details. You can manage modifications and AI recommendations afterward."
            trigger={
                <Button type="button" size="lg" className="gap-2 font-semibold">
                    <Plus className="size-4" aria-hidden="true" />
                    Add new car
                </Button>
            }
        >
            {({onSuccess, onSavingChange}) => (
                <AddCarForm onSuccess={onSuccess} onSavingChange={onSavingChange} />
            )}
        </FormDialog>
    );
}
