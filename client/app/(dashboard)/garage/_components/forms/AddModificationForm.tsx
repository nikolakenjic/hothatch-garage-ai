'use client';

import {useRouter} from 'next/navigation';
import {toast} from 'sonner';

import type {ModificationFormValues} from '@/lib/validations/modification';
import ModificationService from '@/services/modification.service';

import ModificationForm from './ModificationForm';

type AddModificationFormProps = {
    carId: string;
    onSuccess?: () => void;
    onSavingChange?: (isSaving: boolean) => void;
};

export default function AddModificationForm({carId, onSuccess, onSavingChange}: AddModificationFormProps) {
    const router = useRouter();

    const onSubmit = async (data: ModificationFormValues) => {
        await ModificationService.createModification(carId, data);
        toast.success('Modification added successfully');
        router.refresh();
    };

    return (
        <ModificationForm
            onSubmit={onSubmit}
            onSuccess={onSuccess}
            onSavingChange={onSavingChange}
            submitLabel="Add modification"
            pendingLabel="Adding modification..."
        />
    );
}
