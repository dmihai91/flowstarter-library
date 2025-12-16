export interface TemplateConfig {
  projectName?: string;
  projectDescription?: string;
  targetUsers?: string;
  businessGoals?: string;
  [key: string]: unknown;
}

export interface TemplateMetadata {
  name: string;
  slug: string;
  displayName: string;
  description: string;
  category: 'local-business' | 'personal-brand' | 'saas-product';
  useCase: string[];
  targetAudience: string;
  features: string[];
  techStack: {
    framework: string;
    react: string;
    styling: string;
    icons: string;
    typescript: boolean;
    deployment: string;
  };
  stats: {
    fileCount: number;
    totalLOC: number;
    codeLOC: number;
    cssLOC: number;
  };
}

export interface FileNode {
  path: string;
  name: string;
  type: 'file' | 'directory';
  size?: number;
  children?: FileNode[];
  content?: string; // Only populated when requested
}

export interface Template {
  metadata: TemplateMetadata;
  config: TemplateConfig;
  contentStructure: string; // content.md as text
  fileTree: FileNode;
  packageJson: {
    dependencies: Record<string, string>;
    devDependencies: Record<string, string>;
    scripts: Record<string, string>;
  };
}

export interface TemplateListItem {
  slug: string;
  displayName: string;
  description: string;
  category: string;
  useCase: string[];
  fileCount: number;
  totalLOC: number;
  thumbnailUrl?: string;
  previewUrl?: string;
}

export interface ScaffoldData {
  template: Template;
  files: Array<{
    path: string;
    content: string;
    type: 'file';
  }>;
}
