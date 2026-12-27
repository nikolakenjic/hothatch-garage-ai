import type {ComponentProps} from 'react';
import {cn} from '@/lib/utils';

const badgeTones = {
    neutral: 'border-border bg-muted text-muted-foreground',
    primary: 'border-primary/25 bg-primary/10 text-primary',
    ordered: 'border-status-ordered-border bg-status-ordered text-status-ordered-foreground',
    installed:
        'border-status-installed-border bg-status-installed text-status-installed-foreground',
} as const;

export type BadgeTone = keyof typeof badgeTones;

export function Badge({
    tone = 'neutral',
    className,
    ...props
}: ComponentProps<'span'> & {tone?: BadgeTone}) {
    return (
        <span
            data-slot="badge"
            className={cn(
                'inline-flex w-fit items-center rounded-full border px-2.5 py-1 text-xs leading-none font-semibold',
                badgeTones[tone],
                className,
            )}
            {...props}
        />
    );
}
