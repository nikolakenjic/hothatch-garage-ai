'use client';

import {createContext, useContext, useState, type ReactNode} from 'react';
import {LayoutGrid, List} from 'lucide-react';

import {Button} from '@/components/ui/button';
import type {Car} from '@/types/car';

import CarCard from './CarCard';

export type GarageView = 'grid' | 'list';

const views = [
    {value: 'grid', label: 'Grid', icon: LayoutGrid},
    {value: 'list', label: 'List', icon: List},
] as const;

const GarageViewContext = createContext<{view: GarageView; setView: (view: GarageView) => void}>({
    view: 'grid',
    setView: () => {},
});

function saveViewPreference(view: GarageView) {
    document.cookie = `garage-view=${view}; Path=/garage; Max-Age=31536000; SameSite=Lax`;
}

export function GarageViewProvider({initialView, children}: {
    initialView: GarageView;
    children: ReactNode;
}) {
    const [view, setView] = useState(initialView);
    return (
        <GarageViewContext.Provider value={{view, setView}}>
            <div className="content-stack">{children}</div>
        </GarageViewContext.Provider>
    );
}

export default function GarageViewSwitch() {
    const {view, setView} = useContext(GarageViewContext);

    function switchView(nextView: GarageView) {
        if (view === nextView) return;

        setView(nextView);
        saveViewPreference(nextView);
    }

    return (
        <div role="group" aria-label="Vehicle view" className="flex w-fit gap-1 rounded-xl border border-border p-1">
            {views.map(({value, label, icon: Icon}) => (
                <Button
                    key={value}
                    type="button"
                    size="sm"
                    variant={view === value ? 'default' : 'ghost'}
                    aria-pressed={view === value}
                    onClick={() => switchView(value)}
                    className="min-h-10 gap-2"
                >
                    <Icon className="size-4" aria-hidden="true" />
                    {label}
                </Button>
            ))}
        </div>
    );
}

export function GarageResults({cars}: {cars: Car[]}) {
    const {view} = useContext(GarageViewContext);
    return (
        <ul className={view === 'grid' ? 'dashboard-grid-3' : 'grid gap-3'}>
            {cars.map((car) => (
                <li key={car._id} className="min-w-0">
                    <CarCard car={car} view={view} />
                </li>
            ))}
        </ul>
    );
}
