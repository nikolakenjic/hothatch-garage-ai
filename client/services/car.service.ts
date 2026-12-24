import type {AxiosRequestConfig} from 'axios';

import BaseService from '@/lib/api/base.service';
import api from '@/lib/axios';
import {vehiclePhotoPath} from '@/lib/cars/photo';
import type {Car, CarsPage, CreateCarInput, GetCarsOptions, UpdateCarInput} from '@/types/car';

type CarsResponse = {
    message: string;
    data: CarsPage;
};

type CarDetailsResponse = {
    message: string;
    data: {
        car: Car;
    };
};

type CreateCarResponse = {
    message: string;
    car: Car;
};

type UpdateCarResponse = {
    message: string;
    data: {
        car: Car;
    };
};

export default class CarService {
    static readonly ENDPOINT = '/cars';

    static async getCars(
        options: GetCarsOptions = {},
        config?: AxiosRequestConfig,
    ): Promise<CarsPage> {
        const params = new URLSearchParams();
        if (options.page !== undefined) params.set('page', String(options.page));
        if (options.limit !== undefined) params.set('limit', String(options.limit));
        if (options.search) params.set('search', options.search);
        if (options.fuelType) params.set('fuelType', options.fuelType);
        if (options.transmission) params.set('transmission', options.transmission);
        if (options.drivetrain) params.set('drivetrain', options.drivetrain);
        if (options.sort) params.set('sort', options.sort);
        if (options.includeStats) params.set('includeStats', 'true');
        const query = params.toString();

        const response = await BaseService.get<CarsResponse>(
            `${this.ENDPOINT}${query ? `?${query}` : ''}`,
            config,
        );

        return response.data;
    }

    static async getCarById(
        carId: string,
        config?: AxiosRequestConfig,
    ): Promise<Car> {
        const response = await BaseService.get<CarDetailsResponse>(
            `${this.ENDPOINT}/${carId}`,
            config,
        );

        return response.data.car;
    }

    static async createCar(
        body: CreateCarInput,
        config?: AxiosRequestConfig,
    ): Promise<Car> {
        const response = await BaseService.create<CreateCarResponse>(
            this.ENDPOINT,
            body,
            config,
        );

        return response.car;
    }

    static async updateCar(
        carId: string,
        body: UpdateCarInput,
        config?: AxiosRequestConfig,
    ): Promise<Car> {
        const response = await BaseService.update<UpdateCarResponse>(
            `${this.ENDPOINT}/${carId}`,
            body,
            config,
        );

        return response.data.car;
    }

    static async uploadPhoto(carId: string, file: File): Promise<void> {
        await api.put(vehiclePhotoPath(carId), file, {
            headers: {'Content-Type': file.type},
        });
    }

    static async removePhoto(carId: string): Promise<void> {
        await BaseService.remove(vehiclePhotoPath(carId));
    }

    static async deleteCar(
        carId: string,
        config?: AxiosRequestConfig,
    ): Promise<void> {
        await BaseService.remove(`${this.ENDPOINT}/${carId}`, config);
    }
}
