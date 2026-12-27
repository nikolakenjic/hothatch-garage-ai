import mongoose from 'mongoose';
import {AppError} from '../../utils/AppError';
import {User} from '../auth/user.model';
import bcrypt from 'bcryptjs';
import {Car} from '../car/car.model';
import {CarPhoto} from '../car/car-photo.model';
import {Modification} from '../modification/modification.model';
import {getModificationStatsForCars} from '../modification/modification.stats';
import {AIRecommendation} from '../ai/ai.model';
import {Session} from '../auth/session.model';
import {BCRYPT_SALT_ROUNDS} from '../../constants/auth.constants';
import {NOT_FOUND, UNAUTHORIZED, CONFLICT} from '../../constants/http';
import type {
    ChangePasswordInput,
    UpdatePrimaryCarInput,
    UpdateProfileInput,
    UpdateSettingsInput,
} from './user.validation';
import {toPublicProfileResponse} from './user.mapper';

export const updateProfileService = async (
    userId: string,
    input: UpdateProfileInput,
) => {
    const update: Record<string, string> = {};
    const unset: Record<string, 1> = {};

    if (input.username !== undefined) {
        update.username = input.username.toLowerCase();
    }

    for (const field of ['displayName', 'bio', 'avatarUrl'] as const) {
        const value = input[field];

        if (value === null) {
            unset[field] = 1;
        } else if (value !== undefined) {
            update[field] = value;
        }
    }

    if (input.username) {
        const existingUser = await User.findOne({
            username: input.username.toLowerCase(),
            _id: {$ne: userId},
        });

        if (existingUser) {
            throw new AppError('Username is already taken', CONFLICT);
        }
    }

    const operations: Record<string, unknown> = {};

    if (Object.keys(update).length > 0) {
        operations.$set = update;
    }

    if (Object.keys(unset).length > 0) {
        operations.$unset = unset;
    }

    const user = await User.findByIdAndUpdate(userId, operations, {
        returnDocument: 'after',
        runValidators: true,
    }).select('+passwordHash');

    if (!user) {
        throw new AppError('User not found', NOT_FOUND);
    }

    return user;
};

export const changePasswordService = async (
    userId: string,
    input: ChangePasswordInput,
) => {
    const session = await mongoose.startSession();

    try {
        await session.withTransaction(async () => {
            const user = await User.findById(userId)
                .select('+passwordHash')
                .session(session);

            if (!user) {
                throw new AppError('User not found', NOT_FOUND);
            }

            if (!user.passwordHash) {
                throw new AppError(
                    'Password change is unavailable for this account',
                    CONFLICT,
                );
            }

            const isPasswordCorrect = await bcrypt.compare(
                input.currentPassword,
                user.passwordHash,
            );

            if (!isPasswordCorrect) {
                throw new AppError(
                    'Current password is incorrect',
                    UNAUTHORIZED,
                );
            }

            user.passwordHash = await bcrypt.hash(
                input.newPassword,
                BCRYPT_SALT_ROUNDS,
            );

            user.passwordResetTokenHash = undefined;
            user.passwordResetExpires = undefined;

            await user.save({session});

            await Session.deleteMany({user: userId}, {session});
        });
    } finally {
        await session.endSession();
    }
};

export const deleteAccountService = async (userId: string) => {
    const session = await mongoose.startSession();

    try {
        await session.withTransaction(async () => {
            const user = await User.findById(userId)
                .select('_id')
                .session(session);

            if (!user) {
                throw new AppError('User not found', NOT_FOUND);
            }

            const cars = await Car.find({user: userId})
                .select('_id')
                .session(session);

            const carIds = cars.map((car) => car._id);

            await Modification.deleteMany(
                {
                    car: {$in: carIds},
                },
                {session},
            );

            await AIRecommendation.deleteMany({user: userId}, {session});

            await Session.deleteMany({user: userId}, {session});

            await Car.deleteMany({user: userId}, {session});
            await CarPhoto.deleteMany({_id: {$in: carIds}}, {session});

            await User.deleteOne({_id: userId}, {session});
        });
    } finally {
        await session.endSession();
    }
};

export const getUserStatsService = async (userId: string) => {
    const cars = await Car.find({user: userId}).select('_id').lean();

    const carIds = cars.map((car) => car._id);

    const modificationStats = await getModificationStatsForCars(carIds);

    return {
        totalCars: cars.length,
        totalModifications: modificationStats.totalModifications,
        totalRecordedCost: modificationStats.totalRecordedCost,
        recordedCostCount: modificationStats.recordedCostCount,
        // Legacy alias: this total includes all statuses and is not proof of payment.
        totalMoneySpent: modificationStats.totalRecordedCost,
    };
};

export const getPublicProfileService = async (username: string) => {
    const user = await User.findOne({
        username: username.toLowerCase(),
        'privacy.publicProfile': true,
    });

    if (!user || !user.username) {
        throw new AppError('Profile not found', NOT_FOUND);
    }

    const publicGarage = user.privacy?.publicGarage ?? false;

    const profile = toPublicProfileResponse({
        id: user._id.toString(),
        username: user.username,
        displayName: user.displayName,
        bio: user.bio,
        avatarUrl: user.avatarUrl,
        createdAt: user.createdAt,
        publicGarage,
    });

    if (!publicGarage) {
        return {
            profile,
            stats: null,
            cars: [],
        };
    }

    const cars = await Car.find({user: user._id})
        .select(
            'brand model year nickname fuelType horsepower torque transmission drivetrain createdAt photo',
        )
        .sort({createdAt: -1})
        .lean();

    const carIds = cars.map((car) => car._id);

    const modificationStats = await getModificationStatsForCars(carIds);

    return {
        profile,
        stats: {
            totalCars: cars.length,
            totalModifications: modificationStats.totalModifications,
            totalRecordedCost: modificationStats.totalRecordedCost,
            recordedCostCount: modificationStats.recordedCostCount,
            // Legacy alias retained for deployed public-profile clients.
            totalMoneySpent: modificationStats.totalRecordedCost,
        },
        cars: cars.map((car) => ({
            id: car._id.toString(),
            brand: car.brand,
            model: car.model,
            year: car.year,
            nickname: car.nickname,
            fuelType: car.fuelType,
            horsepower: car.horsepower,
            torque: car.torque,
            transmission: car.transmission,
            drivetrain: car.drivetrain,
            photo: car.photo,
            createdAt: car.createdAt,
        })),
    };
};

export const updatePrimaryCarService = async (
    userId: string,
    {carId}: UpdatePrimaryCarInput,
) => {
    const session = await mongoose.startSession();

    try {
        return await session.withTransaction(async () => {
            if (carId !== null) {
                // Write to the owned car so a concurrent deletion must retry one transaction.
                const car = await Car.findOneAndUpdate(
                    {_id: carId, user: userId},
                    {$inc: {__v: 1}},
                    {session, timestamps: false},
                ).select('_id');

                if (!car) {
                    throw new AppError('Car not found', NOT_FOUND);
                }
            }

            const user = await User.findByIdAndUpdate(
                userId,
                {$set: {primaryCarId: carId}},
                {session, returnDocument: 'after'},
            ).select('primaryCarId');

            if (!user) {
                throw new AppError('User not found', NOT_FOUND);
            }

            return user.primaryCarId?.toString() ?? null;
        });
    } finally {
        await session.endSession();
    }
};

export const updateSettingsService = async (
    userId: string,
    input: UpdateSettingsInput,
) => {
    const update: Record<string, unknown> = {};

    if (input.preferences?.theme !== undefined) {
        update['preferences.theme'] = input.preferences.theme;
    }

    if (input.preferences?.emailNotifications !== undefined) {
        update['preferences.emailNotifications'] =
            input.preferences.emailNotifications;
    }

    if (input.privacy?.publicProfile !== undefined) {
        update['privacy.publicProfile'] = input.privacy.publicProfile;
    }

    if (input.privacy?.publicGarage !== undefined) {
        update['privacy.publicGarage'] = input.privacy.publicGarage;
    }

    const user = await User.findByIdAndUpdate(
        userId,
        {$set: update},
        {
            returnDocument: 'after',
            runValidators: true,
        },
    ).select('+passwordHash');

    if (!user) {
        throw new AppError('User not found', NOT_FOUND);
    }

    return user;
};
