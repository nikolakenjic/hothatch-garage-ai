import {z} from 'zod';

export const profileSettingsSchema = z.object({
    username: z
        .string()
        .trim()
        .min(3, 'Username must be at least 3 characters')
        .max(30, 'Username must be at most 30 characters')
        .regex(
            /^[a-zA-Z0-9_]+$/,
            'Username can only contain letters, numbers and underscores',
        )
        .or(z.literal('')),

    displayName: z
        .string()
        .trim()
        .max(50, 'Display name must be at most 50 characters')
        .refine(
            (value) => value.length === 0 || value.length >= 2,
            'Display name must be at least 2 characters',
        ),

    bio: z.string().trim().max(300, 'Bio must be at most 300 characters'),

    avatarUrl: z
        .string()
        .trim()
        .url('Avatar must be a valid URL')
        .refine(
            (value) => /^https?:\/\//i.test(value),
            'Avatar must use an HTTP or HTTPS URL',
        )
        .or(z.literal('')),
});

export type ProfileSettingsInput = z.infer<typeof profileSettingsSchema>;

