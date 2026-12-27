'use client';

import {useRouter} from 'next/navigation';
import {Trash2} from 'lucide-react';
import {toast} from 'sonner';

import DeleteConfirmationDialog from '@/components/shared/DeleteConfirmationDialog';
import {Button} from '@/components/ui/button';
import CarService from '@/services/car.service';

type DeleteCarButtonProps = {
    carId: string;
    carName: string;
};

export default function DeleteCarButton({carId, carName}: DeleteCarButtonProps) {
    const router = useRouter();

    return (
        <DeleteConfirmationDialog
            title="Delete vehicle?"
            description={carName + ' and all its modifications and saved AI advice will be permanently deleted. This cannot be undone.'}
            confirmLabel="Delete vehicle"
            onConfirm={async () => {
                await CarService.deleteCar(carId);
                toast.success('Vehicle deleted');
                router.refresh();
            }}
            trigger={
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    aria-label={'Delete ' + carName}
                    className="h-11 gap-2 text-muted-foreground sm:h-9 hover:bg-destructive/10 hover:text-destructive"
                >
                    <Trash2 className="size-4" aria-hidden="true" />
                    Delete
                </Button>
            }
        />
    );
}
