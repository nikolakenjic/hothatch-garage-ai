import Link from 'next/link';
import {ArrowLeft, CarFront} from 'lucide-react';

import {PageContainer} from '@/components/layout';
import {Button} from '@/components/ui/button';

export default function VehicleNotFound() {
    return (
        <main className="page-shell">
            <PageContainer className="flex min-h-[70vh] items-center justify-center py-12">
                <div className="w-full max-w-lg text-center">
                    <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                        <CarFront className="size-6" aria-hidden="true" />
                    </div>

                    <p className="eyebrow mt-6">404</p>

                    <h1 className="page-title mt-3">Vehicle not found</h1>

                    <p className="body-text mt-3">
                        This vehicle is unavailable in your garage. It may have
                        been removed, or the link may be incorrect.
                    </p>

                    <Button asChild className="mt-6">
                        <Link href="/garage">
                            <ArrowLeft className="size-4" aria-hidden="true" />
                            Back to garage
                        </Link>
                    </Button>
                </div>
            </PageContainer>
        </main>
    );
}
