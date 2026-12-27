import r91 from './forgeR91.json';
import r101 from './forgeR101.json';
import r114 from './forgeR114.json';

// Preserve original item IDs and share the full catalog with recommendation logic.
export const extendedWritingIds=new Set(r114.map(i=>i.id));
export const writingBank = [...r91, ...r101, ...r114];
