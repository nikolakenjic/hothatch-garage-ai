import Link from 'next/link';
import {notFound} from 'next/navigation';
import {ArrowLeft} from 'lucide-react';

import AddModificationButton from '@/app/(dashboard)/garage/_components/forms/AddModificationButton';
import EditCarButton from '@/app/(dashboard)/garage/_components/forms/EditCarButton';
import {PageContainer} from '@/components/layout';
import {Button} from '@/components/ui/button';
import {getServerCar} from '@/lib/cars/server-car';
import {isNotFoundError} from '@/lib/errors';
import {summarizeModifications} from '@/lib/modification-summary';
import ModificationService from '@/services/modification.service';
import {getServerCookieHeader} from '@/lib/auth/server-auth';

import CarHeader from './_components/CarHeader';
import ModificationList from './_components/ModificationList';

type Props = {
    params: Promise<{id: string}>;
};

export default async function CarDetailPage({params}: Props) {
    const {id} = await params;
    const car = await getServerCar(id);
    const cookieHeader = await getServerCookieHeader();

    const requestConfig = {
        headers: {
            Cookie: cookieHeader,
        },
    };

    const modifications = await ModificationService.getModifications(id, requestConfig)
        .catch((error: unknown) => {
            if (isNotFoundError(error)) {
                notFound();
            }

            throw error;
        });

    const summary = summarizeModifications(modifications);

    return (
        <main className="page-shell">
            <PageContainer className="space-y-8 py-8 md:py-10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <Button
                        asChild
                        variant="ghost"
                        size="sm"
                        className="-ml-3 w-fit text-muted-foreground hover:text-foreground"
                    >
                        <Link href="/garage">
                            <ArrowLeft className="size-4" aria-hidden="true" />
                            Back to garage
                        </Link>
                    </Button>
                    <div className="flex flex-wrap gap-3">
                        <EditCarButton car={car} />
                        <AddModificationButton carId={id} />
                    </div>
                </div>

                <CarHeader
                    car={car}
                    modifications={modifications}
                    totalRecordedCost={summary.totalRecordedCost}
                    id={id}
                />

                <ModificationList modifications={modifications} summary={summary} />
            </PageContainer>
        </main>
    );
}
