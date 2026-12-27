import {cookies} from 'next/headers';
import type {ReactNode} from 'react';

import PublicSiteHeader from '@/components/layout/PublicSiteHeader';

export default async function PublicLayout({children}: {children: ReactNode}) {
    const cookieStore = await cookies();
    // Navigation hint only; protected routes verify the actual session.
    const hasSession = Boolean(
        cookieStore.get('accessToken')?.value || cookieStore.get('refreshToken')?.value,
    );

    return (
        <>
            <PublicSiteHeader hasSession={hasSession} />
            {children}
        </>
    );
}
