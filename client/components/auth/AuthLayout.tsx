import Image from 'next/image';
import Link from 'next/link';
import {ArrowLeft} from 'lucide-react';
import type {ReactNode} from 'react';

import {PageContainer} from '@/components/layout';
import BrandLink from '@/components/layout/BrandLink';
import SkipToContent from '@/components/layout/SkipToContent';
import GlassPanel from '@/components/shared/GlassPanel';
import {Button} from '@/components/ui/button';

type AuthLayoutProps = {
    children: ReactNode;
    card: {
        title: string;
        description: string;
    };
    usesAccountEmail?: boolean;
};

export default function AuthLayout({children, card, usesAccountEmail = false}: AuthLayoutProps) {
    const showEmailNotice = usesAccountEmail && process.env.NEXT_PUBLIC_LIMITED_ACCOUNT_EMAIL === 'true';

    return (
        <main className="page-shell bg-linear-to-br from-primary/8 via-background to-background">
            <SkipToContent />
            <PageContainer className="flex min-h-screen flex-col">
                <header className="flex min-h-18 items-center justify-between gap-3 border-b border-border-subtle py-3">
                    <BrandLink />
                    <Button asChild variant="ghost" className="h-11">
                        <Link href="/">
                            <ArrowLeft className="size-4" aria-hidden="true" />
                            Back to home
                        </Link>
                    </Button>
                </header>

                <div className="grid flex-1 items-center gap-8 py-6 sm:py-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-10">
                    <div aria-hidden="true" className="relative hidden min-h-[32rem] overflow-hidden rounded-2xl border border-border-subtle bg-surface lg:block lg:self-stretch">
                        <Image
                            src="/hothatch-garage-hero.webp"
                            alt=""
                            fill
                            unoptimized
                            className="object-cover object-[60%_center]"
                        />
                    </div>

                    <GlassPanel id="main-content" tabIndex={-1} variant="solid" padding="lg" className="mx-auto w-full max-w-lg lg:max-w-none">
                        <header className="mb-6 space-y-2">
                            <h1 className="page-title">{card.title}</h1>
                            <p className="body-text">{card.description}</p>
                        </header>

                        {showEmailNotice ? (
                            <p className="mb-5 rounded-xl border border-border-subtle bg-surface-muted p-4 text-sm leading-6">
                                Verification and password reset emails are limited to the demo inbox.
                                If your account is already verified, you can still sign in.
                            </p>
                        ) : null}

                        {children}
                    </GlassPanel>
                </div>
            </PageContainer>
        </main>
    );
}
