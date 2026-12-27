import {CarFront, History, Sparkles} from 'lucide-react';

import {PageContainer} from '@/components/layout';
import GlassPanel from '@/components/shared/GlassPanel';
import {getServerCookieHeader} from '@/lib/auth/server-auth';
import AiService from '@/services/ai.service';

import AIFeatureCard from './_components/AIFeatureCard';
import RecentRecommendation from './_components/RecentRecommendation';

export const metadata = {
    title: 'AI Advisor',
    description: 'Find your next hot hatch or plan upgrades for a car you own.',
};

const tools = [
    {
        title: 'Recommend a car',
        description: 'Get a hot hatch recommendation based on your budget and driving needs.',
        href: '/ai/recommend-car',
        icon: Sparkles,
        actionLabel: 'Find a car',
    },
    {
        title: 'Tools for your car',
        description: 'Open a saved vehicle to plan upgrades, review a build or analyze costs.',
        href: '/garage',
        icon: CarFront,
        actionLabel: 'Open garage',
    },
    {
        title: 'AI history',
        description: 'Revisit car recommendations and advice saved for your garage vehicles.',
        href: '/ai/history',
        icon: History,
        actionLabel: 'View history',
    },
];

export default async function AIPage() {
    const cookieHeader = await getServerCookieHeader();
    const {recommendations} = await AiService.getRecommendations(
        {page: 1, limit: 1},
        {headers: {Cookie: cookieHeader}},
    );

    return (
        <main className="page-shell">
            <PageContainer className="page-content content-stack">
                <GlassPanel variant="solid" padding="lg" className="bg-linear-to-br from-primary/12 via-surface to-surface">
                    <header className="flex items-start gap-4">
                        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                            <Sparkles className="size-6" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                            <h1 className="page-title">AI Advisor</h1>
                            <p className="body-text mt-2">Find your next hot hatch or plan the next step for a car you own.</p>
                        </div>
                    </header>
                </GlassPanel>
                <section aria-labelledby="ai-tools-title" className="section-stack">
                    <h2 id="ai-tools-title" className="section-title">Tools</h2>
                    <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                        {tools.map((tool) => <AIFeatureCard key={tool.href} {...tool} />)}
                    </div>
                </section>
                <RecentRecommendation recommendation={recommendations[0]} />
            </PageContainer>
        </main>
    );
}
