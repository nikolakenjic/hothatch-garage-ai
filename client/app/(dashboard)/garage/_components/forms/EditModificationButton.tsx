'use client';

import FormDialog from '@/components/shared/FormDialog';
import {Button} from '@/components/ui/button';
import type {Modification} from '@/types/modification';

import EditModificationForm from './EditModificationForm';

type EditModificationButtonProps = {
    mod: Modification;
};

export default function EditModificationButton({mod}: EditModificationButtonProps) {
    return (
        <FormDialog
            title="Edit modification"
            description={`Update the details and current status of ${mod.title}.`}
            trigger={
                <Button type="button" variant="outline" size="sm" className="h-11 sm:h-9" aria-label={`Edit ${mod.title}`}>
                    Edit
                </Button>
            }
        >
            {({onSuccess, onSavingChange}) => (
                <EditModificationForm mod={mod} onSuccess={onSuccess} onSavingChange={onSavingChange} />
            )}
        </FormDialog>
    );
}
