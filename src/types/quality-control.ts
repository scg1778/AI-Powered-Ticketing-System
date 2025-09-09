export interface QualityControl {
  id: string;
  ticketId: string;
  ticket: {
    id: string;
    subject: string;
    customer: string;
    agent: string;
    channel: string;
    createdAt: string;
    resolvedAt?: string;
    priority: 'low' | 'normal' | 'high' | 'urgent';
    status: 'new' | 'open' | 'pending' | 'resolved' | 'closed';
  };
  samplingReason: 'random' | 'rule_based' | 'manual' | 'complaint';
  reviewStatus: 'pending' | 'in_review' | 'completed' | 'disputed';
  reviewerId?: string;
  reviewer?: {
    id: string;
    name: string;
    role: string;
  };
  scores: QualityScore[];
  overallScore: number;
  overallGrade: 'excellent' | 'good' | 'satisfactory' | 'needs_improvement' | 'unsatisfactory';
  feedback: QualityFeedback;
  aiInsights: QualityAIInsight[];
  improvements: ImprovementSuggestion[];
  createdAt: string;
  reviewedAt?: string;
  disputedAt?: string;
  disputeReason?: string;
}

export interface QualityScore {
  criteriaId: string;
  criteriaName: string;
  category: 'communication' | 'technical' | 'process' | 'customer_satisfaction';
  maxScore: number;
  actualScore: number;
  weight: number;
  comments?: string;
  evidence?: {
    type: 'message' | 'action' | 'timing';
    content: string;
    timestamp: string;
  }[];
}

export interface QualityFeedback {
  positives: string[];
  improvements: string[];
  overallComment: string;
  actionItems: ActionItem[];
  coaching: {
    required: boolean;
    priority: 'low' | 'medium' | 'high';
    topics: string[];
    dueDate?: string;
  };
}

export interface ActionItem {
  id: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  category: 'skill' | 'process' | 'knowledge' | 'system';
  assignedTo: string;
  dueDate: string;
  status: 'pending' | 'in_progress' | 'completed';
  completedAt?: string;
}

export interface QualityAIInsight {
  id: string;
  type: 'sentiment' | 'risk' | 'compliance' | 'efficiency' | 'knowledge_gap';
  title: string;
  description: string;
  severity: 'info' | 'warning' | 'critical';
  confidence: number;
  evidence: {
    messageId: string;
    content: string;
    timestamp: string;
    highlights: string[];
  }[];
  recommendations: string[];
}

export interface ImprovementSuggestion {
  id: string;
  type: 'training' | 'knowledge_base' | 'process' | 'template' | 'escalation';
  title: string;
  description: string;
  impact: 'low' | 'medium' | 'high';
  effort: 'low' | 'medium' | 'high';
  relatedKnowledge?: string[];
  relatedTemplates?: string[];
  implementation: {
    steps: string[];
    estimatedTime: string;
    responsible: string[];
  };
}

export interface SamplingConfig {
  id: string;
  name: string;
  enabled: boolean;
  rules: SamplingRule[];
  schedule: {
    frequency: 'daily' | 'weekly' | 'monthly';
    sampleSize: number;
    maxPerAgent: number;
  };
  criteria: {
    includeResolved: boolean;
    minTicketAge: number; // 小时
    maxTicketAge: number; // 天
    priorities: ('low' | 'normal' | 'high' | 'urgent')[];
    channels: string[];
    agentGroups: string[];
  };
}

export interface SamplingRule {
  id: string;
  name: string;
  weight: number;
  conditions: {
    field: string;
    operator: string;
    value: any;
  }[];
  sampleRate: number; // 0-1之间的概率
}

export interface QualityCriteria {
  id: string;
  name: string;
  description: string;
  category: 'communication' | 'technical' | 'process' | 'customer_satisfaction';
  weight: number;
  maxScore: number;
  scoringGuide: {
    excellent: { min: number; description: string };
    good: { min: number; description: string };
    satisfactory: { min: number; description: string };
    needsImprovement: { min: number; description: string };
    unsatisfactory: { min: number; description: string };
  };
  examples: {
    score: number;
    example: string;
    reasoning: string;
  }[];
  isRequired: boolean;
  autoScore?: {
    enabled: boolean;
    aiModel: string;
    prompt: string;
  };
}

export interface QualityReport {
  id: string;
  period: {
    start: string;
    end: string;
    type: 'daily' | 'weekly' | 'monthly' | 'quarterly';
  };
  statistics: {
    totalReviews: number;
    averageScore: number;
    gradeDistribution: {
      excellent: number;
      good: number;
      satisfactory: number;
      needsImprovement: number;
      unsatisfactory: number;
    };
    categoryScores: {
      category: string;
      averageScore: number;
      trend: 'up' | 'down' | 'stable';
    }[];
  };
  trends: {
    scoreHistory: { date: string; score: number }[];
    commonIssues: {
      issue: string;
      frequency: number;
      impact: string;
      trend: 'increasing' | 'decreasing' | 'stable';
    }[];
  };
  agentPerformance: {
    agentId: string;
    agentName: string;
    reviewCount: number;
    averageScore: number;
    grade: string;
    strengths: string[];
    improvements: string[];
    coachingRequired: boolean;
  }[];
  recommendations: {
    priority: 'high' | 'medium' | 'low';
    category: string;
    title: string;
    description: string;
    impact: string;
    implementation: string[];
  }[];
  createdAt: string;
  createdBy: string;
}

export interface QualityFilters {
  dateRange: [string, string];
  reviewStatus?: ('pending' | 'in_review' | 'completed' | 'disputed')[];
  grades?: ('excellent' | 'good' | 'satisfactory' | 'needs_improvement' | 'unsatisfactory')[];
  reviewers?: string[];
  agents?: string[];
  channels?: string[];
  priorities?: ('low' | 'normal' | 'high' | 'urgent')[];
  scoreRange?: [number, number];
  samplingReasons?: ('random' | 'rule_based' | 'manual' | 'complaint')[];
}