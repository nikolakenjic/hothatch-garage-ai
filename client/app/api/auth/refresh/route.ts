import {NextRequest, NextResponse} from 'next/server';

import {getSafeSessionReturnTo} from '@/lib/auth/return-to';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

if (!API_URL) {
    throw new Error('NEXT_PUBLIC_API_URL is not configured');
}

function denyCrossSiteRefresh() {
    return NextResponse.json(
        {message: 'Cross-site refresh is not allowed'},
        {status: 403, headers: {'Cache-Control': 'no-store'}},
    );
}

export async function POST(request: NextRequest) {
    if (request.headers.get('sec-fetch-site') === 'cross-site') {
        return denyCrossSiteRefresh();
    }

    const backendResponse = await fetch(`${API_URL}/auth/refresh`, {
        method: 'POST',
        headers: {Cookie: request.headers.get('cookie') ?? ''},
        cache: 'no-store',
    });

    const data = await backendResponse.json();
    const response = NextResponse.json(data, {
        status: backendResponse.status,
        headers: {'Cache-Control': 'no-store'},
    });

    for (const cookie of backendResponse.headers.getSetCookie()) {
        response.headers.append('Set-Cookie', cookie);
    }

    return response;
}

export async function GET(request: NextRequest) {
    const fetchSite = request.headers.get('sec-fetch-site');
    const isUserNavigation =
        request.headers.get('sec-fetch-mode') === 'navigate' &&
        request.headers.get('sec-fetch-dest') === 'document' &&
        request.headers.get('sec-fetch-user') === '?1';

    if (fetchSite === 'cross-site' && !isUserNavigation) {
        return denyCrossSiteRefresh();
    }

    // GET can be prefetched by Next.js; only the mounted page may start rotation.
    const target = new URL('/session/refresh', request.url);
    target.searchParams.set(
        'returnTo',
        getSafeSessionReturnTo(request.nextUrl.searchParams.get('returnTo')),
    );

    const response = NextResponse.redirect(target);
    response.headers.set('Cache-Control', 'no-store');
    return response;
}
