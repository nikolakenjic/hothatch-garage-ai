'use client';

import {useRouter} from 'next/navigation';
import {toast} from 'sonner';

import {getErrorMessage} from '@/lib/errors';
import type {CarFormValues} from '@/lib/validations/car';
import CarService from '@/services/car.service';
import type {Car, UpdateCarInput} from '@/types/car';

import CarForm from './CarForm';
import type {PhotoChange} from './CarPhotoField';

type EditCarFormProps = {
    car: Car;
    onSuccess?: () => void;
    onSavingChange?: (isSaving: boolean) => void;
};

export default function EditCarForm({car, onSuccess, onSavingChange}: EditCarFormProps) {
    const router = useRouter();

    const onSubmit = async (data: CarFormValues, photo: PhotoChange, detailsChanged: boolean) => {
        // null explicitly clears an optional value; omitted fields stay unchanged.
        const update: UpdateCarInput = {
            ...data,
            nickname: data.nickname ?? null,
            fuelType: data.fuelType ?? null,
            horsepower: data.horsepower ?? null,
            torque: data.torque ?? null,
            transmission: data.transmission ?? null,
            drivetrain: data.drivetrain ?? null,
        };

        if (detailsChanged) await CarService.updateCar(car._id, update);
        try {
            if (photo === 'remove') {
                await CarService.removePhoto(car._id);
            } else if (photo) {
                await CarService.uploadPhoto(car._id, photo.file);
            }
        } catch (error) {
            if (detailsChanged) router.refresh();
            const prefix = detailsChanged ? 'Vehicle details saved. ' : '';
            throw new Error(prefix + 'Photo update failed. ' + getErrorMessage(error));
        }
        toast.success('Vehicle updated successfully');
        router.refresh();
    };

    return (
        <CarForm
            car={car}
            onSubmit={onSubmit}
            onSuccess={onSuccess}
            onSavingChange={onSavingChange}
            submitLabel="Save changes"
            pendingLabel="Saving changes..."
        />
    );
}
