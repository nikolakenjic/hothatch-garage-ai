const messages = {
    cancelled: 'Google sign-in was cancelled. You can try again or sign in with your email.',
    expired: 'Your Google sign-in session has expired. Start again with Continue with Google.',
    conflict: 'This email is already linked to an account. Use the sign-in method you used when you registered.',
    unavailable: 'Google sign-in is temporarily unavailable. Try again later or sign in with your email.',
    failed: 'We couldn’t complete Google sign-in. Try again or use your usual sign-in method.',
};

export type GoogleIssue = keyof typeof messages;

export function getGoogleMessage(issue: string | null) {
    if (!issue || !Object.hasOwn(messages, issue)) return null;

    return messages[issue as GoogleIssue];
}

export function googleErrorUrl(requestUrl: string, issue: GoogleIssue) {
    const url = new URL('/login', requestUrl);
    url.searchParams.set('google', issue);
    return url;
}
