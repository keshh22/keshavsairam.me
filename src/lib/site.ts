import fs from 'node:fs';
import path from 'node:path';
import { site } from '../data/site';

/** True once a resume PDF has been added to public/. Buttons only render when it exists. */
export const hasResume = fs.existsSync(path.join(process.cwd(), 'public', site.resume));
