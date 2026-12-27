import {CarFront} from 'lucide-react';

import {Badge, type BadgeTone} from '@/components/ui/badge';

const upgrades = [
    {name: 'Brake pads', label: 'Installed', tone: 'installed'},
    {name: 'Summer tyres', label: 'Ordered', tone: 'ordered'},
    {name: 'Wheel alignment', label: 'Planned', tone: 'primary'},
] as const satisfies readonly {name: string; label: string; tone: BadgeTone}[];

export default function GaragePreview() {
    return (
        <figure className="overflow-hidden rounded-xl border border-border-subtle bg-background">
            <figcaption className="flex items-center gap-3 border-b border-border-subtle bg-surface-muted px-4 py-4 sm:px-5">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                    <CarFront className="size-5" aria-hidden="true" />
                </div>
                <div>
                    <p className="caption">Example garage</p>
                    <p className="font-heading text-lg font-semibold">2019 Volkswagen Golf GTI</p>
                </div>
            </figcaption>
            <dl className="grid grid-cols-3 divide-x divide-border-subtle border-b border-border-subtle">
                <div className="px-3 py-3 sm:px-5">
                    <dt className="caption">Power</dt>
                    <dd className="text-sm font-semibold">245 hp</dd>
                </div>
                <div className="px-3 py-3 sm:px-5">
                    <dt className="caption">Torque</dt>
                    <dd className="text-sm font-semibold">370 Nm</dd>
                </div>
                <div className="px-3 py-3 sm:px-5">
                    <dt className="caption">Gearbox</dt>
                    <dd className="text-sm font-semibold">Manual</dd>
                </div>
            </dl>
            <ul className="divide-y divide-border-subtle px-4 sm:px-5">
                {upgrades.map(({name, label, tone}) => (
                    <li key={name} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                        <span>{name}</span>
                        <Badge tone={tone}>{label}</Badge>
                    </li>
                ))}
            </ul>
        </figure>
    );
}
