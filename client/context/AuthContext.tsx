'use client';

import {createContext, useContext, useState} from 'react';
import {useRouter} from 'next/navigation';
import {toast} from 'sonner';
import {DEFAULT_AUTHENTICATED_PATH} from '@/lib/auth/navigation';

import {AuthUser} from '@/types/auth';
import {LoginInput, RegisterInput} from '@/lib/validations/auth';
import AuthService from '@/services/auth.service';

type AuthContextType = {
    user: AuthUser | null;
    login: (data: LoginInput) => Promise<void>;
    register: (data: RegisterInput) => Promise<void>;
    logout: () => Promise<void>;
    updateUser: (user: AuthUser) => void;
    clearUser: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({
    children,
    initialUser = null,
}: {
    children: React.ReactNode;
    initialUser?: AuthUser | null;
}) {
    const router = useRouter();

    const [session, setSession] = useState({serverUser: initialUser, user: initialUser});

    if (session.serverUser !== initialUser) {
        setSession({serverUser: initialUser, user: initialUser});
    }

    const updateUser = (user: AuthUser | null) => {
        setSession({serverUser: initialUser, user});
    };

    const register = async (data: RegisterInput) => {
        const response = await AuthService.register(data);

        if (response.verificationEmailSent) {
            toast.success(
                'Account created. Check your email to verify your account.',
            );
            router.replace('/login');
        } else {
            toast.warning(
                'Account created. We couldn’t send the verification email. Request a new link here.',
            );
            router.replace('/resend-verification');
        }
    };

    const login = async (data: LoginInput) => {
        await AuthService.login(data);

        toast.success('Welcome back!');
        router.replace(DEFAULT_AUTHENTICATED_PATH);
    };

    const logout = async () => {
        try {
            await AuthService.logout();
        } catch {
            toast.error('Could not sign out. Please try again.');
            return;
        }

        updateUser(null);
        router.replace('/login');
    };

    const clearUser = () => {
        updateUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user: session.user,
                login,
                register,
                updateUser,
                logout,
                clearUser,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth(): AuthContextType {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }

    return context;
}
