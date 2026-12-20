'use client';

import {useState, type ComponentProps} from 'react';
import {Eye, EyeOff} from 'lucide-react';
import {Input} from '@/components/ui/input';
import {cn} from '@/lib/utils';

type PasswordInputProps = Omit<ComponentProps<'input'>, 'type'> & {
    id: string;
    label: string;
    showRequirements?: boolean;
};

export default function PasswordInput({
    id,
    label,
    showRequirements = false,
    className,
    'aria-describedby': describedBy,
    ...props
}: PasswordInputProps) {
    const [visible, setVisible] = useState(false);
    const Icon = visible ? EyeOff : Eye;
    const requirementsId = showRequirements ? `${id}-requirements` : undefined;

    return (
        <>
            <div className="relative">
                <Input
                    {...props}
                    id={id}
                    type={visible ? 'text' : 'password'}
                    className={cn(className, 'pr-12')}
                    aria-describedby={
                        [requirementsId, describedBy].filter(Boolean).join(' ') || undefined
                    }
                />
                <button
                    type="button"
                    aria-controls={id}
                    aria-label={`${visible ? 'Hide' : 'Show'} ${label.toLowerCase()}`}
                    disabled={props.disabled}
                    onClick={() => setVisible((current) => !current)}
                    className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
                >
                    <Icon className="size-4" aria-hidden="true" />
                </button>
            </div>
            {showRequirements ? (
                <p id={requirementsId} className="text-sm leading-5 text-muted-foreground">
                    Use 8–72 characters with at least one uppercase letter (A–Z),
                    one lowercase letter (a–z) and one number (0–9). Some
                    characters take more than one byte. The limit is 72 bytes.
                </p>
            ) : null}
        </>
    );
}
