import Link from 'next/link';
import {ArrowRight} from 'lucide-react';

import {Button} from '@/components/ui/button';
import {DEFAULT_AUTHENTICATED_PATH} from '@/lib/auth/navigation';

type LandingAuthActionsProps = {
    hasSession: boolean;
    placement: 'header' | 'hero';
};

export default function LandingAuthActions({
    hasSession,
    placement,
}: LandingAuthActionsProps) {
    if (placement === 'header') {
        if (hasSession) {
            return (
                <Button asChild className="h-11">
                    <Link href={DEFAULT_AUTHENTICATED_PATH}>
                        Open dashboard
                        <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                </Button>
            );
        }

        return (
            <>
                <Button asChild variant="ghost" className="h-11 px-3">
                    <Link href="/login">Sign in</Link>
                </Button>
                <Button asChild className="h-11 px-3 sm:px-4">
                    <Link href="/register">
                        Create garage
                        <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                </Button>
            </>
        );
    }

    return (
        <>
            <Button asChild size="lg">
                <Link href={hasSession ? DEFAULT_AUTHENTICATED_PATH : '/register'}>
                    {hasSession ? 'Open dashboard' : 'Start your garage'}
                    <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
                <Link href={hasSession ? '/garage' : '/login'}>
                    {hasSession ? 'Go to garage' : 'Open existing garage'}
                </Link>
            </Button>
        </>
    );
}
