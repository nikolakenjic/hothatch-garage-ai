import {ChevronDown} from 'lucide-react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

type RecommendationContentProps = {
    content: string;
};

export default function RecommendationContent({content}: RecommendationContentProps) {
    return (
        <div className="min-w-0 [&:has(>details[open])>.recommendation-preview]:hidden">
            <div className="recommendation-preview line-clamp-4 whitespace-pre-line text-sm leading-7 text-foreground">
                <Markdown remarkPlugins={[remarkGfm]} allowedElements={[]} unwrapDisallowed skipHtml>
                    {content}
                </Markdown>
            </div>

            <details className="group mt-4">
                <summary className="flex w-fit cursor-pointer list-none items-center gap-2 rounded-md py-1 text-sm font-semibold text-primary outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                    <span className="group-open:hidden">Read full recommendation</span>
                    <span className="hidden group-open:inline">Collapse recommendation</span>
                    <ChevronDown
                        className="size-4 transition-transform group-open:rotate-180"
                        aria-hidden="true"
                    />
                </summary>

                <div className="mt-4 min-w-0 space-y-4 border-t border-border-subtle pt-4 text-sm leading-7 text-foreground [overflow-wrap:anywhere] [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_blockquote]:border-l-2 [&_blockquote]:border-primary/40 [&_blockquote]:pl-4 [&_blockquote]:text-muted-foreground [&_h3]:mt-6 [&_h3]:text-base [&_h3]:font-semibold [&_li]:my-1 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:whitespace-pre-line [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-surface-muted [&_pre]:p-4 [&_ul]:list-disc [&_ul]:pl-6">
                    <Markdown
                        remarkPlugins={[remarkGfm]}
                        skipHtml
                        disallowedElements={['img']}
                        components={{
                            table: ({children}) => (
                                <div
                                    role="region"
                                    aria-label="Recommendation table"
                                    tabIndex={0}
                                    className="max-w-full overflow-x-auto rounded-lg border border-border-subtle outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                >
                                    <table className="w-full min-w-[40rem] border-collapse text-left [&_td]:border-t [&_td]:border-border-subtle [&_td]:p-3 [&_td]:align-top [&_th]:bg-surface-muted [&_th]:p-3 [&_th]:font-semibold">
                                        {children}
                                    </table>
                                </div>
                            ),
                            h1: ({children}) => <h3>{children}</h3>,
                            h2: ({children}) => <h3>{children}</h3>,
                            h3: ({children}) => <h3>{children}</h3>,
                            h4: ({children}) => <h3>{children}</h3>,
                            h5: ({children}) => <h3>{children}</h3>,
                            h6: ({children}) => <h3>{children}</h3>,
                        }}
                    >
                        {content}
                    </Markdown>
                </div>
            </details>
        </div>
    );
}
