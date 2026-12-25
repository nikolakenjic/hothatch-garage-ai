'use client';

import {ChevronRight} from 'lucide-react';

import {PageContainer} from '@/components/layout';
import GlassPanel from '@/components/shared/GlassPanel';
import {Button} from '@/components/ui/button';
import {useAuth} from '@/context/AuthContext';

import ChangePasswordForm from './_components/ChangePasswordForm';
import DangerZone from './_components/DangerZone';
import PreferencesSettingsForm from './_components/PreferencesSettingsForm';
import PrivacySettingsForm from './_components/PrivacySettingsForm';
import ProfileSettingsForm from './_components/ProfileSettingsForm';
import SettingsHeader from './_components/SettingsHeader';

const sections = [
    {id: 'profile', label: 'Profile'},
    {id: 'privacy', label: 'Privacy'},
    {id: 'appearance', label: 'Appearance'},
    {id: 'security', label: 'Security'},
];

const sectionClass = 'min-w-0 scroll-mt-32 md:scroll-mt-24';

export default function SettingsPage() {
    const {user, isLoading} = useAuth();

    if (isLoading) {
        return (
            <main className="page-shell">
                <PageContainer className="page-content">
                    <div role="status" className="h-72 rounded-2xl border border-border-subtle bg-surface motion-safe:animate-pulse">
                        <span className="sr-only">Loading account settings</span>
                    </div>
                </PageContainer>
            </main>
        );
    }

    if (!user) {
        return (
            <main className="page-shell">
                <PageContainer className="page-content">
                    <GlassPanel variant="solid" padding="lg" className="mx-auto max-w-lg space-y-4 text-center">
                        <h1 className="section-title">Unable to load account settings</h1>
                        <p className="body-text">We couldn&rsquo;t load your account information. Try refreshing the page.</p>
                        <Button type="button" onClick={() => window.location.reload()}>Try again</Button>
                    </GlassPanel>
                </PageContainer>
            </main>
        );
    }

    return (
        <main className="page-shell">
            <PageContainer className="page-content content-stack">
                <SettingsHeader user={user} />
                <div className="dashboard-grid items-start lg:grid-cols-[minmax(0,13rem)_minmax(0,1fr)]">
                    <nav aria-label="Settings sections" className="lg:sticky lg:top-24">
                        <GlassPanel variant="solid" padding="none" className="p-2">
                            <ul className="grid grid-cols-2 gap-1 sm:grid-cols-4 lg:grid-cols-1">
                                {sections.map(({id, label}) => (
                                    <li key={id}>
                                        <a
                                            href={`#${id}`}
                                            className="keyboard-focus flex min-h-11 items-center justify-between gap-2 rounded-lg px-3 text-sm font-medium hover:bg-primary/10 hover:text-primary"
                                        >
                                            {label}
                                            <ChevronRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </GlassPanel>
                    </nav>

                    <div className="section-stack min-w-0">
                        <section id="profile" aria-labelledby="profile-settings-title" tabIndex={-1} className={sectionClass}>
                            <ProfileSettingsForm user={user} />
                        </section>
                        <section id="privacy" aria-labelledby="privacy-settings-title" tabIndex={-1} className={sectionClass}>
                            <PrivacySettingsForm user={user} />
                        </section>
                        <section id="appearance" aria-labelledby="appearance-settings-title" tabIndex={-1} className={sectionClass}>
                            <PreferencesSettingsForm user={user} />
                        </section>
                        <section id="security" aria-label="Account security" tabIndex={-1} className={`${sectionClass} section-stack`}>
                            {user.canChangePassword ? <ChangePasswordForm /> : null}
                            <DangerZone />
                        </section>
                    </div>
                </div>
            </PageContainer>
        </main>
    );
}
