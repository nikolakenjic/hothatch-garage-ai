import {Badge, type BadgeTone} from '@/components/ui/badge';
import {modificationStatusLabels} from '@/lib/modification-options';
import type {ModificationStatus} from '@/types/modification';

const tones: Record<ModificationStatus, BadgeTone> = {
    planned: 'primary',
    ordered: 'ordered',
    installed: 'installed',
    removed: 'neutral',
};

export default function ModificationStatusBadge({status}: {status: ModificationStatus}) {
    return <Badge tone={tones[status]}>{modificationStatusLabels[status]}</Badge>;
}
