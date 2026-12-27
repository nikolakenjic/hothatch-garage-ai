import {PageContainer} from '@/components/layout';
import {getSafeSessionReturnTo} from '@/lib/auth/return-to';

import SessionRefresh from './_components/SessionRefresh';

type SessionRefreshPageProps = {
    searchParams?: Promise<{returnTo?: string | string[]}>;
};

export default async function SessionRefreshPage({
    searchParams,
}: SessionRefreshPageProps) {
    const params = await searchParams;
    const returnTo = Array.isArray(params?.returnTo)
        ? params.returnTo[0]
        : params?.returnTo;

    return (
        <main className="page-shell">
            <PageContainer className="flex min-h-screen items-center justify-center py-12">
                <SessionRefresh returnTo={getSafeSessionReturnTo(returnTo)} />
            </PageContainer>
        </main>
    );
}
