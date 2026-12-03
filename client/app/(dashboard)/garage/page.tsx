import Form from 'next/form';
import Link from 'next/link';
import {redirect} from 'next/navigation';
import {ChevronLeft, ChevronRight, Search, SearchX} from 'lucide-react';

import {PageContainer} from '@/components/layout';
import EmptyState from '@/components/states/EmptyState';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import {getServerCookieHeader} from '@/lib/auth/server-auth';
import CarService from '@/services/car.service';

import AddCarSection from './_components/AddCarSection';
import CarCard from './_components/CarCard';
import EmptyGarage from './_components/EmptyGarage';
import GarageHeader from './_components/GarageHeader';

type GaragePageProps = {
    searchParams?: Promise<{
        page?: string | string[];
        search?: string | string[];
    }>;
};

const GARAGE_PAGE_SIZE = 10;

function firstValue(value: string | string[] | undefined): string | undefined {
    return Array.isArray(value) ? value[0] : value;
}

function garageHref(page: number, search: string): string {
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (page > 1) params.set('page', String(page));
    const query = params.toString();
    return query ? `/garage?${query}` : '/garage';
}

export default async function GaragePage({searchParams}: GaragePageProps) {
    const params = await searchParams;
    const search = (firstValue(params?.search) ?? '').trim().slice(0, 100);
    const requestedPage = Number(firstValue(params?.page));
    const currentPage =
        Number.isSafeInteger(requestedPage) &&
        requestedPage > 0 &&
        requestedPage <= Math.floor(Number.MAX_SAFE_INTEGER / GARAGE_PAGE_SIZE)
            ? requestedPage
            : 1;

    const cookieHeader = await getServerCookieHeader();
    const {cars, pagination} = await CarService.getCars(
        {page: currentPage, limit: GARAGE_PAGE_SIZE, search},
        {headers: {Cookie: cookieHeader}},
    );

    const lastPage = Math.max(1, pagination.totalPages);
    if (currentPage > lastPage) {
        redirect(garageHref(lastPage, search));
    }

    const firstResult = (pagination.currentPage - 1) * pagination.limit + 1;
    const lastResult = firstResult + cars.length - 1;
    const hasPreviousPage = pagination.currentPage > 1;
    const hasNextPage = pagination.currentPage < pagination.totalPages;

    return (
        <main className="page-shell">
            <PageContainer className="page-content content-stack">
                <GarageHeader carsCount={pagination.totalCars} search={search} />

                <Form
                    action="/garage"
                    role="search"
                    aria-label="Search your garage"
                    className="flex flex-col gap-3 sm:flex-row sm:items-end"
                >
                    <div className="flex-1 space-y-2">
                        <Label htmlFor="garage-search">Search vehicles</Label>
                        <Input
                            key={search}
                            id="garage-search"
                            name="search"
                            type="search"
                            defaultValue={search}
                            maxLength={100}
                            placeholder="Brand, model or nickname"
                            className="h-11"
                        />
                    </div>
                    <Button type="submit" className="h-11 gap-2">
                        <Search className="size-4" aria-hidden="true" />
                        Search
                    </Button>
                    {search ? (
                        <Button asChild variant="outline" className="h-11">
                            <Link href="/garage">Clear search</Link>
                        </Button>
                    ) : null}
                </Form>

                <AddCarSection />

                {cars.length === 0 ? (
                    search ? (
                        <EmptyState
                            title="No matching vehicles"
                            description="Try another brand, model or nickname, or clear your search to see all vehicles."
                            icon={<SearchX className="size-5" aria-hidden="true" />}
                            action={
                                <Button asChild variant="outline">
                                    <Link href="/garage">Show all vehicles</Link>
                                </Button>
                            }
                        />
                    ) : (
                        <EmptyGarage />
                    )
                ) : (
                    <>
                        <p className="text-sm text-muted-foreground" role="status">
                            Showing {firstResult}–{lastResult} of {pagination.totalCars}{' '}
                            {search ? 'matching vehicles' : 'vehicles'}
                        </p>
                        <section aria-label="Your vehicles" className="dashboard-grid-3">
                            {cars.map((car) => <CarCard key={car._id} car={car} />)}
                        </section>
                    </>
                )}

                {pagination.totalPages > 1 ? (
                    <nav
                        aria-label="Garage pagination"
                        className="flex items-center justify-between gap-3"
                    >
                        {hasPreviousPage ? (
                            <Button asChild variant="outline">
                                <Link href={garageHref(pagination.currentPage - 1, search)}>
                                    <ChevronLeft className="size-4" aria-hidden="true" />
                                    Previous
                                </Link>
                            </Button>
                        ) : (
                            <Button variant="outline" disabled>
                                <ChevronLeft className="size-4" aria-hidden="true" />
                                Previous
                            </Button>
                        )}
                        <p className="text-sm text-muted-foreground" aria-current="page">
                            Page {pagination.currentPage} of {pagination.totalPages}
                        </p>
                        {hasNextPage ? (
                            <Button asChild variant="outline">
                                <Link href={garageHref(pagination.currentPage + 1, search)}>
                                    Next
                                    <ChevronRight className="size-4" aria-hidden="true" />
                                </Link>
                            </Button>
                        ) : (
                            <Button variant="outline" disabled>
                                Next
                                <ChevronRight className="size-4" aria-hidden="true" />
                            </Button>
                        )}
                    </nav>
                ) : null}
            </PageContainer>
        </main>
    );
}
