import 'server-only';

import {notFound} from 'next/navigation';

import {getServerCookieHeader} from '@/lib/auth/server-auth';
import {isNotFoundError} from '@/lib/errors';
import CarService from '@/services/car.service';
import type {Car} from '@/types/car';

export async function getServerCar(carId: string): Promise<Car> {
    if (!/^[0-9a-fA-F]{24}$/.test(carId)) {
        notFound();
    }

    const cookieHeader = await getServerCookieHeader();

    try {
        return await CarService.getCarById(carId, {
            headers: {Cookie: cookieHeader},
        });
    } catch (error) {
        if (isNotFoundError(error)) {
            notFound();
        }

        throw error;
    }
}
