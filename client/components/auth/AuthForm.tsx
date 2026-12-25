'use client';

import {LoaderCircle} from 'lucide-react';
import PasswordInput from '@/components/auth/PasswordInput';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import {FieldValues, Path, UseFormReturn} from 'react-hook-form';

export type Field<T extends FieldValues> = {
    name: Path<T>;
    label: string;
    type?: 'text' | 'email' | 'password';
    autoComplete?: 'current-password' | 'new-password' | 'email';
    placeholder?: string;
};

type AuthFormProps<T extends FieldValues> = {
    fields: Field<T>[];
    submitText: string;
    submitLoadingText: string;
    form: UseFormReturn<T>;
    onSubmit: (data: T) => Promise<void>;
    secondaryAction?: React.ReactNode;
};

export default function AuthForm<T extends FieldValues>({
    fields,
    submitText,
    submitLoadingText,
    form,
    onSubmit,
    secondaryAction,
}: AuthFormProps<T>) {
    const {
        register,
        handleSubmit,
        formState: {errors, isSubmitting},
    } = form;

    const getFieldError = (fieldName: Path<T>): string | undefined => {
        const error = errors[fieldName];

        return typeof error?.message === 'string' ? error.message : undefined;
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5"
            noValidate
        >
            <fieldset disabled={isSubmitting} className="space-y-4">
                {fields.map((field) => {
                    const errorMessage = getFieldError(field.name);
                    const inputProps = {
                        ...register(field.name),
                        id: field.name,
                        autoComplete: field.autoComplete,
                        placeholder: field.placeholder,
                        'aria-invalid': Boolean(errorMessage),
                        'aria-describedby': errorMessage
                            ? `${field.name}-error`
                            : undefined,
                        className:
                            'h-11 border-border-subtle bg-background/70 px-3.5 shadow-xs transition-[border-color,box-shadow,background-color] duration-200 placeholder:text-muted-foreground/70 hover:border-border-strong',
                    };

                    return (
                        <div key={field.name} className="space-y-2">
                            <Label
                                htmlFor={field.name}
                                className="text-sm font-medium text-foreground"
                            >
                                {field.label}
                            </Label>

                            {field.type === 'password' ? (
                                <PasswordInput
                                    {...inputProps}
                                    label={field.label}
                                    showRequirements={field.autoComplete === 'new-password'}
                                />
                            ) : (
                                <Input {...inputProps} type={field.type ?? 'text'} />
                            )}

                            {errorMessage ? (
                                <p
                                    id={`${field.name}-error`}
                                    role="alert"
                                    className="text-sm text-destructive"
                                >
                                    {errorMessage}
                                </p>
                            ) : null}
                        </div>
                    );
                })}
            </fieldset>

            <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="min-h-12 w-full font-semibold"
            >
                {isSubmitting ? <LoaderCircle className="size-4 animate-spin motion-reduce:animate-none" aria-hidden="true" /> : null}
                {isSubmitting ? submitLoadingText : submitText}
            </Button>

            {secondaryAction ? (
                <div className="pt-1">{secondaryAction}</div>
            ) : null}
        </form>
    );
}
