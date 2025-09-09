export interface KnowledgeItem {
  id: string;
  title: string;
  content: string;
  categoryId: string;
  category: KnowledgeCategory;
  status: 'draft' | 'published' | 'archived';
  tags: string[];
  author: {
    id: string;
    name: string;
    avatar?: string;
  };
  channels: ('web' | 'chat' | 'email' | 'phone')[];
  effectiveAt: string;
  expiredAt?: string;
  viewCount: number;
  helpfulCount: number;
  unhelpfulCount: number;
  clickRate: number;
  helpfulRate: number;
  createdAt: string;
  updatedAt: string;
  attachments: KnowledgeAttachment[];
  variables: KnowledgeVariable[];
}

export interface KnowledgeCategory {
  id: string;
  name: string;
  parentId?: string;
  children?: KnowledgeCategory[];
  icon?: string;
  color?: string;
  sort: number;
}

export interface KnowledgeAttachment {
  id: string;
  name: string;
  url: string;
  type: string;
  size: number;
}

export interface KnowledgeVariable {
  key: string;
  label: string;
  type: 'text' | 'number' | 'date' | 'select';
  options?: string[];
  defaultValue?: string;
}

export interface KnowledgeStats {
  totalCount: number;
  publishedCount: number;
  draftCount: number;
  viewCount: number;
  helpfulRate: number;
  categoryStats: {
    categoryId: string;
    categoryName: string;
    count: number;
  }[];
}

export interface KnowledgeSearchFilters {
  keyword?: string;
  categoryId?: string;
  status?: string[];
  tags?: string[];
  channels?: string[];
  dateRange?: [string, string];
  author?: string;
}

export interface KnowledgeOptimization {
  id: string;
  knowledgeId: string;
  type: 'readability' | 'similar' | 'missing';
  title: string;
  description: string;
  suggestions: string[];
  confidence: number;
  status: 'pending' | 'applied' | 'ignored';
}