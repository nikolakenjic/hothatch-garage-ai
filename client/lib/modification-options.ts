import type {ModificationCategory, ModificationStatus} from '@/types/modification';

export const modificationCategories = [
    'performance',
    'suspension',
    'brakes',
    'wheels',
    'exterior',
    'interior',
    'maintenance',
    'other',
] as const satisfies readonly ModificationCategory[];

export const modificationStatuses = [
    'planned',
    'ordered',
    'installed',
    'removed',
] as const satisfies readonly ModificationStatus[];

export const modificationCategoryLabels: Record<ModificationCategory, string> = {
    performance: 'Performance',
    suspension: 'Suspension',
    brakes: 'Brakes',
    wheels: 'Wheels',
    exterior: 'Exterior',
    interior: 'Interior',
    maintenance: 'Maintenance',
    other: 'Other',
};

export const modificationStatusLabels: Record<ModificationStatus, string> = {
    planned: 'Planned',
    ordered: 'Ordered',
    installed: 'Installed',
    removed: 'Removed',
};
