import 'server-only';

import {cache} from 'react';
import {cookies, headers} from 'next/headers';
import {redirect} from 'next/navigation';

import {isUnauthorizedError} from '@/lib/errors';
import {DEFAULT_AUTHENTICATED_PATH} from '@/lib/auth/navigation';
import AuthService from '@/services/auth.service';

const getServerSession = cache(async () => {
    const cookieStore = await cookies();
    const cookieHeader = cookieStore
        .getAll()
        .map(({name, value}) => `${name}=${value}`)
        .join('; ');

    try {
        const response = await AuthService.getMe({
            headers: {Cookie: cookieHeader},
        });

        return {cookieHeader, user: response.user};
    } catch (error) {
        if (isUnauthorizedError(error)) {
            const requestHeaders = await headers();
            const currentPath = requestHeaders.get('x-current-path') ?? DEFAULT_AUTHENTICATED_PATH;
            redirect(
                `/api/auth/refresh?returnTo=${encodeURIComponent(currentPath)}`,
            );
        }

        throw error;
    }
});

export async function getServerCookieHeader(): Promise<string> {
    const session = await getServerSession();
    return session.cookieHeader;
}

export async function getServerAuthenticatedUser() {
    const session = await getServerSession();
    return session.user;
}
