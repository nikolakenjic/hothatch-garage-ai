'use client';

import {useRouter} from 'next/navigation';
import {toast} from 'sonner';

import {getErrorMessage} from '@/lib/errors';
import type {CarFormValues} from '@/lib/validations/car';
import CarService from '@/services/car.service';

import CarForm from './forms/CarForm';
import type {PhotoChange} from './forms/CarPhotoField';

type AddCarFormProps = {
    onSuccess?: () => void;
    onSavingChange?: (isSaving: boolean) => void;
};

export default function AddCarForm({onSuccess, onSavingChange}: AddCarFormProps) {
    const router = useRouter();

    const onSubmit = async (data: CarFormValues, photo: PhotoChange) => {
        const car = await CarService.createCar(data);
        if (typeof photo === 'object') {
            try {
                await CarService.uploadPhoto(car._id, photo.file);
            } catch (error) {
                toast.warning('Vehicle added. Retry the photo in Edit vehicle.', {
                    description: getErrorMessage(error),
                });
                router.push(`/garage/${car._id}`);
                return;
            }
        }
        toast.success('Vehicle added successfully');
        router.refresh();
    };

    return (
        <CarForm
            onSubmit={onSubmit}
            onSuccess={onSuccess}
            onSavingChange={onSavingChange}
            submitLabel="Add vehicle"
            pendingLabel="Adding vehicle..."
        />
    );
}
