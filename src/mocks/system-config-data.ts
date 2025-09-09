import { 
  RouteRule, 
  SLAConfig, 
  MessageTemplate, 
  SystemTag, 
  Role, 
  AIModelConfig,
  PromptTemplate,
  CostControl,
  ComplianceRule 
} from '../types/system-config';

export const mockRouteRules: RouteRule[] = [
  {
    id: 'rule-1',
    name: 'VIP客户优先处理',
    description: 'VIP客户的工单自动分配给高级客服',
    priority: 1,
    enabled: true,
    conditions: [
      {
        id: 'cond-1',
        type: 'customer_level',
        operator: 'equals',
        field: 'customer.level',
        value: 'vip'
      }
    ],
    actions: [
      {
        id: 'act-1',
        type: 'assign_queue',
        parameters: { queueId: 'vip-queue' }
      },
      {
        id: 'act-2',
        type: 'set_priority',
        parameters: { priority: 'high' }
      }
    ],
    createdAt: '2024-01-01T10:00:00Z',
    updatedAt: '2024-01-10T15:30:00Z',
    createdBy: '管理员',
    testResults: {
      passed: 45,
      failed: 2,
      lastTested: '2024-01-15T14:20:00Z'
    }
  },
  {
    id: 'rule-2',
    name: '技术问题工单路由',
    description: '包含技术关键词的工单分配给技术支持团队',
    priority: 2,
    enabled: true,
    conditions: [
      {
        id: 'cond-2',
        type: 'keyword',
        operator: 'contains',
        field: 'content',
        value: ['API', '接口', '集成', '错误', 'bug', '崩溃']
      }
    ],
    actions: [
      {
        id: 'act-3',
        type: 'assign_queue',
        parameters: { queueId: 'tech-support' }
      },
      {
        id: 'act-4',
        type: 'add_tag',
        parameters: { tags: ['技术支持'] }
      }
    ],
    createdAt: '2024-01-05T09:15:00Z',
    updatedAt: '2024-01-12T11:45:00Z',
    createdBy: '技术主管'
  }
];

export const mockSLAConfigs: SLAConfig[] = [
  {
    id: 'sla-1',
    name: 'VIP客户SLA',
    description: 'VIP客户的服务级别协议',
    conditions: [
      {
        id: 'cond-sla-1',
        type: 'customer_level',
        operator: 'equals',
        field: 'customer.level',
        value: 'vip'
      }
    ],
    targets: {
      firstResponseTime: 15, // 15分钟
      resolutionTime: 4, // 4小时
      escalationTime: 2 // 2小时
    },
    businessHours: {
      enabled: true,
      timezone: 'Asia/Shanghai',
      schedule: {
        monday: { start: '09:00', end: '18:00' },
        tuesday: { start: '09:00', end: '18:00' },
        wednesday: { start: '09:00', end: '18:00' },
        thursday: { start: '09:00', end: '18:00' },
        friday: { start: '09:00', end: '18:00' },
        saturday: null,
        sunday: null
      }
    },
    escalation: {
      enabled: true,
      levels: [
        {
          level: 1,
          triggerAfter: 60,
          actions: [
            {
              id: 'esc-1',
              type: 'assign_agent',
              parameters: { agentId: 'senior-agent-1' }
            }
          ]
        },
        {
          level: 2,
          triggerAfter: 120,
          actions: [
            {
              id: 'esc-2',
              type: 'assign_agent',
              parameters: { agentId: 'manager-1' }
            }
          ]
        }
      ]
    }
  }
];

export const mockMessageTemplates: MessageTemplate[] = [
  {
    id: 'tpl-1',
    name: '欢迎消息',
    category: '问候',
    subject: '感谢您联系我们',
    content: `亲爱的 {{customer_name}}，

感谢您联系我们！我是您的专属客服 {{agent_name}}。

我已经收到您关于"{{ticket_subject}}"的咨询，将在 {{response_time}} 分钟内为您提供详细回复。

如果您有任何紧急问题，请致电我们的热线：{{support_phone}}

祝您愉快！
{{agent_name}}`,
    variables: [
      {
        key: 'customer_name',
        label: '客户姓名',
        type: 'text',
        required: true,
        defaultValue: '尊敬的客户'
      },
      {
        key: 'agent_name',
        label: '客服姓名',
        type: 'text',
        required: true
      },
      {
        key: 'ticket_subject',
        label: '工单主题',
        type: 'text',
        required: true
      },
      {
        key: 'response_time',
        label: '回复时间',
        type: 'number',
        required: false,
        defaultValue: '30'
      },
      {
        key: 'support_phone',
        label: '客服电话',
        type: 'text',
        required: false,
        defaultValue: '400-1234-567'
      }
    ],
    channels: ['email', 'chat'],
    tags: ['欢迎', '首次回复', '标准'],
    usage: {
      totalUsed: 1245,
      lastUsed: '2024-01-15T10:30:00Z',
      avgRating: 4.6
    },
    status: 'active',
    createdAt: '2024-01-01T08:00:00Z',
    updatedAt: '2024-01-10T14:22:00Z',
    createdBy: '模板管理员',
    versions: [
      {
        version: 'v1.2',
        content: '当前版本内容',
        changelog: '优化了语言表达，增加了个性化变量',
        createdAt: '2024-01-10T14:22:00Z',
        createdBy: '模板管理员'
      },
      {
        version: 'v1.1',
        content: '历史版本内容',
        changelog: '修复了变量引用错误',
        createdAt: '2024-01-05T09:15:00Z',
        createdBy: '模板管理员'
      }
    ]
  }
];

export const mockSystemTags: SystemTag[] = [
  {
    id: 'tag-1',
    name: '技术支持',
    color: '#1890ff',
    category: '部门',
    description: '需要技术团队处理的工单',
    autoAssign: {
      enabled: true,
      conditions: [
        {
          id: 'auto-1',
          type: 'keyword',
          operator: 'contains',
          field: 'content',
          value: ['API', '接口', '集成', 'bug']
        }
      ]
    },
    statistics: {
      totalUsed: 342,
      activeTickets: 28,
      avgResolutionTime: 4.2
    }
  },
  {
    id: 'tag-2',
    name: '紧急',
    color: '#ff4d4f',
    category: '优先级',
    description: '需要立即处理的紧急工单',
    statistics: {
      totalUsed: 89,
      activeTickets: 5,
      avgResolutionTime: 1.8
    }
  }
];

export const mockRoles: Role[] = [
  {
    id: 'role-1',
    name: '客服专员',
    description: '处理一般客户咨询和问题',
    permissions: [
      {
        id: 'perm-1',
        name: '查看工单',
        resource: 'ticket',
        action: 'read',
        description: '可以查看分配给自己的工单',
        category: '工单管理'
      },
      {
        id: 'perm-2',
        name: '回复工单',
        resource: 'ticket',
        action: 'reply',
        description: '可以回复客户消息',
        category: '工单管理'
      }
    ],
    users: ['user-1', 'user-2', 'user-3'],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T10:30:00Z'
  }
];

export const mockAIModels: AIModelConfig[] = [
  {
    id: 'model-1',
    name: 'GPT-4 Turbo',
    provider: 'openai',
    model: 'gpt-4-turbo-preview',
    version: '0125',
    capabilities: ['chat', 'analysis', 'classification', 'generation'],
    pricing: {
      inputTokenCost: 0.01,
      outputTokenCost: 0.03,
      currency: 'USD'
    },
    limits: {
      maxTokens: 128000,
      rateLimit: 3500,
      dailyQuota: 100000
    },
    status: 'active',
    configuration: {
      temperature: 0.7,
      maxTokens: 4000,
      topP: 0.95,
      frequencyPenalty: 0,
      presencePenalty: 0
    }
  },
  {
    id: 'model-2',
    name: 'Claude 3 Sonnet',
    provider: 'anthropic',
    model: 'claude-3-sonnet-20240229',
    version: '2024-02-29',
    capabilities: ['chat', 'analysis', 'generation'],
    pricing: {
      inputTokenCost: 0.003,
      outputTokenCost: 0.015,
      currency: 'USD'
    },
    limits: {
      maxTokens: 200000,
      rateLimit: 4000,
      dailyQuota: 150000
    },
    status: 'active',
    configuration: {
      temperature: 0.5,
      maxTokens: 4000,
      topP: 1,
      frequencyPenalty: 0,
      presencePenalty: 0
    }
  }
];

export const mockPromptTemplates: PromptTemplate[] = [
  {
    id: 'prompt-1',
    name: '情感分析Prompt',
    purpose: 'sentiment',
    content: `请分析以下客户消息的情感倾向：

客户消息：{message}

请从以下方面进行分析：
1. 整体情感倾向（positive/neutral/negative）
2. 情感强度（1-5分）
3. 关键情感词汇
4. 客户满意度评估
5. 是否需要优先处理

请以JSON格式返回结果。`,
    variables: ['message'],
    modelId: 'model-1',
    version: 'v1.3',
    testCases: [
      {
        input: { message: '你们的服务太差了！我要投诉！' },
        expectedOutput: '{"sentiment": "negative", "intensity": 5, "priority": true}',
        actualOutput: '{"sentiment": "negative", "intensity": 5, "keywords": ["太差", "投诉"], "satisfaction": 1, "priority": true}',
        passed: true
      }
    ],
    performance: {
      accuracy: 0.92,
      avgResponseTime: 1.2,
      totalUsage: 5678,
      successRate: 0.96
    },
    createdAt: '2024-01-01T10:00:00Z',
    updatedAt: '2024-01-12T16:45:00Z'
  }
];

export const mockCostControls: CostControl[] = [
  {
    id: 'cost-1',
    name: '月度预算控制',
    period: 'monthly',
    budgetLimit: 5000,
    currentSpent: 2850.75,
    alerts: [
      {
        threshold: 80,
        recipients: ['admin@company.com', 'finance@company.com'],
        enabled: true
      },
      {
        threshold: 90,
        recipients: ['cto@company.com'],
        enabled: true
      }
    ],
    restrictions: {
      maxRequestsPerUser: 1000,
      maxTokensPerRequest: 4000,
      allowedModels: ['model-1', 'model-2']
    }
  }
];

export const mockComplianceRules: ComplianceRule[] = [
  {
    id: 'compliance-1',
    name: '敏感信息过滤',
    type: 'content_filter',
    description: '检测和阻止包含敏感个人信息的内容',
    rules: [
      {
        pattern: '\\d{15,19}', // 银行卡号
        severity: 'high',
        action: 'block'
      },
      {
        pattern: '\\d{17}[\\dX]', // 身份证号
        severity: 'critical',
        action: 'block'
      },
      {
        keywords: ['密码', 'password', '银行卡'],
        severity: 'medium',
        action: 'warn'
      }
    ],
    enabled: true,
    violations: {
      total: 23,
      lastOccurred: '2024-01-14T09:22:00Z',
      trend: 'decreasing'
    }
  }
];