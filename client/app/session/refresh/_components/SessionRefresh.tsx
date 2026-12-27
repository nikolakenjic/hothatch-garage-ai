'use client';

import {useEffect, useState} from 'react';
import Link from 'next/link';
import {RotateCcw} from 'lucide-react';

import LoadingState from '@/components/states/LoadingState';
import {Button} from '@/components/ui/button';
import {refreshAccessToken} from '@/lib/axios';
import {isUnauthorizedError} from '@/lib/errors';

type SessionRefreshProps = {
    returnTo: string;
};

export default function SessionRefresh({returnTo}: SessionRefreshProps) {
    const [failed, setFailed] = useState(false);
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        let active = true;

        const restore = async () => {
            try {
                if (window.self !== window.top) {
                    throw new Error('Session restoration requires the main browser tab');
                }

                await refreshAccessToken();
                if (active) {
                    window.location.replace(returnTo);
                }
            } catch (error) {
                if (!active) {
                    return;
                }

                if (isUnauthorizedError(error)) {
                    window.location.replace('/login');
                    return;
                }

                setFailed(true);
            }
        };

        void restore();

        return () => {
            active = false;
        };
    }, [returnTo, attempt]);

    if (!failed) {
        return (
            <div className="w-full max-w-md text-center">
                <LoadingState label="Restoring your session…" />
                <p className="body-text">
                    You will return to your page automatically.
                </p>
            </div>
        );
    }

    return (
        <div className="w-full max-w-md space-y-5 text-center">
            <h1 className="section-title">Unable to restore your session</h1>
            <p className="body-text">
                Open this page in your main browser tab and try again.
                If the problem continues, you can sign in again.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
                <Button
                    type="button"
                    className="h-11"
                    onClick={() => {
                        setFailed(false);
                        setAttempt((value) => value + 1);
                    }}
                >
                    <RotateCcw className="size-4" aria-hidden="true" />
                    Try again
                </Button>
                <Button asChild variant="outline" className="h-11">
                    <Link href="/login">Back to login</Link>
                </Button>
            </div>
        </div>
    );
}
