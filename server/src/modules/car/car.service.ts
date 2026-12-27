import mongoose, {type SortOrder} from 'mongoose';
import {NOT_FOUND} from '../../constants/http';
import {AppError} from '../../utils/AppError';
import {Modification} from '../modification/modification.model';
import {getPerCarModificationStats} from '../modification/modification.stats';
import {CarPhoto} from './car-photo.model';
import {Car} from './car.model';
import {CreateCarInput, GetMyCarsQuery, UpdateCarInput} from './car.validation';
import {AIRecommendation} from '../ai/ai.model';
import {User} from '../auth/user.model';

const escapeRegex = (value: string) =>
    value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const createCarService = async (
    userId: string,
    data: CreateCarInput,
) => {
    return Car.create({
        user: userId,
        ...data,
    });
};

const garageSort: Record<GetMyCarsQuery['sort'], Record<string, SortOrder>> = {
    recent: {createdAt: -1, _id: -1},
    oldest: {createdAt: 1, _id: 1},
    'year-desc': {year: -1, _id: -1},
    'year-asc': {year: 1, _id: 1},
};

const emptyModificationStats = {
    totalModifications: 0,
    totalRecordedCost: 0,
    recordedCostCount: 0,
};

export const getMyCarsService = async (
    userId: string,
    query: GetMyCarsQuery,
) => {
    const {page, limit} = query;
    const skip = (page - 1) * limit;

    const filter: Record<string, unknown> = {
        user: userId,
    };

    if (query.search) {
        const search = escapeRegex(query.search);

        filter.$or = [
            {brand: {$regex: search, $options: 'i'}},
            {model: {$regex: search, $options: 'i'}},
            {nickname: {$regex: search, $options: 'i'}},
        ];
    }

    if (query.fuelType) filter.fuelType = query.fuelType;
    if (query.transmission) filter.transmission = query.transmission;
    if (query.drivetrain) filter.drivetrain = query.drivetrain;

    const [cars, totalCars] = await Promise.all([
        Car.find(filter).sort(garageSort[query.sort]).skip(skip).limit(limit),
        Car.countDocuments(filter),
    ]);

    const pagination = {
        totalCars,
        currentPage: page,
        totalPages: Math.ceil(totalCars / limit),
        limit,
    };
    if (!query.includeStats) return {cars, pagination};

    const stats = await getPerCarModificationStats(cars.map((car) => car._id));
    return {
        cars: cars.map((car) => ({
            ...car.toObject(),
            modificationStats: stats.get(car._id.toString()) ?? emptyModificationStats,
        })),
        pagination,

    };
};

export const findOwnedCarOrFail = async (carId: string, userId: string) => {
    const car = await Car.findOne({
        _id: carId,
        user: userId,
    });

    if (!car) {
        throw new AppError('Car not found', NOT_FOUND);
    }

    return car;
};

export const updateCarService = async (
    carId: string,
    userId: string,
    data: UpdateCarInput,
) => {
    const car = await findOwnedCarOrFail(carId, userId);

    for (const [field, value] of Object.entries(data)) {
        car.set(field, value === null ? undefined : value);
    }

    await car.save();

    return car;
};

export const getCarDetailsService = async (carId: string, userId: string) => {
    const car = await findOwnedCarOrFail(carId, userId);

    return {
        car,
    };
};

export const deleteCarService = async (carId: string, userId: string) => {
    const session = await mongoose.startSession();

    try {
        await session.withTransaction(async () => {
            const car = await Car.findOne({
                _id: carId,
                user: userId,
            }).session(session);

            if (!car) {
                throw new AppError('Car not found', NOT_FOUND);
            }

            await Modification.deleteMany({car: car._id}, {session});

            await AIRecommendation.deleteMany({car: car._id}, {session});

            await car.deleteOne({session});
            await CarPhoto.deleteOne({_id: car._id}, {session});
            await User.updateOne(
                {_id: userId, primaryCarId: car._id},
                {$set: {primaryCarId: null}},
                {session},
            );
        });
    } finally {
        await session.endSession();
    }
};

export const getGarageSummaryService = async (userId: string) => {
    const cars = await Car.find({user: userId});

    const totalCars = cars.length;

    const totalHorsepower = cars.reduce(
        (sum, car) => sum + (car.horsepower || 0),
        0,
    );

    const carsWithHorsepower = cars.filter((car) => car.horsepower);

    const averageHorsepower =
        carsWithHorsepower.length > 0
            ? Math.round(totalHorsepower / carsWithHorsepower.length)
            : 0;

    const newestCar = cars.length
        ? cars.reduce((newest, car) => (car.year > newest.year ? car : newest))
        : null;

    const oldestCar = cars.length
        ? cars.reduce((oldest, car) => (car.year < oldest.year ? car : oldest))
        : null;

    return {
        totalCars,
        totalHorsepower,
        averageHorsepower,
        newestCar,
        oldestCar,
    };
};
