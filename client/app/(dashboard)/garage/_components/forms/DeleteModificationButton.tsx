'use client';

import {useRouter} from 'next/navigation';
import {toast} from 'sonner';

import DeleteConfirmationDialog from '@/components/shared/DeleteConfirmationDialog';
import {Button} from '@/components/ui/button';
import ModificationService from '@/services/modification.service';

type DeleteModificationButtonProps = {
    modId: string;
    title: string;
};

export default function DeleteModificationButton({
    modId,
    title,
}: DeleteModificationButtonProps) {
    const router = useRouter();

    return (
        <DeleteConfirmationDialog
            title="Delete modification?"
            description={'The modification “' + title + '” and its recorded details will be permanently deleted. This cannot be undone.'}
            confirmLabel="Delete modification"
            onConfirm={async () => {
                await ModificationService.deleteModification(modId);
                toast.success('Modification deleted');
                router.refresh();
            }}
            trigger={
                <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    aria-label={'Delete ' + title}
                    className="h-11 sm:h-9"
                >
                    Delete
                </Button>
            }
        />
    );
}
