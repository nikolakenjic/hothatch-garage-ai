export type FuelType = 'petrol' | 'diesel' | 'hybrid' | 'electric';
export type Transmission = 'manual' | 'automatic';
export type Drivetrain = 'fwd' | 'rwd' | 'awd';

export type GarageSort = 'recent' | 'oldest' | 'year-desc' | 'year-asc';

export type CarModificationStats = {
    totalModifications: number;
    totalRecordedCost: number;
    recordedCostCount: number;
};

export type CarPhotoMetadata = {
    width: number;
    height: number;
    updatedAt: string;
};

export type Car = {
    _id: string;
    user: string;
    brand: string;
    model: string;
    year: number;
    nickname?: string;
    fuelType?: FuelType;
    horsepower?: number;
    torque?: number;
    transmission?: Transmission;
    drivetrain?: Drivetrain;
    modificationStats?: CarModificationStats;
    photo?: CarPhotoMetadata;
    createdAt: string;
    updatedAt: string;
};

export type CreateCarInput = {
    brand: string;
    model: string;
    year: number;
    nickname?: string;
    fuelType?: FuelType;
    horsepower?: number;
    torque?: number;
    transmission?: Transmission;
    drivetrain?: Drivetrain;
};

export type UpdateCarInput = {
    brand?: string;
    model?: string;
    year?: number;
    nickname?: string | null;
    fuelType?: FuelType | null;
    horsepower?: number | null;
    torque?: number | null;
    transmission?: Transmission | null;
    drivetrain?: Drivetrain | null;
};

export type GetCarsOptions = {
    page?: number;
    limit?: number;
    search?: string;
    fuelType?: FuelType;
    transmission?: Transmission;
    drivetrain?: Drivetrain;
    sort?: GarageSort;
    includeStats?: boolean;
};

export type CarsPage = {
    cars: Car[];
    pagination: {
        totalCars: number;
        currentPage: number;
        totalPages: number;
        limit: number;
    };
};
