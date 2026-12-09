import {ShieldCheck} from 'lucide-react';

import {PageHeader} from '@/components/layout';
import {User} from '@/types/user';

type SettingsHeaderProps = {
    user: User;
};

export default function SettingsHeader({user}: SettingsHeaderProps) {
    const accountName =
        user.displayName || user.username || user.email.split('@')[0];

    return (
        <PageHeader
            eyebrow="Settings"
            title="Your account"
            description={`Manage the profile, privacy, and preferences for ${accountName}.`}
            actions={
                <div className="rounded-xl border border-border-subtle bg-surface px-4 py-3">
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <ShieldCheck className="size-4 shrink-0" aria-hidden="true" />
                        <span className="caption">Email status</span>
                    </div>
                    <p className="mt-2 text-sm font-semibold text-foreground">
                        {user.isEmailVerified ? 'Verified' : 'Not verified'}
                    </p>
                </div>
            }
        />
    );
}
