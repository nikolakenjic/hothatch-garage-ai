import {NOT_FOUND} from '../../constants/http';
import {AppError} from '../../utils/AppError';
import {Car} from '../car/car.model';
import {findOwnedCarOrFail} from '../car/car.service';
import {Modification} from './modification.model';
import {getModificationStatsForCars} from './modification.stats';
import {
    CreateModificationInput,
    UpdateModificationInput,
} from './modification.validation';

export const createModificationService = async (
    carId: string,
    userId: string,
    data: CreateModificationInput,
) => {
    await findOwnedCarOrFail(carId, userId);

    return Modification.create({
        car: carId,
        ...data,
    });
};

export const getModificationsByCarService = async (
    carId: string,
    userId: string,
) => {
    await findOwnedCarOrFail(carId, userId);

    return Modification.find({car: carId}).sort({createdAt: -1}).lean();
};

export const findOwnedModificationOrFail = async (
    modificationId: string,
    userId: string,
) => {
    const modification = await Modification.findById(modificationId);

    if (!modification) {
        throw new AppError('Modification not found', NOT_FOUND);
    }

    const ownedCar = await Car.exists({
        _id: modification.car,
        user: userId,
    });

    if (!ownedCar) {
        throw new AppError('Modification not found', NOT_FOUND);
    }
    return modification;
};

export const updateModificationService = async (
    modificationId: string,
    userId: string,
    data: UpdateModificationInput,
) => {
    const modification = await findOwnedModificationOrFail(
        modificationId,
        userId,
    );

    const {cost, ...rest} = data;

    modification.set(rest);

    if (cost === null) {
        modification.set('cost', undefined);
    } else if (cost !== undefined) {
        modification.set('cost', cost);
    }

    await modification.save();

    return modification;
};

export const deleteModificationService = async (
    modificationId: string,
    userId: string,
) => {
    const modification = await findOwnedModificationOrFail(
        modificationId,
        userId,
    );

    await modification.deleteOne();
};

export const getModificationSummaryService = async (userId: string) => {
    const userCars = await Car.find({user: userId}).select('_id').lean();
    const summary = await getModificationStatsForCars(userCars.map((car) => car._id));

    return {
        ...summary,
        // Legacy fields preserve the response contract for deployed clients.
        totalSpent: summary.totalRecordedCost,
        installedCount: summary.countsByStatus.installed,
        plannedCount: summary.countsByStatus.planned,
        orderedCount: summary.countsByStatus.ordered,
        removedCount: summary.countsByStatus.removed,
    };
};

export const getModificationCostByCategoryService = async (userId: string) => {
    const userCars = await Car.find({user: userId}).select('_id').lean();

    const carIds = userCars.map((car) => car._id);

    if (carIds.length === 0) {
        return {};
    }

    const result = await Modification.aggregate([
        {
            $match: {
                car: {$in: carIds},
            },
        },
        {
            $group: {
                _id: '$category',
                totalCost: {
                    $sum: {$ifNull: ['$cost', 0]},
                },
            },
        },
    ]);

    return result.reduce<Record<string, number>>((acc, item) => {
        acc[item._id] = item.totalCost;
        return acc;
    }, {});
};

export const getRecentModificationsService = async (
    userId: string,
    limit = 10,
) => {
    const userCars = await Car.find({user: userId}).select('_id');

    const carIds = userCars.map((car) => car._id);

    return Modification.find({
        car: {$in: carIds},
    })
        .sort({installedAt: -1, createdAt: -1})
        .limit(limit)
        .lean();
};
