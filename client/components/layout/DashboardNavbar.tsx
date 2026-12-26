'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useTheme} from 'next-themes';
import {
    Bot,
    Car,
    ChevronDown,
    LogOut,
    LayoutDashboard,
    Monitor,
    Moon,
    Sun,
    UserRound,
    Settings,
} from 'lucide-react';

import {Button} from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {useAuth} from '@/context/AuthContext';
import type {AuthUser} from '@/types/auth';
import BrandLink from './BrandLink';

const navigationItems = [
    {
        label: 'Dashboard',
        href: '/dashboard',
        icon: LayoutDashboard,
    },
    {
        label: 'Garage',
        href: '/garage',
        icon: Car,
    },
    {
        label: 'AI Advisor',
        href: '/ai',
        icon: Bot,
    },
];

export default function DashboardNavbar({initialUser}: {initialUser: AuthUser}) {
    const pathname = usePathname();
    const {theme, setTheme} = useTheme();
    const {user: currentUser, isLoading, logout} = useAuth();
    const user = isLoading ? initialUser : currentUser;

    if (!user) {
        return null;
    }

    const accountLabel = user.username?.trim() || user.email.split('@')[0];

    return (
        <header data-dashboard-header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
            <div className="page-container flex h-16 items-center justify-between gap-3 sm:gap-5">
                <BrandLink href="/dashboard" />
                <DashboardLinks pathname={pathname} className="hidden flex-1 md:flex" />

                <div className="flex shrink-0 items-center gap-1 sm:gap-2">
                    <ThemeMenu currentTheme={theme} setTheme={setTheme} />

                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button
                                variant="ghost"
                                className="h-11 min-w-11 gap-2 px-2 sm:px-3"
                                aria-label="Open account menu"
                            >
                                <div className="flex size-7 items-center justify-center rounded-full border border-border bg-muted">
                                    <UserRound className="size-3.5 text-muted-foreground" aria-hidden="true" />
                                </div>

                                <span
                                    className="hidden max-w-40 truncate text-sm font-medium lg:inline"
                                    title={accountLabel}
                                >
                                    {accountLabel}
                                </span>

                                <ChevronDown className="hidden size-3.5 text-muted-foreground sm:block" aria-hidden="true" />
                            </Button>
                        </DropdownMenuTrigger>

                        <DropdownMenuContent align="end" className="w-64 max-w-[calc(100vw-1rem)]">
                            <div className="px-2 py-2">
                                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                    Signed in as
                                </p>

                                <p className="mt-1 text-sm font-medium text-foreground [overflow-wrap:anywhere]">
                                    {user.email}
                                </p>
                            </div>

                            <div className="my-1 h-px bg-border" />

                            <DropdownMenuItem asChild>
                                <Link
                                    href="/settings"
                                    aria-current={pathname === '/settings' ? 'page' : undefined}
                                    className="gap-2"
                                >
                                    <Settings className="size-4" aria-hidden="true" />
                                    Settings
                                </Link>
                            </DropdownMenuItem>

                            <div className="my-1 h-px bg-border" />

                            <DropdownMenuItem
                                onClick={() => void logout()}
                                className="gap-2 text-destructive focus:text-destructive"
                            >
                                <LogOut className="size-4" aria-hidden="true" />
                                Log out
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>
            <div className="page-container pb-2 md:hidden">
                <DashboardLinks pathname={pathname} className="grid grid-cols-3" />
            </div>
        </header>
    );
}

function DashboardLinks({pathname, className}: {pathname: string; className: string}) {
    return (
        <nav aria-label="Dashboard navigation" className={`min-w-0 gap-1 ${className}`}>
            {navigationItems.map(({href, label, icon: Icon}) => {
                const current = pathname === href
                    ? 'page'
                    : pathname.startsWith(`${href}/`)
                      ? 'location'
                      : undefined;

                return (
                    <Link
                        key={href}
                        href={href}
                        aria-current={current}
                        className="keyboard-focus flex min-h-11 min-w-0 flex-col items-center justify-center gap-0.5 rounded-lg border border-transparent px-1 py-1 text-center text-xs leading-tight font-medium whitespace-normal sm:flex-row sm:gap-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground aria-[current]:border-primary/25 aria-[current]:bg-primary/10 aria-[current]:text-primary sm:px-3 sm:text-sm"
                    >
                        <Icon className="size-3.5 shrink-0 sm:size-4" aria-hidden="true" />
                        {label}
                    </Link>
                );
            })}
        </nav>
    );
}

type ThemeMenuProps = {
    currentTheme: string | undefined;
    setTheme: (theme: string) => void;
};

function ThemeMenu({currentTheme, setTheme}: ThemeMenuProps) {
    const themeOptions = [
        {
            label: 'Light',
            value: 'light',
            icon: Sun,
        },
        {
            label: 'Dark',
            value: 'dark',
            icon: Moon,
        },
        {
            label: 'System',
            value: 'system',
            icon: Monitor,
        },
    ];

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    className="relative size-11"
                    aria-label="Change theme"
                >
                    <Sun className="size-4 rotate-0 scale-100 transition-all motion-reduce:transition-none dark:-rotate-90 dark:scale-0" aria-hidden="true" />
                    <Moon className="absolute size-4 rotate-90 scale-0 transition-all motion-reduce:transition-none dark:rotate-0 dark:scale-100" aria-hidden="true" />
                </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-40" aria-label="Theme">
                <DropdownMenuRadioGroup value={currentTheme} onValueChange={setTheme}>
                    {themeOptions.map(({value, label, icon: Icon}) => (
                        <DropdownMenuRadioItem key={value} value={value} className="min-h-11 gap-2">
                            <Icon className="size-4" aria-hidden="true" />
                            {label}
                        </DropdownMenuRadioItem>
                    ))}
                </DropdownMenuRadioGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
