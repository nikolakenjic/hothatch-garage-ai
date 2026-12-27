import type {Metadata} from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {cookies} from 'next/headers';
import {ArrowRight, BrainCircuit, CarFront, LockKeyhole, Wrench} from 'lucide-react';

import heroPhoto from '@/public/hothatch-garage-hero.webp';
import LandingAuthActions from '@/components/auth/LandingAuthActions';
import PublicSiteHeader from '@/components/layout/PublicSiteHeader';
import GaragePreview from '@/components/landing/GaragePreview';
import {Button} from '@/components/ui/button';
import {APP_NAME} from '@/lib/constants';

const title = `${APP_NAME} | Plan your next upgrade`;
const description =
    'Keep your hot hatch specifications, modifications and costs in one garage. Get AI advice based on your car, goals and budget.';
const heroAlt = 'Graphite hot hatch parked in a blue-lit garage';
const socialImage = {
    url: '/hothatch-garage-hero.webp',
    width: heroPhoto.width,
    height: heroPhoto.height,
    alt: heroAlt,
};

export const metadata: Metadata = {
    title: {absolute: title},
    description,
    alternates: {canonical: '/'},
    openGraph: {
        type: 'website',
        url: '/',
        siteName: APP_NAME,
        title,
        description,
        images: [socialImage],
    },
    twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: [socialImage],
    },
};

const features = [
    {
        icon: CarFront,
        title: 'Your garage',
        description: 'Save each car’s specifications and keep its build history in one place.',
    },
    {
        icon: Wrench,
        title: 'Your modifications',
        description: 'Track each upgrade from planned to installed and record what it costs.',
    },
    {
        icon: BrainCircuit,
        title: 'Your AI advisor',
        description: 'Get advice based on your car and budget. Reopen saved answers whenever you need them.',
    },
];

export default async function HomePage() {
    const cookieStore = await cookies();
    // This changes navigation only. Protected routes still verify the session.
    const hasSession = Boolean(
        cookieStore.get('accessToken')?.value || cookieStore.get('refreshToken')?.value,
    );

    return (
        <div className="page-shell">
            <PublicSiteHeader hasSession={hasSession} />

            <main id="main-content" tabIndex={-1}>
                <section aria-labelledby="landing-title" className="page-container pt-4 sm:pt-6">
                    <div className="dark relative isolate overflow-hidden rounded-2xl border border-border-subtle bg-background text-foreground lg:min-h-[32rem]">
                        <div className="relative z-10 px-6 pt-8 pb-3 sm:px-10 sm:pt-11 lg:max-w-[39rem] lg:px-12 lg:pt-[4.5rem] lg:pb-14 xl:max-w-[44rem] xl:px-16 xl:pt-20">
                            <p className="eyebrow">Built for hot hatch owners</p>
                            <h1 id="landing-title" className="hero-title mt-4 leading-[0.98] lg:whitespace-nowrap xl:text-[4.25rem]">
                                Your hot hatch.
                                <span className="mt-1 block text-primary">Your next move.</span>
                            </h1>
                            <p className="body-large mt-5 max-w-[26rem] sm:mt-6">
                                Keep your cars, upgrades and costs in one garage.
                                Get AI advice based on what you drive and what
                                you want to change.
                            </p>
                            <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
                                <LandingAuthActions hasSession={hasSession} placement="hero" />
                            </div>
                        </div>

                        <div className="relative mt-2 aspect-[4/3] sm:aspect-[2/1] lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:aspect-auto lg:w-4/5">
                            <Image
                                src={heroPhoto}
                                alt={heroAlt}
                                fill
                                sizes="(max-width: 1023px) 100vw, (max-width: 1280px) 80vw, 976px"
                                loading="eager"
                                fetchPriority="high"
                                className="object-cover object-[right_57%]"
                            />
                            <div aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-background via-transparent via-25% to-transparent lg:bg-linear-to-r lg:via-background/15 lg:via-35%" />
                        </div>
                    </div>
                </section>

                <section aria-label="What you can do" className="page-container py-8 sm:py-10">
                    <ul className="grid gap-px overflow-hidden rounded-xl border border-border-subtle bg-border-subtle md:grid-cols-3">
                        {features.map(({icon: Icon, title, description}) => (
                            <li key={title} className="flex items-start gap-4 bg-surface p-5 sm:p-6">
                                <Icon className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                                <div>
                                    <h2 className="text-base font-semibold">{title}</h2>
                                    <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{description}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>

                <section aria-labelledby="preview-heading" className="page-container pb-10 sm:pb-14">
                    <div className="grid items-center gap-8 rounded-2xl border border-border-subtle bg-surface px-6 py-8 sm:px-10 sm:py-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
                        <div>
                            <h2 id="preview-heading" className="page-title">
                                See what’s next for your car.
                            </h2>
                            <p className="body-text mt-4 max-w-prose">
                                Open a vehicle to see its specifications, the
                                work you’ve done and the parts still on your
                                list. Use that record to plan the next upgrade.
                            </p>
                        </div>
                        <GaragePreview />
                    </div>
                </section>

                <section aria-labelledby="sharing-heading" className="page-container pb-10 sm:pb-14">
                    <div className="flex flex-col gap-5 border-t border-border-subtle pt-8 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-start gap-3">
                            <LockKeyhole className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                            <div>
                                <h2 id="sharing-heading" className="card-title">You choose what to share</h2>
                                <p className="body-text mt-1.5 max-w-lg">
                                    Share your profile or garage from Settings.
                                    Saved AI advice stays in your account.
                                </p>
                            </div>
                        </div>
                        <Button asChild size="lg" className="w-fit">
                            <Link href={hasSession ? '/garage' : '/register'} prefetch={false}>
                                {hasSession ? 'Open garage' : 'Start your garage'}
                                <ArrowRight aria-hidden="true" />
                            </Link>
                        </Button>
                    </div>
                </section>
            </main>

            <footer className="border-t border-border-subtle">
                <div className="page-container flex flex-col gap-2 py-5 text-sm text-muted-foreground sm:flex-row sm:justify-between">
                    <p className="font-semibold text-foreground">{APP_NAME}</p>
                    <p>Verify technical changes with a qualified automotive professional.</p>
                </div>
            </footer>
        </div>
    );
}
