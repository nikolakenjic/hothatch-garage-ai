import Link from 'next/link';
import {ArrowLeft, UserRoundX} from 'lucide-react';

import {PageContainer} from '@/components/layout';
import {Button} from '@/components/ui/button';

export default function PublicProfileNotFound() {
    return (
        <main id="main-content" tabIndex={-1} className="page-shell">
            <PageContainer className="flex min-h-[60vh] items-center justify-center py-12">
                <div className="w-full max-w-lg text-center">
                    <UserRoundX className="mx-auto size-10 text-primary" aria-hidden="true" />
                    <p className="eyebrow mt-6">Public profile</p>
                    <h1 className="page-title mt-3">Profile unavailable</h1>
                    <p className="body-text mt-3">
                        This profile may be private, the username may have changed,
                        or the link may be incorrect.
                    </p>
                    <Button asChild className="mt-6 h-11">
                        <Link href="/">
                            <ArrowLeft className="size-4" aria-hidden="true" />
                            Back to home
                        </Link>
                    </Button>
                </div>
            </PageContainer>
        </main>
    );
}
