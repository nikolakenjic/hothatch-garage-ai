'use client';

import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {toast} from 'sonner';

import AuthForm, {Field} from '@/components/auth/AuthForm';
import AuthLayout from '@/components/auth/AuthLayout';
import {getErrorMessage} from '@/lib/errors';
import {ResetPasswordInput, resetPasswordSchema} from '@/lib/validations/auth';
import AuthService from '@/services/auth.service';

const fields: Field<ResetPasswordInput>[] = [
    {
        name: 'password',
        label: 'New password',
        type: 'password',
        autoComplete: 'new-password',
        placeholder: '••••••••',
    },
];

type ResetPasswordClientProps = {
    token: string | null;
};

export default function ResetPasswordClient({token}: ResetPasswordClientProps) {
    const router = useRouter();
    const form = useForm<ResetPasswordInput>({
        resolver: zodResolver(resetPasswordSchema),
    });

    const onSubmit = async (data: ResetPasswordInput) => {
        if (!token) {
            toast.error('Password reset token is missing.');
            return;
        }

        try {
            const response = await AuthService.resetPassword(token, data);

            toast.success(response.message);
            router.replace('/login');
        } catch (error) {
            toast.error(getErrorMessage(error));
        }
    };

    if (!token) {
        return (
            <AuthLayout
                card={{
                    title: 'Invalid reset link',
                    description:
                        'This password reset link does not contain a valid token.',
                }}
            >
                <div className="space-y-5 text-center">
                    <p role="alert" className="text-sm text-destructive">
                        Password reset token is missing.
                    </p>

                    <Link
                        href="/forgot-password"
                        className="text-sm font-semibold text-primary"
                    >
                        Request a new reset link
                    </Link>
                </div>
            </AuthLayout>
        );
    }

    return (
        <AuthLayout
            card={{
                title: 'Set a new password',
                description:
                    'Enter the new password you want to use for your account.',
            }}
        >
            <AuthForm
                form={form}
                onSubmit={onSubmit}
                submitText="Reset password"
                submitLoadingText="Resetting..."
                fields={fields}
                secondaryAction={
                    <Link
                        href="/login"
                        className="block text-center text-sm font-semibold text-primary"
                    >
                        Back to login
                    </Link>
                }
            />
        </AuthLayout>
    );
}
