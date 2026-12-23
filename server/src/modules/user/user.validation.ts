import {z} from 'zod';
import {objectIdSchema, passwordPolicySchema} from '../../validations/common.validation';

export const updateProfileSchema = z
    .object({
        username: z
            .string()
            .trim()
            .min(3, 'Username must be at least 3 characters')
            .max(30, 'Username must be at most 30 characters')
            .regex(
                /^[a-zA-Z0-9_]+$/,
                'Username can only contain letters, numbers and underscores',
            )
            .optional(),

        displayName: z.string().trim().min(2).max(50).nullable().optional(),

        bio: z.string().trim().min(1).max(300).nullable().optional(),

        avatarUrl: z
            .string()
            .trim()
            .url('Avatar must be a valid URL')
            .refine(
                (value) => /^https?:\/\//i.test(value),
                'Avatar must use an HTTP or HTTPS URL',
            )
            .nullable()
            .optional(),
    })
    .refine(
        (data) =>
            data.username !== undefined ||
            data.displayName !== undefined ||
            data.bio !== undefined ||
            data.avatarUrl !== undefined,
        {
            message: 'At least one profile field is required',
        },
    );

export const changePasswordSchema = z.object({
    currentPassword: z
        .string({error: 'Current password is required'})
        .min(1, 'Current password is required'),
    newPassword: passwordPolicySchema,
});

export const publicProfileSchema = z.object({
    username: z
        .string()
        .min(3, 'Username must be at least 3 characters')
        .max(30, 'Username must be at most 30 characters'),
});

export const updateSettingsSchema = z
    .object({
        preferences: z
            .object({
                theme: z.enum(['light', 'dark', 'system']).optional(),
                emailNotifications: z.boolean().optional(),
            })
            .optional(),

        privacy: z
            .object({
                publicProfile: z.boolean().optional(),
                publicGarage: z.boolean().optional(),
            })
            .optional(),
    })
    .refine(
        (data) =>
            data.preferences?.theme !== undefined ||
            data.preferences?.emailNotifications !== undefined ||
            data.privacy?.publicProfile !== undefined ||
            data.privacy?.publicGarage !== undefined,
        {
            message: 'At least one settings field is required',
        },
    );

export const updatePrimaryCarSchema = z.object({
    carId: objectIdSchema.nullable(),
});

export type UpdatePrimaryCarInput = z.infer<typeof updatePrimaryCarSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type UpdateSettingsInput = z.infer<typeof updateSettingsSchema>;
export type PublicProfileInput = z.infer<typeof publicProfileSchema>;
