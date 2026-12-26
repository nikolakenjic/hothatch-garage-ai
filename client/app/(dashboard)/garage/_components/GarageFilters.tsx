import Form from 'next/form';
import Link from 'next/link';
import {Search} from 'lucide-react';

import GlassPanel from '@/components/shared/GlassPanel';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import {drivetrainTypes, fuelTypes, transmissionTypes} from '@/lib/validations/car';
import type {GetCarsOptions, GarageSort} from '@/types/car';

import GarageViewSwitch from './GarageViewSwitch';

export const sortOptions = [
    {value: 'recent', label: 'Recently added'},
    {value: 'oldest', label: 'First added'},
    {value: 'year-desc', label: 'Model year, newest first'},
    {value: 'year-asc', label: 'Model year, oldest first'},
] as const satisfies readonly {value: GarageSort; label: string}[];

const selectClass =
    'keyboard-focus h-11 w-full rounded-lg border border-input bg-background px-2.5 text-base text-foreground md:text-sm';

export default function GarageFilters({
    query,
    active,
}: {
    query: GetCarsOptions;
    active: boolean;
}) {
    return (
        <GlassPanel variant="solid" padding="none" className="p-4 sm:p-5">
            <Form
                action="/garage"
                role="search"
                aria-label="Search and filter vehicles"
                className="flex flex-col gap-4"
            >
                <div className="flex flex-wrap items-end gap-3">
                    <div className="min-w-0 flex-[1_1_16rem] space-y-1.5">
                        <Label htmlFor="garage-search">Search vehicles</Label>
                        <div className="relative">
                            <Search className="pointer-events-none absolute top-3.5 left-3 size-4 text-muted-foreground" aria-hidden="true" />
                            <Input
                                id="garage-search"
                                name="search"
                                type="search"
                                defaultValue={query.search}
                                maxLength={100}
                                placeholder="Brand, model or nickname"
                                className="h-11 pl-9"
                            />
                        </div>
                    </div>
                    <GarageViewSwitch />
                </div>
                <div className="grid grid-cols-2 items-end gap-3 lg:grid-cols-[repeat(4,minmax(0,1fr))_auto]">
                    <FilterSelect name="fuelType" label="Fuel" value={query.fuelType} options={fuelTypes} />
                    <FilterSelect name="transmission" label="Transmission" value={query.transmission} options={transmissionTypes} />
                    <FilterSelect name="drivetrain" label="Drivetrain" value={query.drivetrain} options={drivetrainTypes} />
                    <div className="col-span-2 min-w-0 space-y-1.5 sm:col-span-1">
                        <Label htmlFor="garage-sort">Sort by</Label>
                        <select id="garage-sort" name="sort" className={selectClass} defaultValue={query.sort ?? 'recent'}>
                            {sortOptions.map(({value, label}) => <option key={value} value={value}>{label}</option>)}
                        </select>
                    </div>
                    <div className="col-span-2 flex flex-wrap items-center gap-2 lg:col-span-1">
                        <Button type="submit" size="lg">Apply</Button>
                        {active ? (
                            <Button asChild variant="ghost" size="lg">
                                <Link href="/garage">Clear</Link>
                            </Button>
                        ) : null}
                    </div>
                </div>
            </Form>
        </GlassPanel>
    );
}

function FilterSelect({name, label, value, options}: {
    name: string;
    label: string;
    value?: string;
    options: readonly string[];
}) {
    return (
        <div className="min-w-0 space-y-1.5">
            <Label htmlFor={name}>{label}</Label>
            <select id={name} name={name} defaultValue={value ?? ''} className={selectClass}>
                <option value="">Any</option>
                {options.map((option) => (
                    <option key={option} value={option}>
                        {name === 'drivetrain' ? option.toUpperCase() : option[0].toUpperCase() + option.slice(1)}
                    </option>
                ))}
            </select>
        </div>
    );
}
