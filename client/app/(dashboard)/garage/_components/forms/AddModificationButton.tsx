'use client';

import {Plus} from 'lucide-react';

import FormDialog from '@/components/shared/FormDialog';
import {Button} from '@/components/ui/button';

import AddModificationForm from './AddModificationForm';

type AddModificationButtonProps = {
    carId: string;
};

export default function AddModificationButton({carId}: AddModificationButtonProps) {
    return (
        <FormDialog
            title="Add modification"
            description="Record an upgrade, its current status, and its cost if you know it."
            trigger={
                <Button type="button" className="h-11">
                    <Plus className="size-4" aria-hidden="true" />
                    Add modification
                </Button>
            }
        >
            {({onSuccess, onSavingChange}) => (
                <AddModificationForm carId={carId} onSuccess={onSuccess} onSavingChange={onSavingChange} />
            )}
        </FormDialog>
    );
}
