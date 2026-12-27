import BaseService from '@/lib/api/base.service';
import {
    ChangePasswordInput,
    PublicProfileResponse,
    UpdateProfileInput,
    UpdateSettingsInput,
    User,
    UserStats,
} from '@/types/user';

export type UserResponse = {
    message: string;
    user: User;
};

type StatsResponseData = Omit<UserStats, 'totalRecordedCost'> & {
    totalRecordedCost?: number;
    totalMoneySpent?: number;
};

export type UserStatsResponse = {
    status: string;
    data: StatsResponseData;
};

type PublicProfileApiResponse = Omit<PublicProfileResponse, 'stats'> & {
    stats: StatsResponseData | null;
};

function normalizeStats(stats: StatsResponseData): UserStats {
    return {
        totalCars: stats.totalCars,
        totalModifications: stats.totalModifications,
        // Older APIs use this legacy name for the same all-status recorded total.
        totalRecordedCost: stats.totalRecordedCost ?? stats.totalMoneySpent ?? 0,
        recordedCostCount: stats.recordedCostCount,
    };
}

export default class UserService {
    static readonly ENDPOINT = '/users';

    static async getPublicProfile(
        username: string,
    ): Promise<PublicProfileResponse> {
        const response = await BaseService.get<PublicProfileApiResponse>(
            `${this.ENDPOINT}/${encodeURIComponent(username)}`,
        );

        return {
            ...response,
            stats: response.stats ? normalizeStats(response.stats) : null,
        };
    }

    static async updateProfile(data: UpdateProfileInput): Promise<User> {
        const response = await BaseService.update<UserResponse>(
            `${this.ENDPOINT}/me/profile`,
            data,
        );

        return response.user;
    }

    static async updateSettings(data: UpdateSettingsInput): Promise<User> {
        const response = await BaseService.update<UserResponse>(
            `${this.ENDPOINT}/me/settings`,
            data,
        );

        return response.user;
    }

    static async updatePrimaryCar(carId: string | null): Promise<void> {
        await BaseService.update(`${this.ENDPOINT}/me/primary-car`, {carId});
    }

    static async changePassword(data: ChangePasswordInput): Promise<void> {
        await BaseService.update(`${this.ENDPOINT}/me/password`, data);
    }

    static async deleteAccount(): Promise<void> {
        await BaseService.remove(`${this.ENDPOINT}/me`);
    }

    static async getStats(): Promise<UserStats> {
        const response = await BaseService.get<UserStatsResponse>(
            `${this.ENDPOINT}/me/stats`,
        );

        return normalizeStats(response.data);
    }
}
