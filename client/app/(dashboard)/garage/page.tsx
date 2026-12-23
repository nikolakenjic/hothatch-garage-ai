import type {Metadata} from 'next';
import {cookies} from 'next/headers';
import Link from 'next/link';
import {redirect} from 'next/navigation';
import {ChevronLeft, ChevronRight, SearchX} from 'lucide-react';

import {PageContainer} from '@/components/layout';
import EmptyState from '@/components/states/EmptyState';
import {Button} from '@/components/ui/button';
import {getServerAuthenticatedUser, getServerCookieHeader} from '@/lib/auth/server-auth';
import {drivetrainTypes, fuelTypes, transmissionTypes} from '@/lib/validations/car';
import CarService from '@/services/car.service';
import type {GetCarsOptions} from '@/types/car';

import {GarageResults, GarageViewProvider} from './_components/GarageViewSwitch';
import EmptyGarage from './_components/EmptyGarage';
import GarageFilters, {sortOptions} from './_components/GarageFilters';
import GarageHeader from './_components/GarageHeader';

export const metadata: Metadata = {title: 'Garage'};

type GaragePageProps = {
    searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

const GARAGE_PAGE_SIZE = 10;

function firstValue(value: string | string[] | undefined): string | undefined {
    return Array.isArray(value) ? value[0] : value;
}

function garageHref(page: number, query: GetCarsOptions): string {
    const params = new URLSearchParams();
    if (query.search) params.set('search', query.search);
    if (query.fuelType) params.set('fuelType', query.fuelType);
    if (query.transmission) params.set('transmission', query.transmission);
    if (query.drivetrain) params.set('drivetrain', query.drivetrain);
    if (query.sort && query.sort !== 'recent') params.set('sort', query.sort);
    if (page > 1) params.set('page', String(page));
    const value = params.toString();
    return value ? `/garage?${value}` : '/garage';
}

export default async function GaragePage({searchParams}: GaragePageProps) {
    const params = await searchParams;
    const query: GetCarsOptions = {
        search: (firstValue(params?.search) ?? '').trim().slice(0, 100),
        fuelType: fuelTypes.find((value) => value === firstValue(params?.fuelType)),
        transmission: transmissionTypes.find((value) => value === firstValue(params?.transmission)),
        drivetrain: drivetrainTypes.find((value) => value === firstValue(params?.drivetrain)),
        sort: sortOptions.find(({value}) => value === firstValue(params?.sort))?.value,
    };
    const hasFilters = Boolean(query.search || query.fuelType || query.transmission || query.drivetrain);
    const hasCustomQuery = hasFilters || Boolean(query.sort && query.sort !== 'recent');
    const requestedPage = Number(firstValue(params?.page));
    const currentPage =
        Number.isSafeInteger(requestedPage) &&
        requestedPage > 0 &&
        requestedPage <= Math.floor(Number.MAX_SAFE_INTEGER / GARAGE_PAGE_SIZE)
            ? requestedPage
            : 1;

    const [user, cookieHeader, cookieStore] = await Promise.all([
        getServerAuthenticatedUser(),
        getServerCookieHeader(),
        cookies(),
    ]);
    const view = cookieStore.get('garage-view')?.value === 'list' ? 'list' : 'grid';
    const {cars, pagination} = await CarService.getCars(
        {...query, page: currentPage, limit: GARAGE_PAGE_SIZE, includeStats: true},
        {headers: {Cookie: cookieHeader}},
    );
    const lastPage = Math.max(1, pagination.totalPages);
    if (currentPage > lastPage) {
        redirect(garageHref(lastPage, query));
    }

    const firstResult = (pagination.currentPage - 1) * pagination.limit + 1;
    const lastResult = firstResult + cars.length - 1;
    const isEmptyGarage = pagination.totalCars === 0 && !hasFilters;

    return (
        <main className="page-shell">
            <PageContainer className="page-content">
                <GarageViewProvider initialView={view}>
                    <GarageHeader showAdd={!isEmptyGarage} />

                    {!isEmptyGarage ? (
                        <GarageFilters key={garageHref(1, query)} query={query} active={hasCustomQuery} />
                    ) : null}

                    {cars.length > 0 ? (
                        <section aria-labelledby="garage-results" className="space-y-4">
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <h2 id="garage-results" className="section-title">Vehicles</h2>
                                <p className="caption" role="status">
                                    Showing {firstResult}–{lastResult} of {pagination.totalCars}
                                    {hasFilters ? ' matching' : ''}
                                    {pagination.totalCars === 1 ? ' vehicle' : ' vehicles'}
                                </p>
                            </div>
                            <GarageResults cars={cars} primaryCarId={user.primaryCarId ?? null} />
                            <p className="caption">Recorded cost includes planned modifications.</p>
                        </section>
                    ) : isEmptyGarage ? (
                        <EmptyGarage />
                    ) : (
                        <EmptyState
                            title="No matching vehicles"
                            description="Try a different search or clear the filters to see all vehicles."
                            icon={<SearchX className="size-5" aria-hidden="true" />}
                        />
                    )}

                    {pagination.totalPages > 1 ? (
                        <nav aria-label="Garage pagination" className="grid grid-cols-2 items-center gap-2 sm:flex sm:justify-between">
                            <p className="caption col-span-2 text-center sm:order-2" aria-current="page">
                                Page {pagination.currentPage} of {pagination.totalPages}
                            </p>
                            <PageLink
                                href={garageHref(pagination.currentPage - 1, query)}
                                enabled={pagination.currentPage > 1}
                                direction="previous"
                            />
                            <PageLink
                                href={garageHref(pagination.currentPage + 1, query)}
                                enabled={pagination.currentPage < lastPage}
                                direction="next"
                            />
                        </nav>
                    ) : null}
                </GarageViewProvider>
            </PageContainer>
        </main>
    );
}

function PageLink({href, enabled, direction}: {href: string; enabled: boolean; direction: 'previous' | 'next'}) {
    const isPrevious = direction === 'previous';
    const className = isPrevious ? 'sm:order-1' : 'sm:order-3';
    const content = isPrevious ? (
        <>
            <ChevronLeft className="size-4" aria-hidden="true" /> Previous
        </>
    ) : (
        <>
            Next <ChevronRight className="size-4" aria-hidden="true" />
        </>
    );

    return enabled ? (
        <Button asChild variant="outline" className={className}>
            <Link href={href}>{content}</Link>
        </Button>
    ) : (
        <Button type="button" variant="outline" disabled className={className}>
            {content}
        </Button>
    );
}
