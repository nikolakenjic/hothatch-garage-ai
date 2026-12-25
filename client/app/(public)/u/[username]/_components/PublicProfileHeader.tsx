'use client';

import {useState} from 'react';
import Image from 'next/image';
import {CalendarDays, CarFront, LockKeyhole} from 'lucide-react';

import GlassPanel from '@/components/shared/GlassPanel';
import {Badge} from '@/components/ui/badge';
import type {PublicProfile} from '@/types/user';

const memberSinceFormatter = new Intl.DateTimeFormat('en-GB', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
});

function getAvatarUrl(value: string | undefined): string | null {
    if (!value) return null;
    try {
        const url = new URL(value);
        return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : null;
    } catch {
        return null;
    }
}

export default function PublicProfileHeader({profile}: {profile: PublicProfile}) {
    const [failedAvatarUrl, setFailedAvatarUrl] = useState<string | null>(null);
    const avatarUrl = getAvatarUrl(profile.avatarUrl);
    const displayName = profile.displayName?.trim() || profile.username;
    const initial = displayName.charAt(0).toUpperCase();
    const VisibilityIcon = profile.publicGarage ? CarFront : LockKeyhole;

    return (
        <GlassPanel variant="solid" padding="lg" className="bg-linear-to-br from-primary/12 via-surface to-surface">
            <header className="flex min-w-0 flex-col items-start gap-4 md:flex-row md:gap-6">
                {avatarUrl && failedAvatarUrl !== avatarUrl ? (
                    <Image
                        src={avatarUrl}
                        alt=""
                        width={88}
                        height={88}
                        unoptimized
                        referrerPolicy="no-referrer"
                        onError={() => setFailedAvatarUrl(avatarUrl)}
                        className="size-20 shrink-0 rounded-2xl border border-border-subtle object-cover sm:size-22"
                    />
                ) : (
                    <div aria-hidden="true" className="flex size-20 shrink-0 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 font-heading text-3xl font-semibold text-primary sm:size-22">
                        {initial}
                    </div>
                )}

                <div className="min-w-0 flex-1 space-y-2">
                    <h1 className="page-title [overflow-wrap:anywhere]">{displayName}</h1>
                    <p className="text-sm font-medium text-primary [overflow-wrap:anywhere]">@{profile.username}</p>
                    {profile.bio ? (
                        <p className="body-text max-w-2xl whitespace-pre-wrap [overflow-wrap:anywhere]">{profile.bio}</p>
                    ) : null}
                    <p className="caption flex items-center gap-2 pt-1">
                        <CalendarDays className="size-4 shrink-0" aria-hidden="true" />
                        <span>Member since <time dateTime={profile.createdAt}>{memberSinceFormatter.format(new Date(profile.createdAt))}</time></span>
                    </p>
                </div>

                <Badge tone={profile.publicGarage ? 'primary' : 'neutral'} className="gap-1.5">
                    <VisibilityIcon className="size-3.5" aria-hidden="true" />
                    {profile.publicGarage ? 'Public garage' : 'Private garage'}
                </Badge>
            </header>
        </GlassPanel>
    );
}
