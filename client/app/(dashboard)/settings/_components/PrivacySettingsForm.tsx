'use client';

import {useEffect} from 'react';
import Link from 'next/link';
import {useForm, useWatch} from 'react-hook-form';
import {toast} from 'sonner';
import {ExternalLink, Eye, Save, ShieldCheck} from 'lucide-react';

import GlassPanel from '@/components/shared/GlassPanel';
import {Button} from '@/components/ui/button';
import {useAuth} from '@/context/AuthContext';
import {getErrorMessage} from '@/lib/errors';
import UserService from '@/services/user.service';
import {User} from '@/types/user';

type PrivacySettingsInput = {
    publicProfile: boolean;
    publicGarage: boolean;
};

type PrivacySettingsFormProps = {
    user: User;
};

export default function PrivacySettingsForm({user}: PrivacySettingsFormProps) {
    const {updateUser} = useAuth();

    const {
        control,
        setValue,
        handleSubmit,
        reset,
        formState: {isDirty, isSubmitting},
    } = useForm<PrivacySettingsInput>({
        defaultValues: {
            publicProfile: user.privacy.publicProfile,
            publicGarage: user.privacy.publicProfile && user.privacy.publicGarage,
        },
    });

    const publicProfile = useWatch({
        control,
        name: 'publicProfile',
    });

    const publicGarage = useWatch({
        control,
        name: 'publicGarage',
    });

    useEffect(() => {
        reset({
            publicProfile: user.privacy.publicProfile,
            publicGarage: user.privacy.publicProfile && user.privacy.publicGarage,
        });
    }, [reset, user.privacy.publicProfile, user.privacy.publicGarage]);

    const togglePublicProfile = () => {
        const nextPublicProfile = !publicProfile;
        setValue('publicProfile', nextPublicProfile, {shouldDirty: true});

        if (!nextPublicProfile) {
            setValue('publicGarage', false, {shouldDirty: true});
        }
    };

    const onSubmit = async (data: PrivacySettingsInput) => {
        try {
            const updatedUser = await UserService.updateSettings({
                privacy: {
                    publicProfile: data.publicProfile,
                    publicGarage: data.publicProfile && data.publicGarage,
                },
            });

            updateUser(updatedUser);

            reset({
                publicProfile: updatedUser.privacy.publicProfile,
                publicGarage: updatedUser.privacy.publicProfile && updatedUser.privacy.publicGarage,
            });

            toast.success('Privacy settings updated successfully');
        } catch (error) {
            toast.error(getErrorMessage(error));
        }
    };

    return (
        <GlassPanel variant="solid" padding="lg">
            <div className="flex items-start gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <ShieldCheck className="size-5" aria-hidden="true" />
                </div>

                <div>
                    <p className="eyebrow">Visibility</p>

                    <h2 className="section-title mt-2">Privacy</h2>

                    <p className="body-text mt-2">
                        Control what other users can view on your profile.
                    </p>
                </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} aria-busy={isSubmitting} className="mt-7 space-y-4">
                <PrivacyOption
                    title="Public profile"
                    description="Allow people to open your profile using your username."
                    enabled={publicProfile}
                    disabled={isSubmitting}
                    onToggle={togglePublicProfile}
                />

                <PrivacyOption
                    title="Public garage"
                    description="Allow visitors to see your vehicles, modification count, and recorded modification costs on your public profile."
                    enabled={publicGarage}
                    disabled={isSubmitting || !publicProfile}
                    onToggle={() =>
                        setValue('publicGarage', !publicGarage, {
                            shouldDirty: true,
                        })
                    }
                />

                <p className="text-sm leading-6 text-muted-foreground">
                    Making your profile private also makes your garage private.
                    Changes take effect when you save.
                </p>

                <div className="flex justify-end border-t border-border-subtle pt-5">
                    <Button
                        type="submit"
                        disabled={isSubmitting || !isDirty}
                        className="h-11 w-full font-semibold sm:w-auto"
                    >
                        <Save className="size-4" aria-hidden="true" />

                        {isSubmitting ? 'Saving privacy...' : 'Save privacy'}
                    </Button>
                </div>
            </form>

            <div className="mt-5 space-y-3 border-t border-border-subtle pt-5">
                {user.username && user.privacy.publicProfile ? (
                    <Button asChild variant="outline" className="h-11 w-full">
                        <Link
                            href={`/u/${encodeURIComponent(user.username)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            prefetch={false}
                        >
                            <ExternalLink className="size-4" aria-hidden="true" />
                            View public profile
                            <span className="sr-only"> (opens in a new tab)</span>
                        </Link>
                    </Button>
                ) : (
                    <p className="text-sm text-muted-foreground">
                        {!user.username
                            ? 'Add a username in Profile information to get your public profile link.'
                            : 'Your profile is currently private.'}
                    </p>
                )}
                <p className="text-xs leading-5 text-muted-foreground">
                    The profile link reflects your saved privacy settings.
                </p>
            </div>
        </GlassPanel>
    );
}

type PrivacyOptionProps = {
    title: string;
    description: string;
    enabled: boolean;
    disabled?: boolean;
    onToggle: () => void;
};

function PrivacyOption({
    title,
    description,
    enabled,
    disabled = false,
    onToggle,
}: PrivacyOptionProps) {
    return (
        <div className="flex flex-col items-stretch gap-3 rounded-xl border border-border-subtle bg-surface-muted/40 p-4 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
            <div className="flex min-w-0 flex-1 gap-3">
                <Eye
                    className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                    aria-hidden="true"
                />

                <div className="min-w-0 [overflow-wrap:anywhere]">
                    <p className="text-sm font-medium text-foreground">
                        {title}
                    </p>

                    <p className="mt-1 text-sm leading-6 text-muted-foreground">
                        {description}
                    </p>
                </div>
            </div>

            <Button
                type="button"
                size="sm"
                className="h-11 w-full min-w-20 sm:w-auto"
                aria-label={title}
                variant={enabled ? 'default' : 'outline'}
                disabled={disabled}
                onClick={onToggle}
                aria-pressed={enabled}
            >
                {enabled ? 'Public' : 'Private'}
            </Button>
        </div>
    );
}
