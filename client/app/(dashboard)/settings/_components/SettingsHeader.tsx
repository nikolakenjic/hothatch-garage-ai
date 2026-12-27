import {ShieldCheck} from 'lucide-react';

import GlassPanel from '@/components/shared/GlassPanel';
import {Badge} from '@/components/ui/badge';
import type {User} from '@/types/user';

export default function SettingsHeader({user}: {user: User}) {
    const accountName = user.displayName?.trim() || user.username || user.email;

    return (
        <GlassPanel variant="solid" padding="lg" className="bg-linear-to-br from-primary/10 via-surface to-surface">
            <header className="flex flex-wrap items-center justify-between gap-4">
                <div className="min-w-0">
                    <h1 className="page-title">Account settings</h1>
                    <p className="body-text mt-2 [overflow-wrap:anywhere]">{accountName}</p>
                </div>
                <Badge tone={user.isEmailVerified ? 'primary' : 'neutral'} className="gap-1.5">
                    <ShieldCheck className="size-3.5 shrink-0" aria-hidden="true" />
                    {user.isEmailVerified ? 'Email verified' : 'Email not verified'}
                </Badge>
            </header>
        </GlassPanel>
    );
}
