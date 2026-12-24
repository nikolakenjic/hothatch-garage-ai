import type {Metadata} from 'next';
import {notFound} from 'next/navigation';

import {PageContainer} from '@/components/layout';
import {isNotFoundError} from '@/lib/errors';
import UserService from '@/services/user.service';

import PublicGarage from './_components/PublicGarage';
import PublicProfileHeader from './_components/PublicProfileHeader';
import PublicProfileStats from './_components/PublicProfileStats';

export const metadata: Metadata = {
    title: 'Public profile',
    description: 'View the profile and garage details this owner has chosen to share.',
};

type Props = {
    params: Promise<{
        username: string;
    }>;
};

export default async function PublicProfilePage({params}: Props) {
    const {username} = await params;

    let data;

    try {
        data = await UserService.getPublicProfile(username);
    } catch (error) {
        if (isNotFoundError(error)) {
            notFound();
        }

        throw error;
    }

    const {profile, stats, cars} = data;

    return (
        <main id="main-content" tabIndex={-1} className="page-shell">
            <PageContainer className="space-y-8 py-8 md:py-10">
                <PublicProfileHeader profile={profile} />
                <PublicProfileStats stats={stats} />
                <PublicGarage username={profile.username} publicGarage={profile.publicGarage} cars={cars} />
            </PageContainer>
        </main>
    );
}
