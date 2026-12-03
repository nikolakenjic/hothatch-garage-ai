'use client';

import {useRouter} from 'next/navigation';
import {toast} from 'sonner';

import type {ModificationFormValues} from '@/lib/validations/modification';
import ModificationService from '@/services/modification.service';
import type {Modification} from '@/types/modification';

import ModificationForm from './ModificationForm';

type EditModificationFormProps = {
    mod: Modification;
    onSuccess?: () => void;
    onSavingChange?: (isSaving: boolean) => void;
};

export default function EditModificationForm({
    mod,
    onSuccess,
    onSavingChange,
}: EditModificationFormProps) {
    const router = useRouter();

    const onSubmit = async (data: ModificationFormValues) => {
        onSavingChange?.(true);
        try {
            await ModificationService.updateModification(mod._id, {
                ...data,
                cost: data.cost ?? null,
            });
            toast.success('Modification updated successfully');
            router.refresh();
        } finally {
            onSavingChange?.(false);
        }
    };

    return (
        <ModificationForm
            modification={mod}
            onSubmit={onSubmit}
            onSuccess={onSuccess}
            submitLabel="Save changes"
            pendingLabel="Saving changes..."
        />
    );
}
