import Link from 'next/link';
import {
    Bot,
    BrainCircuit,
    ChevronRight,
    CircleDollarSign,
    Fuel,
    Gauge,
    History,
    Layers3,
    Settings2,
    Sparkles,
} from 'lucide-react';

import GlassPanel from '@/components/shared/GlassPanel';
import VehiclePhoto from '@/components/shared/VehiclePhoto';
import {Button} from '@/components/ui/button';
import {formatEuro} from '@/lib/currency';
import {ownedVehiclePhotoUrl} from '@/lib/cars/photo';
import {Car} from '@/types/car';
import {Modification} from '@/types/modification';

type CarHeaderProps = {
    car: Car;
    modifications: Modification[];
    totalRecordedCost: number;
    id: string;
};

export default function CarHeader({
    car,
    modifications,
    totalRecordedCost,
    id,
}: CarHeaderProps) {
    const vehicleName = car.nickname
        ? car.nickname
        : `${car.brand} ${car.model}`;

    const vehicleSubtitle = car.nickname
        ? `${car.brand} ${car.model}`
        : `Model year ${car.year}`;

    const specifications = [
        {
            label: 'Power / torque',
            value: [
                car.horsepower != null ? `${car.horsepower} hp` : 'Not added',
                car.torque != null ? `${car.torque} Nm` : 'Not added',
            ].join(' · '),
            icon: Gauge,
        },
        {
            label: 'Fuel',
            value: car.fuelType ?? 'Not added',
            icon: Fuel,
        },
        {
            label: 'Drivetrain',
            value: car.drivetrain ?? 'Not added',
            icon: Settings2,
        },
        {
            label: 'Transmission',
            value: car.transmission ?? 'Not added',
            icon: Layers3,
        },
    ];

    const aiActions = [
        {
            title: 'Build planner',
            description: 'Create a structured upgrade roadmap.',
            href: `/garage/${id}/build-plan`,
            icon: Sparkles,
        },
        {
            title: 'Next upgrade',
            description: 'Find the best next modification.',
            href: `/garage/${id}/next-upgrade`,
            icon: ChevronRight,
        },
        {
            title: 'Build review',
            description: 'Analyze the current vehicle setup.',
            href: `/garage/${id}/build-review`,
            icon: BrainCircuit,
        },
        {
            title: 'Cost analysis',
            description: 'Review build costs and priorities.',
            href: `/garage/${id}/cost-analysis`,
            icon: CircleDollarSign,
        },
    ];

    return (
        <GlassPanel padding="none" className="overflow-hidden">
            <div className="border-b border-border p-6 md:p-8">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                    <div className="min-w-0 max-w-2xl">
                        <div className="mb-4 flex items-center gap-2">
                            <span className="inline-flex items-center rounded-full border border-border bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground">
                                Vehicle profile
                            </span>

                            <span className="text-sm text-muted-foreground">
                                {car.year}
                            </span>
                        </div>

                        <h1 className="text-3xl font-semibold tracking-tight text-foreground [overflow-wrap:anywhere] md:text-5xl">
                            {vehicleName}
                        </h1>

                        <p className="mt-3 text-base text-muted-foreground [overflow-wrap:anywhere]">
                            {vehicleSubtitle}
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                        <StatCard
                            label="Modifications"
                            value={modifications.length.toString()}
                        />

                        <StatCard
                            label="Recorded cost"
                            value={formatEuro(totalRecordedCost)}
                        />

                        <StatCard
                            label="AI advisor"
                            value="Ready"
                            className="col-span-2 sm:col-span-1"
                        />
                    </div>
                </div>
            </div>

            {car.photo ? (
                <div className="border-b border-border bg-background/50 px-6 py-4 md:px-8">
                    <VehiclePhoto
                        src={ownedVehiclePhotoUrl(car)}
                        alt={`Photo of ${car.brand} ${car.model}`}
                        className="aspect-video max-h-80 w-full"
                        imageClassName="object-contain"
                    />
                </div>
            ) : null}

            <div className="grid gap-px bg-border lg:grid-cols-[1fr_1.15fr]">
                <section className="bg-background/50 p-6 md:p-8">
                    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                        Vehicle overview
                    </p>

                    <div className="grid gap-3 sm:grid-cols-2">
                        {specifications.map((specification) => {
                            const Icon = specification.icon;

                            return (
                                <div
                                    key={specification.label}
                                    className="flex items-center gap-3 rounded-xl border border-border bg-background/60 p-4"
                                >
                                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted">
                                        <Icon className="size-4 text-muted-foreground" />
                                    </div>

                                    <div className="min-w-0">
                                        <p className="text-xs text-muted-foreground">
                                            {specification.label}
                                        </p>

                                        <p className="break-words text-sm font-medium text-foreground [overflow-wrap:anywhere]">
                                            {specification.value}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>

                <section className="bg-background/50 p-6 md:p-8">
                    <div className="mb-4 flex items-center justify-between gap-4">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                                AI garage advisor
                            </p>

                            <p className="mt-1 text-sm text-muted-foreground">
                                Analyze, plan and improve this build.
                            </p>
                        </div>

                        <div className="flex size-10 items-center justify-center rounded-xl border border-border bg-muted/50">
                            <Bot className="size-5 text-muted-foreground" />
                        </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                        {aiActions.map((action) => {
                            const Icon = action.icon;

                            return (
                                <Button
                                    key={action.title}
                                    asChild
                                    variant="outline"
                                    className="h-auto justify-start whitespace-normal p-4 text-left"
                                >
                                    <Link href={action.href}>
                                        <Icon className="size-4 shrink-0" />

                                        <span>
                                            <span className="block text-sm font-medium">
                                                {action.title}
                                            </span>

                                            <span className="mt-1 block text-xs font-normal text-muted-foreground">
                                                {action.description}
                                            </span>
                                        </span>
                                    </Link>
                                </Button>
                            );
                        })}
                    </div>
                    <Button asChild variant="secondary" className="mt-3 h-11 w-full">
                        <Link href={`/garage/${id}/ai-history`}>
                            <History className="size-4" aria-hidden="true" />
                            View saved AI advice
                        </Link>
                    </Button>
                </section>
            </div>
        </GlassPanel>
    );
}

type StatCardProps = {
    label: string;
    value: string;
    className?: string;
};

function StatCard({label, value, className}: StatCardProps) {
    return (
        <div
            className={`min-w-0 rounded-xl border border-border bg-background/60 px-4 py-3 ${
                className ?? ''
            }`}
        >
            <p className="break-words text-base font-semibold tracking-tight text-foreground [overflow-wrap:anywhere] sm:text-lg">
                {value}
            </p>

            <p className="mt-0.5 text-xs text-muted-foreground">{label}</p>
        </div>
    );
}
