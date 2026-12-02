import {z} from 'zod';

import type {CreateCarInput} from '@/types/car';

export const fuelTypes = ['petrol', 'diesel', 'hybrid', 'electric'] as const;
export const transmissionTypes = ['manual', 'automatic'] as const;
export const drivetrainTypes = ['fwd', 'rwd', 'awd'] as const;
export const maximumModelYear = new Date().getFullYear() + 1;

const optionalWholeNumber = (label: string, maximum: number) =>
    z
        .string()
        .trim()
        .transform((value) => (value === '' ? undefined : Number(value)))
        .pipe(
            z
                .number({error: `Enter a valid ${label.toLowerCase()}`})
                .int(`${label} must be a whole number`)
                .min(1, `${label} must be at least 1`)
                .max(maximum, `${label} must not exceed ${maximum}`)
                .optional(),
        );

export const carFormSchema = z.object({
    brand: z.string().trim().min(1, 'Brand is required').max(50),
    model: z.string().trim().min(1, 'Model is required').max(50),
    year: z
        .string()
        .trim()
        .min(1, 'Model year is required')
        .transform(Number)
        .pipe(
            z
                .number({error: 'Enter a valid model year'})
                .int('Year must be a whole number')
                .min(1900, 'Year must be 1900 or newer')
                .max(maximumModelYear, `Year cannot be later than ${maximumModelYear}`),
        ),
    nickname: z.string().trim().max(50).transform((value) => value || undefined),
    fuelType: z.enum(['', ...fuelTypes]).transform((value) => value || undefined),
    horsepower: optionalWholeNumber('Horsepower', 2000),
    torque: optionalWholeNumber('Torque', 3000),
    transmission: z.enum(['', ...transmissionTypes]).transform((value) => value || undefined),
    drivetrain: z.enum(['', ...drivetrainTypes]).transform((value) => value || undefined),
});

export type CarFormInput = z.input<typeof carFormSchema>;
export type CarFormValues = z.output<typeof carFormSchema>;

export function getCarFormDefaults(car?: CreateCarInput): CarFormInput {
    return {
        brand: car?.brand ?? '',
        model: car?.model ?? '',
        year: String(car?.year ?? new Date().getFullYear()),
        nickname: car?.nickname ?? '',
        fuelType: car?.fuelType ?? '',
        horsepower: car?.horsepower?.toString() ?? '',
        torque: car?.torque?.toString() ?? '',
        transmission: car?.transmission ?? '',
        drivetrain: car?.drivetrain ?? '',
    };
}
