'use client';

import {useEffect} from 'react';
import {useTheme} from 'next-themes';
import {useForm, useWatch} from 'react-hook-form';
import {toast} from 'sonner';
import {Moon, Save} from 'lucide-react';

import GlassPanel from '@/components/shared/GlassPanel';
import {Button} from '@/components/ui/button';
import {useAuth} from '@/context/AuthContext';
import {getErrorMessage} from '@/lib/errors';
import UserService from '@/services/user.service';
import type {ThemePreference, User} from '@/types/user';

type PreferencesSettingsInput = {
    theme: ThemePreference;
};

type PreferencesSettingsFormProps = {
    user: User;
};

const themeOptions: Array<{
    label: string;
    value: ThemePreference;
}> = [
    {label: 'Light', value: 'light'},
    {label: 'Dark', value: 'dark'},
    {label: 'System', value: 'system'},
];

export default function PreferencesSettingsForm({
    user,
}: PreferencesSettingsFormProps) {
    const {updateUser} = useAuth();
    const {setTheme} = useTheme();

    const {
        control,
        setValue,
        handleSubmit,
        reset,
        formState: {isDirty, isSubmitting},
    } = useForm<PreferencesSettingsInput>({
        defaultValues: {
            theme: user.preferences.theme,
        },
    });

    const selectedTheme = useWatch({
        control,
        name: 'theme',
    });

    useEffect(() => {
        reset({theme: user.preferences.theme});
    }, [reset, user.preferences.theme]);

    const onSubmit = async (data: PreferencesSettingsInput) => {
        try {
            const updatedUser = await UserService.updateSettings({
                preferences: {theme: data.theme},
            });

            updateUser(updatedUser);
            setTheme(updatedUser.preferences.theme);
            reset({theme: updatedUser.preferences.theme});

            toast.success('Theme updated successfully');
        } catch (error) {
            toast.error(getErrorMessage(error));
        }
    };

    return (
        <GlassPanel variant="solid" padding="lg">
            <div className="flex items-start gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Moon className="size-5" aria-hidden="true" />
                </div>

                <div>
                    <p className="eyebrow">Application</p>
                    <h2 className="section-title mt-2">Appearance</h2>
                    <p className="body-text mt-2">
                        Choose a light, dark or system theme.
                    </p>
                </div>
            </div>

            <form
                onSubmit={handleSubmit(onSubmit)}
                aria-busy={isSubmitting}
                className="mt-7 space-y-6"
            >
                <fieldset disabled={isSubmitting}>
                    <legend className="text-sm font-medium text-foreground">
                        Theme
                    </legend>

                    <div className="mt-3 grid grid-cols-3 gap-2">
                        {themeOptions.map((option) => {
                            const isSelected = selectedTheme === option.value;

                            return (
                                <Button
                                    key={option.value}
                                    type="button"
                                    variant={isSelected ? 'default' : 'outline'}
                                    className="h-11 min-w-0 px-2 text-xs sm:px-4 sm:text-sm"
                                    onClick={() =>
                                        setValue('theme', option.value, {
                                            shouldDirty: true,
                                        })
                                    }
                                    aria-pressed={isSelected}
                                >
                                    {option.label}
                                </Button>
                            );
                        })}
                    </div>
                    <p className="mt-3 text-sm text-muted-foreground">
                        System follows your device&apos;s appearance setting.
                    </p>
                </fieldset>

                <div className="flex justify-end border-t border-border-subtle pt-5">
                    <Button
                        type="submit"
                        disabled={isSubmitting || !isDirty}
                        className="h-11 w-full font-semibold sm:w-auto"
                    >
                        <Save className="size-4" aria-hidden="true" />
                        {isSubmitting ? 'Saving theme...' : 'Save theme'}
                    </Button>
                </div>
            </form>
        </GlassPanel>
    );
}
