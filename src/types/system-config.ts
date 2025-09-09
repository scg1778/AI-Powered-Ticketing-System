export interface RouteRule {
  id: string;
  name: string;
  description: string;
  priority: number;
  enabled: boolean;
  conditions: RouteCondition[];
  actions: RouteAction[];
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  testResults?: {
    passed: number;
    failed: number;
    lastTested: string;
  };
}

export interface RouteCondition {
  id: string;
  type: 'channel' | 'keyword' | 'customer_level' | 'time' | 'custom';
  operator: 'equals' | 'contains' | 'not_contains' | 'in' | 'not_in' | 'greater_than' | 'less_than';
  field: string;
  value: string | string[] | number;
  logicOperator?: 'and' | 'or';
}

export interface RouteAction {
  id: string;
  type: 'assign_queue' | 'assign_agent' | 'set_priority' | 'add_tag' | 'auto_reply';
  parameters: Record<string, any>;
}

export interface SLAConfig {
  id: string;
  name: string;
  description: string;
  conditions: RouteCondition[];
  targets: {
    firstResponseTime: number; // 分钟
    resolutionTime: number; // 小时
    escalationTime?: number; // 小时
  };
  businessHours: {
    enabled: boolean;
    timezone: string;
    schedule: {
      [key: string]: { start: string; end: string } | null; // 'monday' -> { start: '09:00', end: '18:00' }
    };
  };
  escalation: {
    enabled: boolean;
    levels: EscalationLevel[];
  };
}

export interface EscalationLevel {
  level: number;
  triggerAfter: number; // 分钟
  actions: RouteAction[];
}

export interface MessageTemplate {
  id: string;
  name: string;
  category: string;
  subject?: string;
  content: string;
  variables: TemplateVariable[];
  channels: ('email' | 'chat' | 'phone' | 'sms')[];
  tags: string[];
  usage: {
    totalUsed: number;
    lastUsed: string;
    avgRating: number;
  };
  status: 'active' | 'draft' | 'archived';
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  versions: TemplateVersion[];
}

export interface TemplateVariable {
  key: string;
  label: string;
  type: 'text' | 'number' | 'date' | 'select' | 'boolean';
  required: boolean;
  defaultValue?: string;
  options?: string[];
  validation?: {
    pattern?: string;
    minLength?: number;
    maxLength?: number;
  };
}

export interface TemplateVersion {
  version: string;
  content: string;
  changelog: string;
  createdAt: string;
  createdBy: string;
}

export interface SystemTag {
  id: string;
  name: string;
  color: string;
  category: string;
  description?: string;
  autoAssign?: {
    enabled: boolean;
    conditions: RouteCondition[];
  };
  statistics: {
    totalUsed: number;
    activeTickets: number;
    avgResolutionTime: number;
  };
}

export interface Permission {
  id: string;
  name: string;
  resource: string;
  action: string;
  description: string;
  category: string;
}

export interface Role {
  id: string;
  name: string;
  description: string;
  permissions: Permission[];
  users: string[];
  createdAt: string;
  updatedAt: string;
}

export interface AIModelConfig {
  id: string;
  name: string;
  provider: 'openai' | 'azure' | 'anthropic' | 'custom';
  model: string;
  version: string;
  capabilities: ('chat' | 'analysis' | 'classification' | 'generation')[];
  pricing: {
    inputTokenCost: number;  // 每1K tokens价格
    outputTokenCost: number;
    currency: 'USD' | 'CNY';
  };
  limits: {
    maxTokens: number;
    rateLimit: number;
    dailyQuota?: number;
  };
  status: 'active' | 'maintenance' | 'disabled';
  configuration: {
    temperature: number;
    maxTokens: number;
    topP: number;
    frequencyPenalty: number;
    presencePenalty: number;
  };
}

export interface PromptTemplate {
  id: string;
  name: string;
  purpose: 'classification' | 'sentiment' | 'reply_suggestion' | 'summarization' | 'extraction';
  content: string;
  variables: string[];
  modelId: string;
  version: string;
  testCases: {
    input: Record<string, string>;
    expectedOutput: string;
    actualOutput?: string;
    passed?: boolean;
  }[];
  performance: {
    accuracy: number;
    avgResponseTime: number;
    totalUsage: number;
    successRate: number;
  };
  createdAt: string;
  updatedAt: string;
}

export interface CostControl {
  id: string;
  name: string;
  period: 'daily' | 'weekly' | 'monthly';
  budgetLimit: number;
  currentSpent: number;
  alerts: {
    threshold: number;
    recipients: string[];
    enabled: boolean;
  }[];
  restrictions: {
    maxRequestsPerUser: number;
    maxTokensPerRequest: number;
    allowedModels: string[];
  };
}

export interface ComplianceRule {
  id: string;
  name: string;
  type: 'content_filter' | 'data_privacy' | 'response_validation';
  description: string;
  rules: {
    pattern?: string;
    keywords?: string[];
    severity: 'low' | 'medium' | 'high' | 'critical';
    action: 'warn' | 'block' | 'review';
  }[];
  enabled: boolean;
  violations: {
    total: number;
    lastOccurred: string;
    trend: 'increasing' | 'decreasing' | 'stable';
  };
}