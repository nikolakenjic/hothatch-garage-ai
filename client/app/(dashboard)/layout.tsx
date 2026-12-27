import type {Metadata} from 'next';
import type {ReactNode} from 'react';

import {getServerAuthenticatedUser} from '@/lib/auth/server-auth';
import DashboardNavbar from '@/components/layout/DashboardNavbar';
import SkipToContent from '@/components/layout/SkipToContent';
import {AuthProvider} from '@/context/AuthContext';

export const metadata: Metadata = {
    robots: {index: false},
};

type DashboardLayoutProps = {
    children: ReactNode;
};

export default async function DashboardLayout({
    children,
}: DashboardLayoutProps) {
    const user = await getServerAuthenticatedUser();

    return (
        <AuthProvider initialUser={user}>
            <SkipToContent />
            <DashboardNavbar />
            <div id="main-content" tabIndex={-1} className="outline-none">
                {children}
            </div>
        </AuthProvider>
    );
}
