'use client';

import {useState, type ReactElement, type ReactNode} from 'react';
import {Dialog} from 'radix-ui';
import {X} from 'lucide-react';

import {Button} from '@/components/ui/button';
import {cn} from '@/lib/utils';

type FormDialogControls = {
    onSuccess: () => void;
    onSavingChange: (isSaving: boolean) => void;
};

type FormDialogProps = {
    trigger: ReactElement;
    title: string;
    description: string;
    wide?: boolean;
    children: (controls: FormDialogControls) => ReactNode;
};

export default function FormDialog({
    trigger,
    title,
    description,
    wide = false,
    children,
}: FormDialogProps) {
    const [open, setOpen] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    return (
        <Dialog.Root
            open={open}
            onOpenChange={(nextOpen) => {
                if (!isSaving) setOpen(nextOpen);
            }}
        >
            <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" />
                <Dialog.Content
                    aria-busy={isSaving}
                    onEscapeKeyDown={(event) => {
                        if (isSaving) event.preventDefault();
                    }}
                    onInteractOutside={(event) => {
                        if (isSaving) event.preventDefault();
                    }}
                    className={cn(
                        'fixed left-1/2 top-1/2 z-50 flex max-h-[90dvh] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-xl',
                        wide ? 'max-w-2xl' : 'max-w-lg',
                    )}
                >
                    <div className="shrink-0 border-b border-border px-5 py-4 pr-14 sm:px-6 sm:pr-14">
                        <Dialog.Title className="text-xl font-semibold text-foreground">
                            {title}
                        </Dialog.Title>
                        <Dialog.Description className="mt-2 text-sm text-muted-foreground">
                            {description}
                        </Dialog.Description>
                    </div>

                    <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-6">
                        {children({
                            onSuccess: () => setOpen(false),
                            onSavingChange: setIsSaving,
                        })}
                    </div>

                    <div className="shrink-0 border-t border-border bg-background px-5 py-4 sm:px-6">
                        <Dialog.Close asChild>
                            <Button type="button" variant="outline" disabled={isSaving} className="h-11 w-full">
                                Cancel
                            </Button>
                        </Dialog.Close>
                    </div>
                    <Dialog.Close asChild>
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            disabled={isSaving}
                            aria-label="Close form"
                            className="absolute right-2 top-2 size-11"
                        >
                            <X className="size-4" aria-hidden="true" />
                        </Button>
                    </Dialog.Close>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
}
