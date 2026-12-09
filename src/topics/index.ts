// Registry adegan animasi per topik. Tiap file topik: export const SCENES: Record<string, (p: P) => ReactElement>.
import type { ReactElement } from 'react';
import type { P } from '../AnimKit';
import { SCENES as tk01 } from './tk01';
import { SCENES as tk02 } from './tk02';
import { SCENES as tk03 } from './tk03';
import { SCENES as tk04 } from './tk04';
import { SCENES as tk05 } from './tk05';
export const TOPICS: Record<string, (p: P) => ReactElement> = { ...tk01, ...tk02, ...tk03, ...tk04, ...tk05 };
