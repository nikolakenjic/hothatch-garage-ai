'use client';

import {ReactNode} from 'react';
import {zodResolver} from '@hookform/resolvers/zod';
import {useForm} from 'react-hook-form';
import {toast} from 'sonner';
import {Save, UserRound} from 'lucide-react';

import GlassPanel from '@/components/shared/GlassPanel';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import {useAuth} from '@/context/AuthContext';
import {getErrorMessage} from '@/lib/errors';
import {
    profileSettingsSchema,
    type ProfileSettingsInput,
} from '@/lib/validations/profile';
import UserService from '@/services/user.service';
import {User} from '@/types/user';

type ProfileSettingsFormProps = {
    user: User;
};

export default function ProfileSettingsForm({user}: ProfileSettingsFormProps) {
    const {updateUser} = useAuth();

    const {
        register,
        handleSubmit,
        reset,
        formState: {errors, isSubmitting, isDirty},
    } = useForm<ProfileSettingsInput>({
        resolver: zodResolver(profileSettingsSchema),
        defaultValues: {
            username: user.username ?? '',
            displayName: user.displayName ?? '',
            bio: user.bio ?? '',
            avatarUrl: user.avatarUrl ?? '',
        },
    });

    const onSubmit = async (data: ProfileSettingsInput) => {
        try {
            const updatedUser = await UserService.updateProfile({
                username: data.username || undefined,
                displayName: data.displayName || null,
                bio: data.bio || null,
                avatarUrl: data.avatarUrl || null,
            });

            updateUser(updatedUser);

            reset({
                username: updatedUser.username ?? '',
                displayName: updatedUser.displayName ?? '',
                bio: updatedUser.bio ?? '',
                avatarUrl: updatedUser.avatarUrl ?? '',
            });

            toast.success('Profile updated successfully');
        } catch (error) {
            toast.error(getErrorMessage(error));
        }
    };

    return (
        <GlassPanel variant="solid" padding="lg">
            <div className="flex items-start gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <UserRound className="size-5" aria-hidden="true" />
                </div>

                <div>
                    <p className="eyebrow">Public identity</p>

                    <h2 className="section-title mt-2">Profile information</h2>

                    <p className="body-text mt-2">
                        Manage the information displayed across your account and
                        public profile.
                    </p>
                </div>
            </div>

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="mt-7 space-y-5"
                noValidate
            >
                <div className="grid gap-5 sm:grid-cols-2">
                    <FormField
                        id="display-name"
                        label="Display name"
                        error={errors.displayName?.message}
                    >
                        <Input
                            id="display-name"
                            placeholder="Nikola"
                            maxLength={50}
                            aria-invalid={Boolean(errors.displayName)}
                            aria-describedby={
                                errors.displayName ? 'display-name-error' : undefined
                            }
                            {...register('displayName')}
                            className="h-11 border-border-subtle bg-background/70"
                        />
                    </FormField>

                    <FormField
                        id="username"
                        label="Username"
                        error={errors.username?.message}
                    >
                        <Input
                            id="username"
                            placeholder="nikola_gtd"
                            maxLength={30}
                            aria-invalid={Boolean(errors.username)}
                            aria-describedby={
                                errors.username ? 'username-error' : undefined
                            }
                            {...register('username')}
                            className="h-11 border-border-subtle bg-background/70"
                        />
                    </FormField>
                </div>

                <FormField
                    id="avatar-url"
                    label="Avatar URL"
                    error={errors.avatarUrl?.message}
                >
                    <Input
                        id="avatar-url"
                        type="url"
                        placeholder="https://example.com/avatar.jpg"
                        aria-invalid={Boolean(errors.avatarUrl)}
                        aria-describedby={
                            errors.avatarUrl
                                ? 'avatar-url-help avatar-url-error'
                                : 'avatar-url-help'
                        }
                        {...register('avatarUrl')}
                        className="h-11 border-border-subtle bg-background/70"
                    />
                    <p
                        id="avatar-url-help"
                        className="text-sm text-muted-foreground"
                    >
                        Use a direct HTTP or HTTPS link to an image.
                    </p>
                </FormField>

                <FormField id="bio" label="Bio" error={errors.bio?.message}>
                    <textarea
                        id="bio"
                        rows={5}
                        placeholder="Hot hatch enthusiast focused on clean OEM+ builds."
                        maxLength={300}
                        aria-invalid={Boolean(errors.bio)}
                        aria-describedby={errors.bio ? 'bio-error' : undefined}
                        {...register('bio')}
                        className="flex w-full resize-y rounded-lg border border-border-subtle bg-background/70 px-3.5 py-3 text-sm shadow-xs outline-none placeholder:text-muted-foreground/70 focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/15"
                    />
                </FormField>

                <div className="flex justify-end border-t border-border-subtle pt-5">
                    <Button
                        type="submit"
                        size="lg"
                        disabled={isSubmitting || !isDirty}
                        className="w-full font-semibold sm:w-auto"
                    >
                        <Save className="size-4" aria-hidden="true" />

                        {isSubmitting ? 'Saving profile...' : 'Save profile'}
                    </Button>
                </div>
            </form>
        </GlassPanel>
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
            <Label htmlFor={id}>{label}</Label>

            {children}

            {error ? (
                <p
                    id={`${id}-error`}
                    role="alert"
                    className="text-sm text-destructive"
                >
                    {error}
                </p>
            ) : null}
        </div>
    );
}
