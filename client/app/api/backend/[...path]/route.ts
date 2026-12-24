import {NextRequest, NextResponse} from 'next/server';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

if (!API_URL) {
    throw new Error('NEXT_PUBLIC_API_URL is not configured');
}

const ALLOWED_PREFIXES = new Set(['cars', 'modifications', 'users', 'ai']);

const ALLOWED_AUTH_PATHS = new Set([
    'auth/register',
    'auth/verify-email',
    'auth/resend-verification',
    'auth/forgot-password',
    'auth/reset-password',
]);

type RouteContext = {
    params: Promise<{
        path: string[];
    }>;
};

async function proxyRequest(request: NextRequest, context: RouteContext) {
    const {path} = await context.params;

    const [root] = path;
    const backendPath = path.join('/');

    const isPhotoUpload = request.method === 'PUT' && root === 'cars' && path.length === 3 && path[2] === 'photo';
    const isAllowedModule = request.method === 'PUT' ? isPhotoUpload : ALLOWED_PREFIXES.has(root ?? '');

    const isAllowedAuthRequest =
        request.method === 'POST' && ALLOWED_AUTH_PATHS.has(backendPath);

    if (!isAllowedModule && !isAllowedAuthRequest) {
        return NextResponse.json({message: 'Route not allowed'}, {status: 404});
    }

    const targetUrl = new URL(`${API_URL}/${backendPath}`);

    request.nextUrl.searchParams.forEach((value, key) => {
        targetUrl.searchParams.append(key, value);
    });

    const cookieHeader = request.headers.get('cookie') ?? '';

    const hasBody = !['GET', 'HEAD'].includes(request.method);

    const contentEncoding = isPhotoUpload ? request.headers.get('content-encoding') : null;
    const requestBody = isPhotoUpload
        ? {body: request.body, duplex: 'half' as const}
        : {body: hasBody ? await request.text() : undefined};
    const backendResponse = await fetch(targetUrl, {
        method: request.method,
        headers: {
            Cookie: cookieHeader,
            ...(request.headers.get('content-type') && {
                'Content-Type': request.headers.get('content-type')!,
            }),
            ...(contentEncoding && {'Content-Encoding': contentEncoding}),
        },
        ...requestBody,
    });

    const hasResponseBody = ![204, 205, 304].includes(backendResponse.status);

    const responseBody = hasResponseBody ? backendResponse.body : null;

    const response = new NextResponse(responseBody, {
        status: backendResponse.status,
    });
    const contentType = backendResponse.headers.get('content-type');

    if (contentType) {
        response.headers.set('Content-Type', contentType);
    }

    for (const header of ['Cache-Control', 'Retry-After', 'X-Content-Type-Options']) {
        const value = backendResponse.headers.get(header);
        if (value) response.headers.set(header, value);
    }

    const setCookies = backendResponse.headers.getSetCookie();

    for (const cookie of setCookies) {
        response.headers.append('Set-Cookie', cookie);
    }

    return response;
}

export const GET = proxyRequest;
export const POST = proxyRequest;
export const PUT = proxyRequest;
export const PATCH = proxyRequest;
export const DELETE = proxyRequest;
