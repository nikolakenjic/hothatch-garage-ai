'use client';

import Image from 'next/image';
import {CarFront} from 'lucide-react';
import {useState, type ReactNode} from 'react';

import {cn} from '@/lib/utils';

type VehiclePhotoProps = {
    src?: string;
    alt?: string;
    loading?: 'lazy' | 'eager';
    className?: string;
    imageClassName?: string;
    iconClassName?: string;
    children?: ReactNode;
};

export default function VehiclePhoto({
    src,
    alt = '',
    loading = 'lazy',
    className,
    imageClassName,
    iconClassName,
    children,
}: VehiclePhotoProps) {
    return (
        <div className={cn(
            'relative flex items-center justify-center overflow-hidden rounded-xl border border-primary/15 bg-linear-to-br from-primary/15 to-surface-muted text-primary',
            className,
        )}>
            {src
                ? <PhotoImage
                    key={src}
                    src={src}
                    alt={alt}
                    loading={loading}
                    className={imageClassName}
                    iconClassName={iconClassName}
                />
                : <PhotoPlaceholder className={iconClassName} />}
            {children}
        </div>
    );
}

function PhotoImage({src, alt, loading, className, iconClassName}: {
    src: string;
    alt: string;
    loading: 'lazy' | 'eager';
    className?: string;
    iconClassName?: string;
}) {
    const [failed, setFailed] = useState(false);
    if (failed) return <PhotoPlaceholder className={iconClassName} />;

    // The API already resizes the image and checks permission at request time.
    // Serving it directly preserves cookies and prevents a separate optimizer cache.
    return (
        <Image
            src={src}
            alt={alt}
            fill
            loading={loading}
            unoptimized
            className={cn('object-cover', className)}
            onError={() => setFailed(true)}
        />
    );
}

function PhotoPlaceholder({className}: {className?: string}) {
    return <CarFront className={cn('size-8', className)} aria-hidden="true" />;
}
