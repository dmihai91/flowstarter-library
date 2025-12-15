import { z } from 'zod';
import { TemplateFetcher } from '../utils/template-fetcher.js';
import { TemplateListItem } from '../types/templates.js';

export const ListTemplatesSchema = z.object({});

export async function listTemplates(
  fetcher: TemplateFetcher
): Promise<{ templates: TemplateListItem[] }> {
  const templates = fetcher.getAllTemplates();
  
  const templateList: TemplateListItem[] = templates.map(template => ({
    slug: template.metadata.slug,
    displayName: template.metadata.displayName,
    description: template.metadata.description,
    category: template.metadata.category,
    useCase: template.metadata.useCase,
    fileCount: template.metadata.stats.fileCount,
    totalLOC: template.metadata.stats.totalLOC
  }));

  return { templates: templateList };
}
