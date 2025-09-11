import { Customer, CustomerContact, CustomerSegment, CustomerHistory, CustomerPreference } from '../types/customer';

export const mockCustomerSegments: CustomerSegment[] = [
  {
    id: 'segment-1',
    name: '企业VIP客户',
    description: '年付费金额超过10万的企业客户',
    color: '#722ed1',
    criteria: [
      {
        field: 'annual_value',
        operator: 'greater_than',
        value: 100000
      },
      {
        field: 'account_type',
        operator: 'equals',
        value: 'enterprise'
      }
    ],
    customerCount: 156,
    benefits: [
      '专属客服经理',
      '优先技术支持',
      '定制化解决方案',
      '季度商务回访'
    ]
  },
  {
    id: 'segment-2',
    name: '中小企业客户',
    description: '年付费1万-10万的中小企业',
    color: '#1890ff',
    criteria: [
      {
        field: 'annual_value',
        operator: 'between',
        value: [10000, 100000]
      },
      {
        field: 'account_type',
        operator: 'equals',
        value: 'business'
      }
    ],
    customerCount: 2341,
    benefits: [
      '专业技术支持',
      '工作时间快速响应',
      '产品培训资源'
    ]
  },
  {
    id: 'segment-3',
    name: '个人用户',
    description: '个人订阅用户',
    color: '#52c41a',
    criteria: [
      {
        field: 'account_type',
        operator: 'equals',
        value: 'personal'
      }
    ],
    customerCount: 15678,
    benefits: [
      '基础技术支持',
      '社区资源访问',
      '自助服务工具'
    ]
  }
];

export const mockCustomerContacts: CustomerContact[] = [
  {
    id: 'contact-1',
    customerId: 'cust-1',
    name: '李总',
    role: 'CEO',
    email: 'ceo@tech.com',
    phone: '13800138001',
    isPrimary: true,
    department: '管理层',
    tags: ['决策者', '技术背景'],
    lastContactAt: '2024-01-14T16:30:00Z'
  },
  {
    id: 'contact-2',
    customerId: 'cust-1',
    name: '张经理',
    role: 'IT Manager',
    email: 'it@tech.com',
    phone: '13800138002',
    isPrimary: false,
    department: 'IT部门',
    tags: ['技术对接', '日常联系'],
    lastContactAt: '2024-01-15T10:15:00Z'
  },
  {
    id: 'contact-3',
    customerId: 'cust-2',
    name: '王用户',
    role: 'User',
    email: 'user@personal.com',
    phone: '13800138003',
    isPrimary: true,
    department: '',
    tags: ['个人用户'],
    lastContactAt: '2024-01-14T14:20:00Z'
  }
];

export const mockCustomerHistory: CustomerHistory[] = [
  {
    id: 'history-1',
    customerId: 'cust-1',
    type: 'subscription',
    title: '升级到企业版',
    description: '从专业版升级到企业版，增加了高级功能和优先支持',
    amount: 299.99,
    currency: 'USD',
    status: 'completed',
    operatorId: 'sales-1',
    operatorName: '销售经理',
    metadata: {
      plan_from: 'professional',
      plan_to: 'enterprise',
      features_added: ['priority_support', 'advanced_analytics', 'custom_integrations']
    },
    occurredAt: '2024-01-10T09:30:00Z'
  },
  {
    id: 'history-2',
    customerId: 'cust-1',
    type: 'support',
    title: '技术支持会话',
    description: '解决了API集成问题，客户满意度评分5星',
    status: 'completed',
    operatorId: 'agent-1',
    operatorName: '张小明',
    metadata: {
      ticket_id: 'TK-2024-001',
      resolution_time: '2.5h',
      satisfaction_score: 5,
      category: 'technical'
    },
    occurredAt: '2024-01-15T11:30:00Z'
  },
  {
    id: 'history-3',
    customerId: 'cust-2',
    type: 'payment',
    title: '月费支付',
    description: '个人版月费自动扣费成功',
    amount: 29.99,
    currency: 'USD',
    status: 'completed',
    metadata: {
      payment_method: 'credit_card',
      transaction_id: 'txn_123456789',
      billing_cycle: 'monthly'
    },
    occurredAt: '2024-01-01T00:05:00Z'
  }
];

export const mockCustomerPreferences: CustomerPreference[] = [
  {
    id: 'pref-1',
    customerId: 'cust-1',
    category: 'communication',
    preferences: {
      preferred_language: 'zh-CN',
      preferred_channel: 'email',
      timezone: 'Asia/Shanghai',
      business_hours: {
        start: '09:00',
        end: '18:00',
        days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday']
      },
      notification_settings: {
        email_notifications: true,
        sms_notifications: false,
        system_updates: true,
        marketing_emails: false
      }
    },
    updatedAt: '2024-01-10T15:20:00Z'
  },
  {
    id: 'pref-2',
    customerId: 'cust-1',
    category: 'support',
    preferences: {
      escalation_threshold: 2, // 2小时后升级
      preferred_agents: ['agent-1', 'agent-3'],
      avoid_agents: [],
      auto_close_threshold: 7, // 7天无响应自动关闭
      satisfaction_survey: true,
      priority_channels: ['email', 'phone']
    },
    updatedAt: '2024-01-12T10:45:00Z'
  },
  {
    id: 'pref-3',
    customerId: 'cust-2',
    category: 'communication',
    preferences: {
      preferred_language: 'zh-CN',
      preferred_channel: 'chat',
      timezone: 'Asia/Shanghai',
      notification_settings: {
        email_notifications: true,
        sms_notifications: true,
        system_updates: false,
        marketing_emails: true
      }
    },
    updatedAt: '2024-01-05T14:30:00Z'
  }
];

export const mockExtendedCustomers: Customer[] = [
  {
    id: 'cust-3',
    name: '创新科技股份有限公司',
    email: 'contact@innovation-tech.com',
    phone: '021-12345678',
    level: 'vip',
    tags: ['大企业', '软件开发', '长期合作'],
    lastContact: '2024-01-14T09:15:00Z',
    segmentId: 'segment-1',
    segment: mockCustomerSegments[0],
    industry: 'software',
    companySize: 'large',
    location: {
      country: 'CN',
      city: '上海',
      address: '浦东新区张江高科技园区'
    },
    accountManager: {
      id: 'am-1',
      name: '客户经理王总',
      email: 'wang@company.com',
      phone: '13900139001'
    },
    metrics: {
      totalTickets: 45,
      avgResponseTime: 1.2,
      satisfactionScore: 4.8,
      renewalRate: 1.0,
      annualValue: 156000
    },
    subscription: {
      plan: 'enterprise',
      status: 'active',
      startDate: '2023-06-01T00:00:00Z',
      endDate: '2024-06-01T00:00:00Z',
      autoRenewal: true,
      paymentMethod: 'bank_transfer'
    }
  },
  {
    id: 'cust-4',
    name: '美食餐饮连锁',
    email: 'it@foodchain.com',
    phone: '010-87654321',
    level: 'premium',
    tags: ['餐饮业', '连锁经营', '多门店'],
    lastContact: '2024-01-13T16:45:00Z',
    segmentId: 'segment-2',
    segment: mockCustomerSegments[1],
    industry: 'food_service',
    companySize: 'medium',
    location: {
      country: 'CN',
      city: '北京',
      address: '朝阳区CBD核心区'
    },
    metrics: {
      totalTickets: 28,
      avgResponseTime: 2.8,
      satisfactionScore: 4.3,
      renewalRate: 0.95,
      annualValue: 45000
    },
    subscription: {
      plan: 'professional',
      status: 'active',
      startDate: '2023-09-15T00:00:00Z',
      endDate: '2024-09-15T00:00:00Z',
      autoRenewal: true,
      paymentMethod: 'credit_card'
    }
  },
  {
    id: 'cust-5',
    name: '独立开发者小李',
    email: 'developer@freelance.com',
    level: 'regular',
    tags: ['个人开发者', '自由职业', '技术爱好者'],
    lastContact: '2024-01-12T11:20:00Z',
    segmentId: 'segment-3',
    segment: mockCustomerSegments[2],
    industry: 'freelance',
    companySize: 'individual',
    location: {
      country: 'CN',
      city: '深圳',
      address: '南山区科技园'
    },
    metrics: {
      totalTickets: 8,
      avgResponseTime: 4.5,
      satisfactionScore: 4.6,
      renewalRate: 0.8,
      annualValue: 360
    },
    subscription: {
      plan: 'personal',
      status: 'active',
      startDate: '2024-01-01T00:00:00Z',
      endDate: '2025-01-01T00:00:00Z',
      autoRenewal: false,
      paymentMethod: 'paypal'
    }
  }
];