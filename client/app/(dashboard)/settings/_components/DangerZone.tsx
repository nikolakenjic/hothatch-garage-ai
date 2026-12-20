'use client';

import {useRouter} from 'next/navigation';
import {toast} from 'sonner';
import {AlertTriangle, Trash2} from 'lucide-react';
import {useAuth} from '@/context/AuthContext';

import GlassPanel from '@/components/shared/GlassPanel';
import {Button} from '@/components/ui/button';
import DeleteConfirmationDialog from '@/components/shared/DeleteConfirmationDialog';
import UserService from '@/services/user.service';

export default function DangerZone() {
    const router = useRouter();
    const {clearUser} = useAuth();

    const handleDeleteAccount = async () => {
        await UserService.deleteAccount();

        clearUser();
        toast.success('Account deleted successfully');
        router.replace('/register');
        router.refresh();
    };

    return (
        <GlassPanel
            variant="solid"
            padding="lg"
            className="border-destructive/30"
        >
            <div className="flex items-start gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
                    <AlertTriangle className="size-5" aria-hidden="true" />
                </div>

                <div>
                    <p className="eyebrow text-destructive">Danger zone</p>

                    <h2 className="section-title mt-2">Delete account</h2>

                    <p className="body-text mt-2">
                        Permanently remove your account and all associated
                        garage and AI data.
                    </p>
                </div>
            </div>

            <div className="mt-7 flex flex-col gap-5 rounded-xl border border-destructive/25 bg-destructive/5 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <p className="text-sm font-semibold text-foreground">
                        Permanently delete this account
                    </p>

                    <p className="mt-1 max-w-xl text-sm leading-6 text-muted-foreground">
                        This removes your profile, vehicles, modifications,
                        recommendation history, and active sessions. It cannot
                        be reversed.
                    </p>
                </div>

                <DeleteConfirmationDialog
                    title="Permanently delete your account?"
                    description="Your profile, vehicles, modifications, saved AI advice and active sessions will be deleted. This cannot be undone."
                    confirmLabel="Delete account"
                    onConfirm={handleDeleteAccount}
                    trigger={
                        <Button
                            type="button"
                            variant="destructive"
                            className="h-auto min-h-11 w-full shrink-0 whitespace-normal py-3 sm:w-auto"
                        >
                            <Trash2 className="size-4" aria-hidden="true" />
                            Delete account
                        </Button>
                    }
                />
            </div>
        </GlassPanel>
    );
}
