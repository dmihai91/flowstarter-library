import { z } from 'zod';
import * as path from 'path';
import { TemplateFetcher } from '../utils/template-fetcher.js';
import { getAllFiles } from '../utils/file-reader.js';
import { ScaffoldData } from '../types/templates.js';

export const ScaffoldTemplateSchema = z.object({
  slug: z.string().describe('The template slug to scaffold (e.g., local-business-pro)')
});

export async function scaffoldTemplate(
  args: z.infer<typeof ScaffoldTemplateSchema>,
  fetcher: TemplateFetcher,
  templatesDir: string
): Promise<{ scaffold: ScaffoldData | null; error?: string }> {
  const template = fetcher.getTemplate(args.slug);
  
  if (!template) {
    return {
      scaffold: null,
      error: `Template not found: ${args.slug}`
    };
  }

  try {
    // Get the template directory path
    const templatePath = path.join(templatesDir, args.slug);
    
    // Get all files with their contents
    const files = await getAllFiles(templatePath, template.fileTree);
    
    const scaffold: ScaffoldData = {
      template,
      files: files.map(f => ({
        path: f.path,
        content: f.content,
        type: 'file' as const
      }))
    };

    return { scaffold };
  } catch (error) {
    return {
      scaffold: null,
      error: `Failed to scaffold template: ${error}`
    };
  }
}
