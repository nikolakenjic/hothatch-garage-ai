'use client';

import {ThemeProvider as NextThemesProvider} from 'next-themes';

export default function ThemeProvider({children}: {children: React.ReactNode}) {
    // Keep the server bootstrap executable so the theme is applied before paint.
    // A client-created copy is inert; next-themes effects handle later updates.
    // Compatibility workaround: https://github.com/pacocoursey/next-themes/issues/387
    const scriptProps =
        typeof window === 'undefined' ? undefined : {type: 'application/json'};

    return (
        <NextThemesProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            scriptProps={scriptProps}
        >
            {children}
        </NextThemesProvider>
    );
}
