import {ChevronDown} from 'lucide-react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

import RecommendationMarkdown from '@/components/ai/RecommendationMarkdown';

type RecommendationContentProps = {
    content: string;
};

export default function RecommendationContent({content}: RecommendationContentProps) {
    return (
        <div className="min-w-0 [&:has(>details[open])>.recommendation-preview]:hidden">
            <div className="recommendation-preview line-clamp-4 whitespace-pre-line [overflow-wrap:anywhere] text-sm leading-7 text-foreground">
                <Markdown remarkPlugins={[remarkGfm]} allowedElements={[]} unwrapDisallowed skipHtml>
                    {content}
                </Markdown>
            </div>

            <details className="group mt-4">
                <summary className="flex min-h-11 w-fit max-w-full cursor-pointer list-none items-center gap-2 rounded-md py-2 [overflow-wrap:anywhere] text-sm font-semibold text-primary outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                    <span className="group-open:hidden">Read full recommendation</span>
                    <span className="hidden group-open:inline">Collapse recommendation</span>
                    <ChevronDown
                        className="size-4 shrink-0 motion-safe:transition-transform group-open:rotate-180"
                        aria-hidden="true"
                    />
                </summary>

                <div className="mt-4 min-w-0 border-t border-border-subtle pt-4">
                    <RecommendationMarkdown content={content} />
                </div>
            </details>
        </div>
    );
}
