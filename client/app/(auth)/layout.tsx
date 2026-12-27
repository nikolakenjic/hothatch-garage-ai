import type {Metadata} from 'next';
import type {ReactNode} from 'react';

import {AuthProvider} from '@/context/AuthContext';

export const metadata: Metadata = {
    title: 'Account',
    robots: {index: false},
};

export default function AuthLayout({children}: {children: ReactNode}) {
    return <AuthProvider>{children}</AuthProvider>;
}
