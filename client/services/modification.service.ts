import BaseService from '@/lib/api/base.service';
import type {ModificationSummary} from '@/lib/modification-summary';
import {
    Modification,
    CreateModificationInput,
    UpdateModificationInput,
} from '@/types/modification';
import {AxiosRequestConfig} from 'axios';

type ModificationsResponse = {
    message: string;
    count: number;
    data: {
        modifications: Modification[];
    };
};

type ModificationResponse = {
    message: string;
    data: {
        modification: Modification;
    };
};

type SummaryResponse = {
    data: {summary: ModificationSummary};
};

type RecentModificationsResponse = {
    data: {recentModifications: Modification[]};
};

export default class ModificationService {
    static readonly ENDPOINT = '/modifications';

    static async getSummary(config?: AxiosRequestConfig): Promise<ModificationSummary> {
        const response = await BaseService.get<SummaryResponse>(
            `${this.ENDPOINT}/summary`,
            config,
        );
        return response.data.summary;
    }

    static async getRecent(config?: AxiosRequestConfig): Promise<Modification[]> {
        const response = await BaseService.get<RecentModificationsResponse>(
            `${this.ENDPOINT}/recent`,
            config,
        );
        return response.data.recentModifications;
    }

    static async getModifications(
        carId: string,
        config?: AxiosRequestConfig,
    ): Promise<Modification[]> {
        const response = await BaseService.get<ModificationsResponse>(
            `${this.ENDPOINT}/${carId}`,
            config,
        );

        return response.data.modifications;
    }

    static async createModification(
        carId: string,
        data: CreateModificationInput,
        config?: AxiosRequestConfig,
    ): Promise<Modification> {
        const response = await BaseService.create<ModificationResponse>(
            `${this.ENDPOINT}/${carId}`,
            data,
            config,
        );

        return response.data.modification;
    }

    static async updateModification(
        modId: string,
        body: UpdateModificationInput,
        config?: AxiosRequestConfig,
    ): Promise<Modification> {
        const response = await BaseService.update<ModificationResponse>(
            `${this.ENDPOINT}/${modId}`,
            body,
            config,
        );

        return response.data.modification;
    }

    static async deleteModification(
        modId: string,
        config?: AxiosRequestConfig,
    ): Promise<void> {
        await BaseService.remove(`${this.ENDPOINT}/${modId}`, config);
    }
}
