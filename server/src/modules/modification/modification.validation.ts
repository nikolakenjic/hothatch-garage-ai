import {z} from 'zod';
import {objectIdSchema} from '../../validations/common.validation';

const modificationCategorySchema = z.enum([
    'performance',
    'suspension',
    'brakes',
    'wheels',
    'exterior',
    'interior',
    'maintenance',
    'other',
]);

const modificationStatusSchema = z.enum([
    'planned',
    'ordered',
    'installed',
    'removed',
]);

const modificationCostSchema = z
    .number()
    .min(0, 'Cost cannot be negative')
    .multipleOf(0.01, 'Cost must have at most two decimal places');

export const createModificationSchema = z.object({
    title: z.string().trim().min(1, 'Title is required').max(120),
    description: z.string().trim().max(1000).optional(),
    category: modificationCategorySchema,
    status: modificationStatusSchema.optional(),
    cost: modificationCostSchema.optional(),
    installedAt: z.string().pipe(z.coerce.date()).optional(),
    brand: z.string().trim().max(80).optional(),
    partNumber: z.string().trim().max(80).optional(),
    mileage: z.number().min(0).optional(),
    notes: z.string().trim().max(1000).optional(),
});

export const updateModificationSchema = createModificationSchema
    .partial()
    .extend({
        cost: modificationCostSchema.nullable().optional(),
    })
    .refine(
        (data) => Object.values(data).some((value) => value !== undefined),
        {
            message: 'At least one field must be provided',
        },
    );

export const modificationIdParamsSchema = z.object({
    id: objectIdSchema,
});

export const carIdParamsSchema = z.object({
    carId: objectIdSchema,
});

export type CreateModificationInput = z.infer<typeof createModificationSchema>;

export type UpdateModificationInput = z.infer<typeof updateModificationSchema>;
