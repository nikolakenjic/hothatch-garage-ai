import Image from 'next/image';
import Link from 'next/link';

import brandIcon from '@/app/icon.png';
import {APP_NAME} from '@/lib/constants';

export default function BrandLink({href = '/'}: {href?: '/' | '/dashboard'}) {
    return (
        <Link
            href={href}
            className="keyboard-focus inline-flex min-h-11 shrink-0 items-center gap-2.5 rounded-xl"
        >
            <Image
                src={brandIcon}
                alt=""
                width={40}
                height={40}
                unoptimized
                loading="eager"
            />
            <span className="sr-only font-heading text-sm font-bold tracking-tight sm:not-sr-only">
                {APP_NAME}
            </span>
        </Link>
    );
}
