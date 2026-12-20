'use client';

import {Suspense} from 'react';
import {useSearchParams} from 'next/navigation';
import {isAxiosError} from 'axios';
import {getGoogleMessage} from '@/lib/auth/google-feedback';
import {useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {toast} from 'sonner';
import {loginSchema, LoginInput} from '@/lib/validations/auth';
import {useAuth} from '@/context/AuthContext';
import AuthForm, {Field} from '@/components/auth/AuthForm';
import AuthLayout from '@/components/auth/AuthLayout';
import {getErrorMessage} from '@/lib/errors';
import Link from 'next/link';
import GoogleAuthButton from '@/components/auth/GoogleAuthButton';

const loginFields: Field<LoginInput>[] = [
    {
        name: 'email',
        label: 'Email',
        type: 'email',
        autoComplete: 'email',
        placeholder: 'you@example.com',
    },
    {
        name: 'password',
        label: 'Password',
        type: 'password',
        autoComplete: 'current-password',
        placeholder: '••••••••',
    },
];

function GoogleFeedback() {
    const params = useSearchParams();
    const message = getGoogleMessage(params.get('google'));

    if (!message) return null;

    return (
        <p
            role="alert"
            className="mb-5 rounded-xl border border-border bg-surface-muted/50 p-4 text-sm leading-6 text-foreground"
        >
            {message}
        </p>
    );
}

export default function LoginPage() {
    const {login} = useAuth();

    const form = useForm<LoginInput>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: LoginInput) => {
        try {
            await login(data);
        } catch (error) {
            if (isAxiosError(error) && error.response?.status === 403) {
                form.setError('email', {
                    message: 'Verify your email before signing in. You can request a new link below.',
                });
                return;
            }

            toast.error(getErrorMessage(error));
        }
    };

    return (
        <AuthLayout
            hero={{
                title: 'Welcome back.',
                highlight: 'Your garage is ready.',
                description:
                    'Continue managing your cars, reviewing modifications, and planning the next stage of your build.',
                features: [
                    {
                        title: 'Complete garage',
                        description: 'Access every vehicle and build detail.',
                    },
                    {
                        title: 'Modification history',
                        description: 'Continue tracking upgrades and costs.',
                    },
                    {
                        title: 'AI recommendations',
                        description:
                            'Plan your next move with vehicle-aware advice.',
                    },
                ],
            }}
            card={{
                eyebrow: 'Member access',
                title: 'Sign in to your garage',
                description:
                    'Enter your account details to continue where you left off.',
            }}
        >
            <Suspense fallback={null}>
                <GoogleFeedback />
            </Suspense>
            <AuthForm
                form={form}
                onSubmit={onSubmit}
                submitText="Login"
                submitLoadingText="Opening dashboard..."
                fields={loginFields}
                secondaryAction={
                    <div className="space-y-5">
                        <div className="flex items-center gap-3">
                            <div className="h-px flex-1 bg-border" />
                            <span className="text-xs uppercase tracking-wider text-muted-foreground">
                                Or continue with
                            </span>
                            <div className="h-px flex-1 bg-border" />
                        </div>

                        <GoogleAuthButton />

                        <div className="space-y-3 text-center text-sm">
                            <div className="flex flex-wrap justify-center gap-x-5 gap-y-3">
                                <Link
                                    href="/forgot-password"
                                    className="font-semibold text-primary hover:underline"
                                >
                                    Forgot password?
                                </Link>
                                <Link
                                    href="/resend-verification"
                                    className="font-semibold text-primary hover:underline"
                                >
                                    Resend verification email
                                </Link>
                            </div>

                            <p className="text-muted-foreground">
                                Don&apos;t have an account?{' '}
                                <Link
                                    href="/register"
                                    className="font-semibold text-primary transition-colors hover:text-primary/80"
                                >
                                    Create account
                                </Link>
                            </p>
                        </div>
                    </div>
                }
            />
        </AuthLayout>
    );
}
