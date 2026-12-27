const productionSiteUrl = 'https://hothatch-garage-ai.vercel.app';

export const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || productionSiteUrl);
