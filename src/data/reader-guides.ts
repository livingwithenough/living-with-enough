import data from './reader-guides.json';
import type { Locale } from '@/i18n/routing';
export type GuideKey = keyof typeof data.routes;
export type GuideSection = { id:string; title:string; paragraphs:string[]; bullets:string[]; links:{label:string;href:string}[] };
export type GuideContent = { title:string; description:string; lead:string; sections:GuideSection[] };
export const guideKeys = Object.keys(data.routes) as GuideKey[];
export const guideRoutes:Record<GuideKey,Record<Locale,string>> = data.routes;
export const readerGuides = data.content as Record<GuideKey,Record<Locale,GuideContent>>;
export const editorialCheckedAt = data.checkedAt;
export const guideProducts = data.products as Partial<Record<GuideKey,string[]>>;
export function guideAtPath(path:string) { const p=path.endsWith('/')?path:path+'/'; return guideKeys.find(key=>Object.values(guideRoutes[key]).includes(p)); }
export function guidePath(key:GuideKey,locale:Locale) { return guideRoutes[key][locale]; }
