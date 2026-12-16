import {z} from 'zod';

import {modificationCategories, modificationStatuses} from '@/lib/modification-options';

export const modificationFormSchema = z.object({
    title: z.string().trim().min(1, 'Title is required').max(120),
    category: z.enum(modificationCategories),
    status: z.enum(modificationStatuses),
    cost: z
        .string()
        .trim()
        .transform((value) => (value === '' ? undefined : Number(value)))
        .pipe(
            z
                .number({error: 'Enter a valid cost'})
                .min(0, 'Cost cannot be negative')
                .multipleOf(0.01, 'Cost must have at most two decimal places')
                .optional(),
        ),
});

export type ModificationFormInput = z.input<typeof modificationFormSchema>;
export type ModificationFormValues = z.output<typeof modificationFormSchema>;

export function getModificationFormDefaults(
    modification?: ModificationFormValues,
): ModificationFormInput {
    return {
        title: modification?.title ?? '',
        category: modification?.category ?? 'performance',
        status: modification?.status ?? 'planned',
        cost: modification?.cost?.toString() ?? '',
    };
}
