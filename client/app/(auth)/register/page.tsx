'use client';

import {useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {toast} from 'sonner';
import {RegisterInput, registerSchema} from '@/lib/validations/auth';
import {useAuth} from '@/context/AuthContext';
import AuthForm, {Field} from '@/components/auth/AuthForm';
import AuthLayout from '@/components/auth/AuthLayout';
import {getErrorMessage} from '@/lib/errors';
import Link from 'next/link';
import GoogleAuthButton from '@/components/auth/GoogleAuthButton';

const registerFields: Field<RegisterInput>[] = [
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
        autoComplete: 'new-password',
        placeholder: '••••••••',
    },
];

export default function RegisterPage() {
    const {register: signUp} = useAuth();

    const form = useForm<RegisterInput>({
        resolver: zodResolver(registerSchema),
    });

    const onSubmit = async (data: RegisterInput) => {
        try {
            await signUp(data);
        } catch (error) {
            toast.error(getErrorMessage(error));
        }
    };

    return (
        <AuthLayout
            usesAccountEmail
            hero={{
                title: 'Your build deserves',
                highlight: 'a better workspace.',
                description:
                    'Create a structured home for your car, modifications, costs, and future upgrade plans.',
                features: [
                    {
                        title: 'Organized from day one',
                        description:
                            'Keep vehicle and build data in one place.',
                    },
                    {
                        title: 'Built around your car',
                        description:
                            'Recommendations use your real garage context.',
                    },
                    {
                        title: 'Plan with confidence',
                        description:
                            'Review costs and prioritize meaningful upgrades.',
                    },
                ],
            }}
            card={{
                eyebrow: 'Create your account',
                title: 'Start your garage',
                description:
                    'Create an account and add your first car in a few minutes.',
            }}
        >
            <AuthForm
                form={form}
                onSubmit={onSubmit}
                submitText="Create account"
                submitLoadingText="Starting garage..."
                fields={registerFields}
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

                        <p className="text-center text-sm text-muted-foreground">
                            Already have an account?{' '}
                            <Link
                                href="/login"
                                className="font-semibold text-primary transition-colors hover:text-primary/80"
                            >
                                Login
                            </Link>
                        </p>
                    </div>
                }
            />
        </AuthLayout>
    );
}
