'use client';

import {ReactNode, useState} from 'react';
import Image from 'next/image';
import {CalendarDays, CarFront, Globe2, LockKeyhole} from 'lucide-react';

import GlassPanel from '@/components/shared/GlassPanel';
import {PublicProfile} from '@/types/user';

type PublicProfileHeaderProps = {
    profile: PublicProfile;
};

const memberSinceFormatter = new Intl.DateTimeFormat('en-GB', {
    month: 'long',
    year: 'numeric',
});

function getAvatarUrl(value: string | undefined): string | null {
    if (!value) {
        return null;
    }

    try {
        const url = new URL(value);
        return url.protocol === 'http:' || url.protocol === 'https:'
            ? url.href
            : null;
    } catch {
        return null;
    }
}

export default function PublicProfileHeader({
    profile,
}: PublicProfileHeaderProps) {
    const [failedAvatarUrl, setFailedAvatarUrl] = useState<string | null>(null);
    const avatarUrl = getAvatarUrl(profile.avatarUrl);
    const displayName = profile.displayName?.trim() || profile.username;
    const initial = displayName.charAt(0).toUpperCase();

    return (
        <GlassPanel variant="elevated" padding="lg">
            <div className="flex min-w-0 flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="flex min-w-0 flex-1 flex-col gap-5 sm:flex-row sm:items-start">
                    {avatarUrl && failedAvatarUrl !== avatarUrl ? (
                        <Image
                            src={avatarUrl}
                            alt={`${displayName} profile`}
                            width={96}
                            height={96}
                            unoptimized
                            referrerPolicy="no-referrer"
                            onError={() => setFailedAvatarUrl(avatarUrl)}
                            className="size-24 shrink-0 rounded-3xl border border-border-subtle object-cover shadow-sm"
                        />
                    ) : (
                        <div className="flex size-24 shrink-0 items-center justify-center rounded-3xl border border-border-subtle bg-primary/10 font-heading text-3xl font-black text-primary shadow-sm">
                            {initial}
                        </div>
                    )}

                    <div className="min-w-0">
                        <p className="eyebrow">Public profile</p>

                        <h1 className="page-title mt-3 [overflow-wrap:anywhere]">
                            {displayName}
                        </h1>

                        <p className="mt-2 text-sm font-medium text-primary [overflow-wrap:anywhere]">
                            @{profile.username}
                        </p>

                        {profile.bio ? (
                            <p className="body-large mt-4 max-w-2xl whitespace-pre-wrap [overflow-wrap:anywhere]">
                                {profile.bio}
                            </p>
                        ) : (
                            <p className="body-text mt-4">
                                This user has not added a bio yet.
                            </p>
                        )}

                        <div className="mt-5 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                            <CalendarDays
                                className="size-4 shrink-0"
                                aria-hidden="true"
                            />
                            Member since{' '}
                            {memberSinceFormatter.format(
                                new Date(profile.createdAt),
                            )}
                        </div>
                    </div>
                </div>

                <div className="grid shrink-0 gap-3 sm:grid-cols-2 lg:w-60 lg:grid-cols-1">
                    <ProfileBadge
                        icon={<Globe2 className="size-4" aria-hidden="true" />}
                        label="Profile"
                        value="Public"
                    />

                    <ProfileBadge
                        icon={
                            profile.publicGarage ? (
                                <CarFront
                                    className="size-4"
                                    aria-hidden="true"
                                />
                            ) : (
                                <LockKeyhole
                                    className="size-4"
                                    aria-hidden="true"
                                />
                            )
                        }
                        label="Garage"
                        value={profile.publicGarage ? 'Public' : 'Private'}
                    />
                </div>
            </div>
        </GlassPanel>
    );
}

type ProfileBadgeProps = {
    icon: ReactNode;
    label: string;
    value: string;
};

function ProfileBadge({icon, label, value}: ProfileBadgeProps) {
    return (
        <div className="rounded-xl border border-border-subtle bg-surface px-4 py-3">
            <div className="flex items-center gap-2 text-muted-foreground">
                {icon}
                <span className="caption">{label}</span>
            </div>

            <p className="mt-2 text-sm font-semibold text-foreground">
                {value}
            </p>
        </div>
    );
}
