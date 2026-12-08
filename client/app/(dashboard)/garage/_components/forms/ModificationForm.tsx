'use client';

import {useId, type ReactNode} from 'react';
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
import {getErrorMessage} from '@/lib/errors';
import {
    modificationCategories,
    modificationCategoryLabels,
    modificationStatuses,
    modificationStatusLabels,
} from '@/lib/modification-options';
import {
    getModificationFormDefaults,
    modificationFormSchema,
    type ModificationFormInput,
    type ModificationFormValues,
} from '@/lib/validations/modification';
import type {Modification} from '@/types/modification';

type ModificationFormProps = {
    modification?: Modification;
    onSubmit: (data: ModificationFormValues) => Promise<void>;
    onSuccess?: () => void;
    onSavingChange?: (isSaving: boolean) => void;
    submitLabel: string;
    pendingLabel: string;
};

export default function ModificationForm({
    modification,
    onSubmit,
    onSuccess,
    onSavingChange,
    submitLabel,
    pendingLabel,
}: ModificationFormProps) {
    const formId = useId();
    const {
        register,
        control,
        handleSubmit,
        reset,
        formState: {errors, isSubmitting},
    } = useForm<ModificationFormInput, unknown, ModificationFormValues>({
        resolver: zodResolver(modificationFormSchema),
        defaultValues: getModificationFormDefaults(modification),
    });

    const fieldId = (name: keyof ModificationFormInput) => `${formId}-${name}`;
    const fieldAria = (name: keyof ModificationFormInput) => ({
        'aria-invalid': Boolean(errors[name]),
        'aria-describedby': errors[name] ? `${fieldId(name)}-error` : undefined,
    });

    const save = async (data: ModificationFormValues) => {
        onSavingChange?.(true);
        try {
            await onSubmit(data);
            reset(getModificationFormDefaults(modification ? data : undefined));
            onSuccess?.();
        } catch (error) {
            toast.error(getErrorMessage(error));
        } finally {
            onSavingChange?.(false);
        }
    };

    return (
        <form onSubmit={handleSubmit(save)} className="space-y-5" noValidate>
            <fieldset disabled={isSubmitting} className="space-y-5">
                <FormField
                    id={fieldId('title')}
                    label="Title"
                    error={errors.title?.message}
                >
                    <Input
                        id={fieldId('title')}
                        placeholder="Performance intake"
                        maxLength={120}
                        {...register('title')}
                        {...fieldAria('title')}
                        className="h-11 border-border-subtle bg-background/70"
                    />
                </FormField>

                <FormField
                    id={fieldId('category')}
                    label="Category"
                    error={errors.category?.message}
                >
                    <Controller
                        name="category"
                        control={control}
                        render={({field}) => (
                            <Select
                                value={field.value}
                                onValueChange={field.onChange}
                                disabled={isSubmitting}
                            >
                                <SelectTrigger
                                    id={fieldId('category')}
                                    ref={field.ref}
                                    onBlur={field.onBlur}
                                    {...fieldAria('category')}
                                    className="h-11 w-full border-border-subtle bg-background/70 data-[size=default]:h-11"
                                >
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {modificationCategories.map((category) => (
                                        <SelectItem key={category} value={category}>
                                            {modificationCategoryLabels[category]}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        )}
                    />
                </FormField>

                <FormField
                    id={fieldId('status')}
                    label="Status"
                    error={errors.status?.message}
                >
                    <Controller
                        name="status"
                        control={control}
                        render={({field}) => (
                            <Select
                                value={field.value}
                                onValueChange={field.onChange}
                                disabled={isSubmitting}
                            >
                                <SelectTrigger
                                    id={fieldId('status')}
                                    ref={field.ref}
                                    onBlur={field.onBlur}
                                    {...fieldAria('status')}
                                    className="h-11 w-full border-border-subtle bg-background/70 data-[size=default]:h-11"
                                >
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {modificationStatuses.map((status) => (
                                        <SelectItem key={status} value={status}>
                                            {modificationStatusLabels[status]}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        )}
                    />
                    <p className="text-xs text-muted-foreground">
                        Choose Installed once the upgrade is fitted to the vehicle.
                    </p>
                </FormField>

                <FormField
                    id={fieldId('cost')}
                    label="Cost (EUR)"
                    error={errors.cost?.message}
                >
                    <Input
                        id={fieldId('cost')}
                        type="number"
                        min={0}
                        step="0.01"
                        inputMode="decimal"
                        placeholder="Optional"
                        {...register('cost')}
                        {...fieldAria('cost')}
                        className="h-11 border-border-subtle bg-background/70"
                    />
                </FormField>
            </fieldset>

            <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="w-full font-semibold"
            >
                {isSubmitting ? pendingLabel : submitLabel}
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
