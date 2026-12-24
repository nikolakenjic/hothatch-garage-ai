'use client';

import {useEffect, useId, useRef, useState, type ChangeEvent} from 'react';

import VehiclePhoto from '@/components/shared/VehiclePhoto';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import {maxPhotoBytes, photoTypes} from '@/lib/cars/photo';

export type PhotoChange = {file: File; preview: string} | 'remove' | undefined;

type Props = {
    existingPhoto?: string;
    change: PhotoChange;
    disabled: boolean;
    onChange: (change: PhotoChange) => void;
};

export default function CarPhotoField({existingPhoto, change, disabled, onChange}: Props) {
    const id = useId();
    const fileInput = useRef<HTMLInputElement>(null);
    const [error, setError] = useState<string>();
    const pendingPhoto = typeof change === 'object' ? change : undefined;
    const preview = pendingPhoto?.preview;
    const source = change === 'remove' ? undefined : preview ?? existingPhoto;

    useEffect(() => {
        if (!preview && fileInput.current) fileInput.current.value = '';
        return () => {
            if (preview) URL.revokeObjectURL(preview);
        };
    }, [preview]);

    function chooseFile(event: ChangeEvent<HTMLInputElement>) {
        const file = event.currentTarget.files?.[0];
        if (!file) return;

        const supportedType = photoTypes.some((type) => file.type === type);
        if (!supportedType || file.size === 0 || file.size > maxPhotoBytes) {
            event.currentTarget.value = '';
            if (pendingPhoto) onChange(undefined);
            setError(supportedType
                ? 'Choose a non-empty image no larger than 4 MB.'
                : 'Choose a JPEG, PNG or WebP image.');
            return;
        }

        setError(undefined);
        onChange({file, preview: URL.createObjectURL(file)});
    }

    function selectChange(next: PhotoChange) {
        setError(undefined);
        onChange(next);
    }

    return (
        <fieldset disabled={disabled} className="space-y-3 border-t border-border-subtle pt-4">
            <legend className="px-1 text-sm font-semibold text-foreground">Vehicle photo <span className="font-normal text-muted-foreground">(optional)</span></legend>
            {source ? (
                <VehiclePhoto
                    src={source}
                    alt={preview ? 'Selected vehicle photo preview' : 'Current vehicle photo'}
                    className="h-36 max-w-xs"
                    imageClassName="object-contain"
                />
            ) : null}
            <Label htmlFor={id}>{source ? 'Choose a replacement photo' : 'Choose vehicle photo'}</Label>
            <Input
                ref={fileInput}
                type="file"
                id={id}
                accept={photoTypes.join(',')}
                onChange={chooseFile}
                aria-invalid={Boolean(error)}
                aria-describedby={`${id}-hint${error ? ` ${id}-error` : ''}`}
                className="h-auto max-w-md py-2"
            />
            <p id={`${id}-hint`} className="caption">JPEG, PNG or WebP. Maximum 4 MB.</p>
            {error ? <p id={`${id}-error`} role="alert" className="text-sm text-destructive">{error}</p> : null}

            {change === 'remove' ? <p className="caption" role="status">The photo will be removed when you save.</p> : null}
            <div className="flex flex-wrap gap-2">
                {pendingPhoto ? (
                    <Button type="button" size="sm" variant="outline" onClick={() => selectChange(undefined)}>
                        Clear selection
                    </Button>
                ) : null}
                {existingPhoto && change !== 'remove' ? (
                    <Button type="button" size="sm" variant="outline" onClick={() => selectChange('remove')}>
                        Remove photo
                    </Button>
                ) : null}
                {change === 'remove' ? (
                    <Button type="button" size="sm" variant="outline" onClick={() => selectChange(undefined)}>
                        Keep current photo
                    </Button>
                ) : null}
            </div>
        </fieldset>
    );
}
