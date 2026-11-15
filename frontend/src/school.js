// The active school's settings (name, colours, marks, grades, features). Loaded once from the backend at start.
// Everything school-specific in the browser reads from here, so a new school needs no code changes.
import { api } from './api/client.js';

export const school = { name: '', marks: { a: 20, b: 20, e: 60, total: 100 }, grades: [], behaviour: [], termFields: [], features: { statusLevels: [] }, theme: {} };

export function applySchool(cfg) {
  for (const k of Object.keys(school)) delete school[k];
  Object.assign(school, cfg);
  const root = document.documentElement.style;
  if (cfg.theme?.primary) root.setProperty('--ac', cfg.theme.primary);
  document.title = `${cfg.name} · Results`;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', cfg.theme?.primary || '#2e7d32');
  return school;
}

// Which school this website build was made for (VITE_SCHOOL, set in Vercel). Warns if the backend serves a different one.
export const BUILD_SCHOOL = import.meta.env.VITE_SCHOOL || 'bright-hills';
export const loadSchool = async () => applySchool(await api('/school'));
export const hasStatus = level => (school.features.statusLevels || []).includes(level);
