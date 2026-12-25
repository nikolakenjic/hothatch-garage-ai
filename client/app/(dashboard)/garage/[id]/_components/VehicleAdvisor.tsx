import Link from 'next/link';
import {ArrowUpRight, ClipboardList, History, ListChecks, ScanSearch, Wallet} from 'lucide-react';

import GlassPanel from '@/components/shared/GlassPanel';
import {Button} from '@/components/ui/button';

const actions = [
    {label: 'Build planner', path: 'build-plan', hint: 'Plan a sequence of upgrades.', icon: ClipboardList},
    {label: 'Next upgrade', path: 'next-upgrade', hint: 'Find your next modification.', icon: ListChecks},
    {label: 'Build review', path: 'build-review', hint: 'Review your current setup.', icon: ScanSearch},
    {label: 'Cost analysis', path: 'cost-analysis', hint: 'Compare your options and budget.', icon: Wallet},
] as const;

export default function VehicleAdvisor({carId}: {carId: string}) {
    const vehiclePath = `/garage/${carId}`;

    return (
        <section aria-labelledby="vehicle-advisor-title" className="min-w-0">
            <GlassPanel variant="solid" className="p-4 sm:p-5">
                <h2 id="vehicle-advisor-title" className="section-title">AI Advisor</h2>
                <ul className="mt-4 space-y-2">
                    {actions.map(({label, path, hint, icon: Icon}) => (
                        <li key={path}>
                            <Link
                                href={`${vehiclePath}/${path}`}
                                className="keyboard-focus group flex min-w-0 items-center gap-3 rounded-xl border border-border-subtle bg-surface-muted/50 p-3 hover:border-primary/35 hover:text-primary"
                            >
                                <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
                                <span className="min-w-0 flex-1">
                                    <span className="block text-sm font-semibold">{label}</span>
                                    <span className="caption block">{hint}</span>
                                </span>
                                <ArrowUpRight className="size-4 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
                            </Link>
                        </li>
                    ))}
                </ul>
                <Button asChild variant="outline" className="mt-3 h-11 w-full">
                    <Link href={`${vehiclePath}/ai-history`}>
                        <History className="size-4" aria-hidden="true" />
                        View saved AI advice
                    </Link>
                </Button>
            </GlassPanel>
        </section>
    );
}
