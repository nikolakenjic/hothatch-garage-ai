import {z} from 'zod';
import {objectIdSchema} from '../../validations/common.validation';
import {AIRecommendationType} from './ai.types';

// Keep in sync with AI_INPUT_LIMIT in the frontend.
const AI_INPUT_LIMIT = 500;
const requiredString = (message: string) =>
    z.string({error: message}).trim().min(1, message).max(AI_INPUT_LIMIT, `Use up to ${AI_INPUT_LIMIT} characters`);

export const recommendCarSchema = z.object({
    budget: requiredString('Budget is required'),
    fuel: requiredString('Fuel type is required'),
    use: requiredString('Use case is required'),
});

export const aiCarParamsSchema = z.object({
    carId: objectIdSchema,
});

export const buildPlanSchema = z.object({
    budget: requiredString('Budget is required'),
    goal: requiredString('Goal is required'),
});

export const nextUpgradeSchema = z.object({
    budget: requiredString('Budget is required'),
    goal: requiredString('Goal is required'),
});

export const buildReviewSchema = z.object({
    goal: requiredString('Goal is required'),
});

export const costAnalysisSchema = z.object({
    budget: requiredString('Budget is required'),
    goal: requiredString('Goal is required'),
});

const paginationSchema = z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(50).default(20),
});

export const recommendationsQuerySchema = paginationSchema.extend({
    type: z.nativeEnum(AIRecommendationType).optional(),
});

export const recommendationsByCarQuerySchema = paginationSchema;

export type RecommendCarInput = z.infer<typeof recommendCarSchema>;
export type BuildPlanInput = z.infer<typeof buildPlanSchema>;
export type NextUpgradeInput = z.infer<typeof nextUpgradeSchema>;
export type BuildReviewInput = z.infer<typeof buildReviewSchema>;
export type CostAnalysisInput = z.infer<typeof costAnalysisSchema>;

export type RecommendationsQuery = z.infer<typeof recommendationsQuerySchema>;
export type RecommendationsByCarQuery = z.infer<
    typeof recommendationsByCarQuerySchema
>;
