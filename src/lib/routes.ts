import type { SectionId } from '../types';
export type ViewTab = 'overview' | 'result' | 'process' | 'ai-workflow' | 'detail-page';
export type View = { section: SectionId; projectId?: string; tab: ViewTab };
const ids: SectionId[] = ['profile', 'e-commerce', 'advertising', 'films', 'save-slot', 'last-rescue', 'process', 'resume', 'contact'];
export function parseRoute(hash: string, projects: {id: string; section: SectionId}[]): View | null {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  if (!parts.length) return null;
  if (parts[0] === 'project' && parts.length >= 2 && parts.length <= 3) {
    const project = projects.find(p => p.id === parts[1]);
    if (!project || (parts[2] && !['result', 'process', 'ai-workflow', 'detail-page'].includes(parts[2]))) return null;
    return { section: project.section, projectId: project.id, tab: (parts[2] || 'overview') as ViewTab };
  }
  return parts.length === 1 && ids.includes(parts[0] as SectionId) ? { section: parts[0] as SectionId, tab: 'result' } : null;
}
export function routeFor(section: SectionId, projectId?: string, tab: ViewTab = 'overview') {
  return projectId ? '#/project/' + projectId + (tab === 'overview' ? '' : '/' + tab) : '#/' + section;
}
export function assetUrl(src: string, base: string = import.meta.env.BASE_URL): string {
  if (/^https?:\/\//i.test(src)) return src;
  return base.replace(/\/?$/, '/') + src.replace(/^\/+/, '');
}
export function safeLink(href: string): string | undefined {
  return /^(https?:\/\/|mailto:|tel:)/i.test(href) ? href : undefined;
}
