// The game's words and level layouts, from content/content.json (edited with teacher/Workshop.html).
import raw from '../../content/content.json' with { type: 'json' };
import { contentHash } from './format.js';

export const CONTENT = raw;
export const CONTENT_HASH = contentHash(raw);
