'use client';

import {useRouter} from 'next/navigation';
import {toast} from 'sonner';

import type {CarFormValues} from '@/lib/validations/car';
import CarService from '@/services/car.service';

import CarForm from './forms/CarForm';

type AddCarFormProps = {
    onSuccess?: () => void;
};

export default function AddCarForm({onSuccess}: AddCarFormProps) {
    const router = useRouter();

    const onSubmit = async (data: CarFormValues) => {
        await CarService.createCar(data);
        toast.success('Vehicle added successfully');
        router.refresh();
    };

    return (
        <CarForm
            onSubmit={onSubmit}
            onSuccess={onSuccess}
            submitLabel="Add vehicle"
            pendingLabel="Adding vehicle..."
        />
    );
}
