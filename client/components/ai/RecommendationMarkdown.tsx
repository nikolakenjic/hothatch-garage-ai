import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

type RecommendationMarkdownProps = {
    content: string;
};

export default function RecommendationMarkdown({content}: RecommendationMarkdownProps) {
    return (
        <div className="min-w-0 space-y-4 text-sm leading-7 text-foreground [overflow-wrap:anywhere] [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_blockquote]:border-l-2 [&_blockquote]:border-primary/40 [&_blockquote]:pl-4 [&_blockquote]:text-muted-foreground [&_h3]:mt-6 [&_h3]:text-base [&_h3]:font-semibold [&_li]:my-1 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:whitespace-pre-line [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-surface-muted [&_pre]:p-4 [&_ul]:list-disc [&_ul]:pl-6">
            <Markdown
                remarkPlugins={[remarkGfm]}
                skipHtml
                disallowedElements={['img']}
                components={{
                    table: ({children}) => (
                        <div className="min-w-0 space-y-1.5">
                            <p className="caption sm:hidden">Swipe or scroll to see all columns.</p>
                            <div
                                role="region"
                                aria-label="Recommendation table"
                                tabIndex={0}
                                className="max-w-full overflow-x-auto rounded-lg border border-border-subtle outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                                <table className="w-full min-w-[30rem] border-collapse text-left [&_tbody_tr:nth-child(even)]:bg-surface-muted/60 [&_td]:border-t [&_td]:border-border-subtle [&_td]:p-3 [&_td]:align-top [&_th]:bg-surface-muted [&_th]:p-3 [&_th]:font-semibold">
                                    {children}
                                </table>
                            </div>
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
            <p className="caption border-t border-border-subtle pt-3">
                AI prices are estimates. Check the currency and confirm quotes before buying.
            </p>
        </div>
    );
}
