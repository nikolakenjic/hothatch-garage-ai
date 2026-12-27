import Link from 'next/link';
import {ArrowLeft} from 'lucide-react';

import {PageHeader} from '@/components/layout';
import GlassPanel from '@/components/shared/GlassPanel';
import {Button} from '@/components/ui/button';

type AIPageHeaderProps = {
    backHref: string;
    backLabel: string;
    eyebrow: string;
    title: string;
    description: string;
};

export default function AIPageHeader({
    backHref,
    backLabel,
    eyebrow,
    title,
    description,
}: AIPageHeaderProps) {
    return (
        <div className="min-w-0 space-y-5">
            <Button
                asChild
                variant="ghost"
                className="-ml-3 h-auto min-h-11 max-w-full justify-start whitespace-normal text-left"
            >
                <Link href={backHref}>
                    <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
                    <span className="min-w-0 [overflow-wrap:anywhere]">{backLabel}</span>
                </Link>
            </Button>
            <GlassPanel variant="solid" padding="lg" className="bg-linear-to-br from-primary/10 via-surface to-surface">
                <PageHeader eyebrow={eyebrow} title={title} description={description} />
            </GlassPanel>
        </div>
    );
}
