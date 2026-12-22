import type {ReactNode} from 'react';

import {getServerAuthenticatedUser} from '@/lib/auth/server-auth';
import DashboardNavbar from '@/components/layout/DashboardNavbar';
import SkipToContent from '@/components/layout/SkipToContent';

type DashboardLayoutProps = {
    children: ReactNode;
};

export default async function DashboardLayout({
    children,
}: DashboardLayoutProps) {
    const user = await getServerAuthenticatedUser();

    return (
        <>
            <SkipToContent />
            <DashboardNavbar initialUser={user} />
            <div id="main-content" tabIndex={-1} className="scroll-mt-32 outline-none md:scroll-mt-20">
                {children}
            </div>
        </>
    );
}
