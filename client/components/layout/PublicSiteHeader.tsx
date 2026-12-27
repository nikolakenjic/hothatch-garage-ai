import LandingAuthActions from '@/components/auth/LandingAuthActions';
import BrandLink from './BrandLink';
import SkipToContent from './SkipToContent';

type PublicSiteHeaderProps = {
    hasSession: boolean;
};

export default function PublicSiteHeader({hasSession}: PublicSiteHeaderProps) {
    return (
        <>
            <SkipToContent />
            <header className="border-b border-border-subtle">
                <div className="page-container flex min-h-20 items-center justify-between gap-3 py-3">
                    <BrandLink />

                    <nav aria-label="Primary navigation" className="flex min-w-0 items-center gap-2">
                        <LandingAuthActions hasSession={hasSession} placement="header" />
                    </nav>
                </div>
            </header>
        </>
    );
}
