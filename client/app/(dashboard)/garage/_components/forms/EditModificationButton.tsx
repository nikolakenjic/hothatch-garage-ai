'use client';

import {useState} from 'react';
import {Dialog} from 'radix-ui';
import {X} from 'lucide-react';

import {Button} from '@/components/ui/button';
import type {Modification} from '@/types/modification';

import EditModificationForm from './EditModificationForm';

type EditModificationButtonProps = {
    mod: Modification;
};

export default function EditModificationButton({mod}: EditModificationButtonProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    return (
        <Dialog.Root
            open={isEditing}
            onOpenChange={(open) => {
                if (!isSaving) setIsEditing(open);
            }}
        >
            <Dialog.Trigger asChild>
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    aria-label={`Edit ${mod.title}`}
                >
                    Edit
                </Button>
            </Dialog.Trigger>
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" />
                <Dialog.Content aria-busy={isSaving} className="fixed left-1/2 top-1/2 z-50 max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-border bg-background p-5 shadow-xl sm:p-6">
                    <div className="mb-6 pr-9">
                        <Dialog.Title className="text-xl font-semibold text-foreground">
                            Edit modification
                        </Dialog.Title>
                        <Dialog.Description className="mt-2 text-sm text-muted-foreground">
                            Update the details and current status of {mod.title}.
                        </Dialog.Description>
                    </div>

                    <EditModificationForm
                        mod={mod}
                        onSuccess={() => setIsEditing(false)}
                        onSavingChange={setIsSaving}
                    />

                    <Dialog.Close asChild>
                        <Button type="button" variant="outline" disabled={isSaving} className="mt-3 w-full">
                            Cancel
                        </Button>
                    </Dialog.Close>
                    <Dialog.Close asChild>
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            disabled={isSaving}
                            aria-label="Close edit modification"
                            className="absolute right-3 top-3"
                        >
                            <X className="size-4" aria-hidden="true" />
                        </Button>
                    </Dialog.Close>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
}
