import type {ReactNode} from 'react';

import {getServerAuthenticatedUser} from '@/lib/auth/server-auth';
import DashboardNavbar from '@/components/layout/DashboardNavbar';

type DashboardLayoutProps = {
    children: ReactNode;
};

export default async function DashboardLayout({
    children,
}: DashboardLayoutProps) {
    await getServerAuthenticatedUser();

    return (
        <>
            <DashboardNavbar />
            {children}
        </>
    );
}
