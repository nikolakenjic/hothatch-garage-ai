import type {Metadata} from 'next';
import {cookies} from 'next/headers';
import {BrainCircuit, CarFront, Check, LockKeyhole, Wrench} from 'lucide-react';

import GlassPanel from '@/components/shared/GlassPanel';
import PublicSiteHeader from '@/components/layout/PublicSiteHeader';
import LandingAuthActions from '@/components/auth/LandingAuthActions';
import {APP_NAME} from '@/lib/constants';

export const metadata: Metadata = {
    title: {absolute: `${APP_NAME} | Your build, organized`},
    description: 'Organize your hot hatch, track modifications and recorded costs, and save AI advice based on your car, budget, and goals.',
};

const productFeatures = [
    {
        icon: CarFront,
        title: 'Your cars, in one place',
        description: 'Keep specifications and build details together. Your dashboard brings recent vehicles, modifications, and saved advice back into view.',
    },
    {
        icon: Wrench,
        title: 'Track every build stage',
        description: 'Record planned, ordered, installed, and removed modifications. Keep entered costs visible without treating planned amounts as money already spent.',
    },
    {
        icon: BrainCircuit,
        title: 'Advice with build context',
        description: 'Find a hot hatch, plan upgrades, review a build, or compare cost priorities. Reopen saved recommendations whenever you need them.',
    },
];

const buildSteps = [
    {
        title: 'Add your car',
        description: 'Start with the model and year, then add the specifications you know.',
    },
    {
        title: 'Record the build',
        description: 'Add modifications, choose their status, and enter a cost when you know it.',
    },
    {
        title: 'Plan what comes next',
        description: 'Give the AI a goal and budget, then keep the advice in your history.',
    },
];

export default async function HomePage() {
    const cookieStore = await cookies();
    // This changes navigation only. Protected routes still verify the session.
    const hasSession = Boolean(
        cookieStore.get('accessToken')?.value || cookieStore.get('refreshToken')?.value,
    );

    return (
        <div className="relative min-h-screen bg-background text-foreground">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,color-mix(in_oklab,var(--primary)_16%,transparent),transparent_28%),radial-gradient(circle_at_85%_40%,color-mix(in_oklab,var(--primary)_8%,transparent),transparent_26%)]"
            />

            <div className="relative">
                <PublicSiteHeader hasSession={hasSession} />

                <main id="main-content" tabIndex={-1}>
                    <section className="page-container grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12 lg:py-20">
                        <div className="min-w-0">
                            <p className="eyebrow">For hot hatch enthusiasts</p>
                            <h1 className="hero-title mt-5 max-w-4xl [overflow-wrap:anywhere]">
                                Your car. Your build.{' '}
                                <span className="text-primary">A clearer next step.</span>
                            </h1>
                            <p className="body-large mt-6 max-w-2xl">
                                Keep your garage organized, track modifications
                                from idea to installation, and use AI to plan
                                around your car, budget, and driving goals.
                            </p>

                            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                                <LandingAuthActions hasSession={hasSession} placement="hero" />
                            </div>

                            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-sm text-muted-foreground">
                                {['Vehicle specifications', 'Modification status and costs', 'Saved AI advice'].map((item) => (
                                    <li key={item} className="flex items-center gap-2">
                                        <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <GlassPanel variant="elevated" padding="lg" className="min-w-0">
                            <p className="eyebrow">How it works</p>
                            <h2 className="section-title mt-3">From first car to next upgrade</h2>
                            <ol className="mt-7 space-y-6">
                                {buildSteps.map((step, index) => (
                                    <li key={step.title} className="flex items-start gap-4">
                                        <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-sm font-bold text-primary">
                                            {index + 1}
                                        </span>
                                        <div className="min-w-0">
                                            <h3 className="text-sm font-semibold">{step.title}</h3>
                                            <p className="body-text mt-1">{step.description}</p>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                        </GlassPanel>
                    </section>

                    <section aria-labelledby="features-heading" className="page-container pb-12 sm:pb-16">
                        <div className="border-t border-border-subtle pt-12 sm:pt-16">
                            <p className="eyebrow">One garage. Every decision.</p>
                            <h2 id="features-heading" className="section-title mt-3">
                                Keep the build moving forward.
                            </h2>
                            <div className="mt-7 grid gap-4 md:grid-cols-3">
                                {productFeatures.map((feature) => {
                                    const Icon = feature.icon;
                                    return (
                                        <GlassPanel key={feature.title} variant="solid" className="min-w-0">
                                            <Icon className="size-6 text-primary" aria-hidden="true" />
                                            <h3 className="card-title mt-5">{feature.title}</h3>
                                            <p className="body-text mt-2">{feature.description}</p>
                                        </GlassPanel>
                                    );
                                })}
                            </div>
                        </div>
                    </section>

                    <section aria-labelledby="sharing-heading" className="page-container pb-12 sm:pb-16">
                        <GlassPanel variant="solid" className="flex flex-col gap-4 sm:flex-row sm:items-start">
                            <LockKeyhole className="size-6 shrink-0 text-primary" aria-hidden="true" />
                            <div className="min-w-0">
                                <h2 id="sharing-heading" className="section-title">You choose what to share</h2>
                                <p className="body-text mt-2 max-w-3xl">
                                    Your workspace is personal. Choose a username
                                    and manage public profile and garage visibility
                                    in Settings. Saved AI advice stays in your account.
                                </p>
                                <p className="mt-3 text-xs leading-6 text-muted-foreground">
                                    AI advice is a starting point. Verify technical
                                    changes with a qualified automotive professional.
                                </p>
                            </div>
                        </GlassPanel>
                    </section>
                </main>

                <footer className="border-t border-border-subtle">
                    <div className="page-container flex flex-col gap-2 py-6 text-sm text-muted-foreground sm:flex-row sm:justify-between">
                        <p className="font-semibold text-foreground">{APP_NAME}</p>
                        <p>Built around your car and your next decision.</p>
                    </div>
                </footer>
            </div>
        </div>
    );
}
