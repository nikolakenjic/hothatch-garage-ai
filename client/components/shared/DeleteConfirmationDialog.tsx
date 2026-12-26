'use client';

import {useRef, useState, type ReactElement} from 'react';
import {AlertDialog} from 'radix-ui';
import {LoaderCircle, Trash2} from 'lucide-react';

import {Button} from '@/components/ui/button';
import {getErrorMessage} from '@/lib/errors';

type DeleteConfirmationDialogProps = {
    trigger: ReactElement;
    title: string;
    description: string;
    confirmLabel: string;
    onConfirm: () => Promise<void>;
};

export default function DeleteConfirmationDialog({
    trigger,
    title,
    description,
    confirmLabel,
    onConfirm,
}: DeleteConfirmationDialogProps) {
    const [open, setOpen] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const deletingRef = useRef(false);

    const handleConfirm = async () => {
        if (deletingRef.current) return;

        deletingRef.current = true;
        setIsDeleting(true);
        setError(null);

        try {
            await onConfirm();
            setOpen(false);
        } catch (error) {
            setError(getErrorMessage(error));
        } finally {
            deletingRef.current = false;
            setIsDeleting(false);
        }
    };

    return (
        <AlertDialog.Root
            open={open}
            onOpenChange={(nextOpen) => {
                if (deletingRef.current) return;
                setError(null);
                setOpen(nextOpen);
            }}
        >
            <AlertDialog.Trigger asChild>{trigger}</AlertDialog.Trigger>
            <AlertDialog.Portal>
                <AlertDialog.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" />
                <AlertDialog.Content
                    aria-busy={isDeleting}
                    onEscapeKeyDown={(event) => {
                        if (deletingRef.current) event.preventDefault();
                    }}
                    className="fixed left-1/2 top-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 flex-col overflow-y-auto overscroll-contain rounded-2xl border border-border bg-background shadow-xl"
                >
                    <div className="min-w-0 shrink-0 p-5 sm:p-6">
                        <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
                            <Trash2 className="size-5" aria-hidden="true" />
                        </div>
                        <AlertDialog.Title className="text-xl font-semibold text-foreground [overflow-wrap:anywhere]">
                            {title}
                        </AlertDialog.Title>
                        <AlertDialog.Description className="mt-3 text-sm leading-6 text-muted-foreground [overflow-wrap:anywhere]">
                            {description}
                        </AlertDialog.Description>
                        {error ? (
                            <p role="alert" className="mt-4 text-sm text-destructive [overflow-wrap:anywhere]">
                                {error}
                            </p>
                        ) : null}
                    </div>
                    <div className="flex shrink-0 flex-col gap-3 border-t border-border p-5 sm:flex-row sm:justify-end sm:p-6">
                        <AlertDialog.Cancel asChild>
                            <Button type="button" variant="outline" disabled={isDeleting} className="h-11">
                                Cancel
                            </Button>
                        </AlertDialog.Cancel>
                        <AlertDialog.Action asChild>
                            <Button
                                type="button"
                                variant="destructive"
                                disabled={isDeleting}
                                className="h-auto min-h-11 whitespace-normal [overflow-wrap:anywhere]"
                                onClick={(event) => {
                                    event.preventDefault();
                                    void handleConfirm();
                                }}
                            >
                                {isDeleting ? <LoaderCircle className="size-4 motion-safe:animate-spin" aria-hidden="true" /> : null}
                                {isDeleting ? 'Deleting...' : confirmLabel}
                            </Button>
                        </AlertDialog.Action>
                    </div>
                </AlertDialog.Content>
            </AlertDialog.Portal>
        </AlertDialog.Root>
    );
}
