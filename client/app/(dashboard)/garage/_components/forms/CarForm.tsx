'use client';

import {useId, useState, type ReactNode} from 'react';
import {Controller, useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {toast} from 'sonner';

import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {ownedVehiclePhotoUrl} from '@/lib/cars/photo';
import {getErrorMessage} from '@/lib/errors';
import {
    carFormSchema,
    getCarFormDefaults,
    maximumModelYear,
    type CarFormInput,
    type CarFormValues,
} from '@/lib/validations/car';
import type {Car} from '@/types/car';

import CarPhotoField, {type PhotoChange} from './CarPhotoField';

const selectFields = [
    {
        name: 'fuelType',
        label: 'Fuel type',
        options: [
            {value: 'petrol', label: 'Petrol'},
            {value: 'diesel', label: 'Diesel'},
            {value: 'hybrid', label: 'Hybrid'},
            {value: 'electric', label: 'Electric'},
        ],
    },
    {
        name: 'transmission',
        label: 'Transmission',
        options: [
            {value: 'manual', label: 'Manual'},
            {value: 'automatic', label: 'Automatic'},
        ],
    },
    {
        name: 'drivetrain',
        label: 'Drivetrain',
        options: [
            {value: 'fwd', label: 'Front-wheel drive'},
            {value: 'rwd', label: 'Rear-wheel drive'},
            {value: 'awd', label: 'All-wheel drive'},
        ],
    },
] as const;

const numberFields = [
    {name: 'horsepower', label: 'Power (hp)', maximum: 2000, placeholder: '184'},
    {name: 'torque', label: 'Torque (Nm)', maximum: 3000, placeholder: '380'},
] as const;

const inputClassName = 'h-11 border-border-subtle bg-background/70 px-3.5';

type CarFormProps = {
    car?: Car;
    onSubmit: (data: CarFormValues, photo: PhotoChange, detailsChanged: boolean) => Promise<void>;
    onSuccess?: () => void;
    onSavingChange?: (isSaving: boolean) => void;
    submitLabel: string;
    pendingLabel: string;
};

export default function CarForm({
    car,
    onSubmit,
    onSuccess,
    onSavingChange,
    submitLabel,
    pendingLabel,
}: CarFormProps) {
    const formId = useId();
    const [photoChange, setPhotoChange] = useState<PhotoChange>();
    const {
        register,
        control,
        handleSubmit,
        reset,
        formState: {errors, isDirty, isSubmitting},
    } = useForm<CarFormInput, unknown, CarFormValues>({
        resolver: zodResolver(carFormSchema),
        defaultValues: getCarFormDefaults(car),
    });

    const fieldId = (name: keyof CarFormInput) => `${formId}-${name}`;
    const fieldAria = (name: keyof CarFormInput) => ({
        'aria-invalid': Boolean(errors[name]),
        'aria-describedby': errors[name] ? `${fieldId(name)}-error` : undefined,
    });

    const save = async (data: CarFormValues) => {
        onSavingChange?.(true);
        try {
            await onSubmit(data, photoChange, isDirty);
            reset(getCarFormDefaults(car ? data : undefined));
            setPhotoChange(undefined);
            onSuccess?.();
        } catch (error) {
            toast.error(getErrorMessage(error));
        } finally {
            onSavingChange?.(false);
        }
    };

    return (
        <form onSubmit={handleSubmit(save)} className="space-y-6" noValidate>
            <fieldset disabled={isSubmitting} className="space-y-4">
                <legend className="mb-2 text-sm font-semibold text-foreground">
                    Vehicle basics
                </legend>
                <p className="text-sm text-muted-foreground">
                    Brand, model and model year are required.
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                    <FormField
                        id={fieldId('brand')}
                        label="Brand"
                        error={errors.brand?.message}
                    >
                        <Input
                            id={fieldId('brand')}
                            placeholder="Volkswagen"
                            maxLength={50}
                            autoComplete="off"
                            {...register('brand')}
                            {...fieldAria('brand')}
                            className={inputClassName}
                        />
                    </FormField>
                    <FormField
                        id={fieldId('model')}
                        label="Model"
                        error={errors.model?.message}
                    >
                        <Input
                            id={fieldId('model')}
                            placeholder="Golf GTD"
                            maxLength={50}
                            autoComplete="off"
                            {...register('model')}
                            {...fieldAria('model')}
                            className={inputClassName}
                        />
                    </FormField>
                    <FormField
                        id={fieldId('year')}
                        label="Model year"
                        error={errors.year?.message}
                    >
                        <Input
                            id={fieldId('year')}
                            type="number"
                            min={1900}
                            max={maximumModelYear}
                            step={1}
                            inputMode="numeric"
                            {...register('year')}
                            {...fieldAria('year')}
                            className={inputClassName}
                        />
                    </FormField>
                    <FormField
                        id={fieldId('nickname')}
                        label="Nickname (optional)"
                        error={errors.nickname?.message}
                    >
                        <Input
                            id={fieldId('nickname')}
                            placeholder="Daily driver"
                            maxLength={50}
                            {...register('nickname')}
                            {...fieldAria('nickname')}
                            className={inputClassName}
                        />
                    </FormField>
                </div>
            </fieldset>

            <CarPhotoField
                existingPhoto={ownedVehiclePhotoUrl(car)}
                change={photoChange}
                disabled={isSubmitting}
                onChange={setPhotoChange}
            />

            <fieldset disabled={isSubmitting} className="space-y-4 border-t border-border-subtle pt-4">
                <legend className="px-1 text-sm font-semibold text-foreground">
                    Specifications (optional)
                </legend>
                <p className="text-sm text-muted-foreground">
                    Add the details you know. You can complete them later.
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                    {selectFields.map(({name, label, options}) => (
                        <FormField
                            key={name}
                            id={fieldId(name)}
                            label={label}
                            error={errors[name]?.message}
                        >
                            <Controller
                                name={name}
                                control={control}
                                render={({field}) => (
                                    <Select
                                        value={field.value || 'not-set'}
                                        onValueChange={(value) =>
                                            field.onChange(value === 'not-set' ? '' : value)
                                        }
                                        disabled={isSubmitting}
                                    >
                                        <SelectTrigger
                                            id={fieldId(name)}
                                            ref={field.ref}
                                            onBlur={field.onBlur}
                                            {...fieldAria(name)}
                                            className="h-11 w-full border-border-subtle bg-background/70 data-[size=default]:h-11"
                                        >
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="not-set">Not specified</SelectItem>
                                            {options.map((option) => (
                                                <SelectItem key={option.value} value={option.value}>
                                                    {option.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                )}
                            />
                        </FormField>
                    ))}
                    {numberFields.map(({name, label, maximum, placeholder}) => (
                        <FormField
                            key={name}
                            id={fieldId(name)}
                            label={label}
                            error={errors[name]?.message}
                        >
                            <Input
                                id={fieldId(name)}
                                type="number"
                                min={1}
                                max={maximum}
                                step={1}
                                inputMode="numeric"
                                placeholder={placeholder}
                                {...register(name)}
                                {...fieldAria(name)}
                                className={inputClassName}
                            />
                        </FormField>
                    ))}
                </div>
            </fieldset>

            <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="w-full font-semibold"
            >
                {isSubmitting ? (typeof photoChange === 'object' ? 'Saving vehicle and photo…' : pendingLabel) : submitLabel}
            </Button>
        </form>
    );
}

type FormFieldProps = {
    id: string;
    label: string;
    error?: string;
    children: ReactNode;
};

function FormField({id, label, error, children}: FormFieldProps) {
    return (
        <div className="space-y-2">
            <Label htmlFor={id} className="text-sm font-medium text-foreground">
                {label}
            </Label>
            {children}
            {error ? (
                <p id={`${id}-error`} role="alert" className="text-sm text-destructive">
                    {error}
                </p>
            ) : null}
        </div>
    );
}
