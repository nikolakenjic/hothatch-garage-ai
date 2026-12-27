import type {Metadata} from 'next';
import {Geist, Space_Grotesk} from 'next/font/google';
import './globals.css';

import ThemeProvider from '@/components/providers/ThemeProvider';

import {Toaster} from '@/components/ui/sonner';
import {APP_NAME} from '@/lib/constants';
import {siteUrl} from '@/lib/site';

const geist = Geist({
    variable: '--font-geist-sans',
    subsets: ['latin'],
});

const spaceGrotesk = Space_Grotesk({
    variable: '--font-space-grotesk',
    subsets: ['latin'],
});

export const metadata: Metadata = {
    metadataBase: siteUrl,
    title: {
        default: APP_NAME,
        template: `%s | ${APP_NAME}`,
    },
    description: 'Your personal hot hatch companion',
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="en"
            suppressHydrationWarning
            className={`${geist.variable} ${spaceGrotesk.variable} h-full antialiased`}
        >
            <body
                suppressHydrationWarning
                className="flex min-h-full flex-col font-sans"
            >
                <ThemeProvider>
                    {children}
                    <Toaster />
                </ThemeProvider>
            </body>
        </html>
    );
}
