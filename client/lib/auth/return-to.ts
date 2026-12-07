const RETURN_TO_BASE = 'https://hothatch.invalid';

export function getSafeSessionReturnTo(value: string | null | undefined): string {
    if (
        !value ||
        !value.startsWith('/') ||
        value.startsWith('//') ||
        value.includes('\\') ||
        /[\u0000-\u001F\u007F]/.test(value)
    ) {
        return '/garage';
    }

    try {
        const target = new URL(value, RETURN_TO_BASE);
        const isProtectedPath = ['/dashboard', '/garage', '/ai', '/settings'].some(
            (path) => target.pathname === path || target.pathname.startsWith(`${path}/`),
        );

        if (target.origin !== RETURN_TO_BASE || !isProtectedPath) {
            return '/garage';
        }

        return `${target.pathname}${target.search}${target.hash}`;
    } catch {
        return '/garage';
    }
}
