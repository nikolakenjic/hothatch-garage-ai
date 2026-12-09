import Link from 'next/link';

import LandingAuthActions from '@/components/auth/LandingAuthActions';
import {APP_NAME} from '@/lib/constants';

type PublicSiteHeaderProps = {
    hasSession: boolean;
};

export default function PublicSiteHeader({hasSession}: PublicSiteHeaderProps) {
    return (
        <>
            <a
                href="#main-content"
                className="sr-only z-50 rounded-md bg-primary px-4 py-3 font-semibold text-primary-foreground focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
            >
                Skip to content
            </a>
            <header className="border-b border-border-subtle">
                <div className="page-container flex min-h-20 items-center justify-between gap-3 py-3">
                    <Link
                        href="/"
                        className="inline-flex shrink-0 items-center gap-3 rounded-md font-heading text-sm font-bold tracking-tight outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                        <span className="flex size-11 items-center justify-center rounded-xl bg-primary font-black text-primary-foreground">
                            HH
                        </span>
                        <span className="sr-only sm:not-sr-only">{APP_NAME}</span>
                    </Link>

                    <nav aria-label="Primary navigation" className="flex min-w-0 items-center gap-2">
                        <LandingAuthActions hasSession={hasSession} placement="header" />
                    </nav>
                </div>
            </header>
        </>
    );
}
