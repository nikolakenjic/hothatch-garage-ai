export default function SkipToContent() {
    return (
        <a
            href="#main-content"
            className="keyboard-focus sr-only z-[60] rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-4"
        >
            Skip to content
        </a>
    );
}
