import { Survey, SurveyQuestion, SurveyResponse, Feedback, Rating, SatisfactionMetric } from '../types/feedback';

export const mockSurveys: Survey[] = [
  {
    id: 'survey-1',
    title: '客服满意度调查',
    description: '帮助我们了解您对本次服务的满意程度',
    type: 'satisfaction',
    status: 'active',
    trigger: {
      type: 'ticket_closed',
      conditions: [
        {
          field: 'channel',
          operator: 'in',
          value: ['email', 'chat', 'phone']
        }
      ]
    },
    questions: [
      {
        id: 'q1',
        type: 'rating',
        title: '总体满意度',
        description: '请对本次服务的总体满意度进行评分',
        required: true,
        options: {
          scale: 5,
          labels: ['非常不满意', '不满意', '一般', '满意', '非常满意']
        }
      },
      {
        id: 'q2',
        type: 'rating',
        title: '响应速度',
        description: '客服响应速度如何？',
        required: true,
        options: {
          scale: 5,
          labels: ['非常慢', '较慢', '一般', '较快', '非常快']
        }
      },
      {
        id: 'q3',
        type: 'multiple_choice',
        title: '问题解决情况',
        description: '您的问题是否得到了解决？',
        required: true,
        options: {
          choices: [
            { value: 'fully_resolved', label: '完全解决' },
            { value: 'partially_resolved', label: '部分解决' },
            { value: 'not_resolved', label: '没有解决' },
            { value: 'need_followup', label: '需要后续跟进' }
          ]
        }
      },
      {
        id: 'q4',
        type: 'text',
        title: '改进建议',
        description: '请提供您的改进建议或其他反馈',
        required: false,
        options: {
          maxLength: 500,
          placeholder: '请输入您的建议...'
        }
      }
    ],
    settings: {
      showProgressBar: true,
      randomizeQuestions: false,
      allowSkip: false,
      theme: 'light'
    },
    statistics: {
      totalSent: 1245,
      totalResponses: 892,
      responseRate: 0.72,
      averageRating: 4.3,
      completionRate: 0.85
    },
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T10:30:00Z',
    createdBy: '客服主管'
  },
  {
    id: 'survey-2',
    title: '产品功能满意度',
    description: '了解您对我们产品功能的使用体验',
    type: 'product',
    status: 'active',
    trigger: {
      type: 'periodic',
      schedule: {
        frequency: 'quarterly',
        target: 'active_users'
      }
    },
    questions: [
      {
        id: 'pq1',
        type: 'rating',
        title: '产品易用性',
        description: '产品使用起来是否简单直观？',
        required: true,
        options: {
          scale: 10,
          labels: ['极难使用', '非常易用']
        }
      },
      {
        id: 'pq2',
        type: 'multiple_choice',
        title: '最常用功能',
        description: '您最常使用哪些功能？',
        required: false,
        options: {
          allowMultiple: true,
          choices: [
            { value: 'ticket_management', label: '工单管理' },
            { value: 'knowledge_base', label: '知识库' },
            { value: 'analytics', label: '数据分析' },
            { value: 'ai_assistance', label: 'AI辅助' },
            { value: 'team_collaboration', label: '团队协作' }
          ]
        }
      }
    ],
    settings: {
      showProgressBar: true,
      randomizeQuestions: false,
      allowSkip: true,
      theme: 'dark'
    },
    statistics: {
      totalSent: 456,
      totalResponses: 298,
      responseRate: 0.65,
      averageRating: 7.8,
      completionRate: 0.78
    },
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-10T14:20:00Z'
  }
];

export const mockSurveyResponses: SurveyResponse[] = [
  {
    id: 'response-1',
    surveyId: 'survey-1',
    ticketId: 'TK-2024-001',
    customerId: 'cust-1',
    customer: {
      name: '科技有限公司',
      email: 'contact@tech.com',
      level: 'vip'
    },
    answers: [
      {
        questionId: 'q1',
        value: 5,
        text: '非常满意'
      },
      {
        questionId: 'q2',
        value: 4,
        text: '满意'
      },
      {
        questionId: 'q3',
        value: 'fully_resolved',
        text: '完全解决'
      },
      {
        questionId: 'q4',
        text: '客服态度很好，技术问题解决很及时，希望能继续保持。'
      }
    ],
    completedAt: '2024-01-15T12:45:00Z',
    duration: 180, // 3分钟
    source: 'email',
    metadata: {
      ip: '192.168.1.100',
      userAgent: 'Mozilla/5.0 Chrome/120.0',
      referrer: 'email_link'
    }
  },
  {
    id: 'response-2',
    surveyId: 'survey-1',
    ticketId: 'TK-2024-002',
    customerId: 'cust-2',
    customer: {
      name: '个人用户A',
      email: 'user@personal.com',
      level: 'regular'
    },
    answers: [
      {
        questionId: 'q1',
        value: 3,
        text: '一般'
      },
      {
        questionId: 'q2',
        value: 4,
        text: '满意'
      },
      {
        questionId: 'q3',
        value: 'partially_resolved',
        text: '部分解决'
      },
      {
        questionId: 'q4',
        text: '回复很快，但是解决方案不够详细，希望能提供更具体的步骤。'
      }
    ],
    completedAt: '2024-01-15T15:20:00Z',
    duration: 145,
    source: 'web'
  }
];

export const mockFeedback: Feedback[] = [
  {
    id: 'feedback-1',
    type: 'complaint',
    category: 'service_quality',
    title: '客服响应太慢',
    content: '我昨天提交的工单到现在都没有回复，这样的服务质量让人很不满意。希望能够改善响应速度。',
    status: 'investigating',
    priority: 'high',
    customerId: 'cust-3',
    customer: {
      name: '创新科技股份有限公司',
      email: 'contact@innovation-tech.com',
      level: 'vip'
    },
    ticketId: 'TK-2024-003',
    assignedTo: {
      id: 'manager-1',
      name: '客服主管',
      role: 'supervisor'
    },
    tags: ['响应时间', '服务质量', 'VIP客户'],
    sentiment: 'negative',
    urgency: 'high',
    resolution: {
      status: 'in_progress',
      assignedTo: 'manager-1',
      estimatedResolution: '2024-01-16T18:00:00Z',
      actions: [
        '联系客户道歉',
        '优先处理相关工单',
        '分析响应时间问题',
        '制定改进计划'
      ]
    },
    metadata: {
      source: 'direct_contact',
      channel: 'email',
      escalated: true,
      notificationsSent: ['customer_service_manager', 'quality_assurance']
    },
    createdAt: '2024-01-15T14:30:00Z',
    updatedAt: '2024-01-15T16:45:00Z'
  },
  {
    id: 'feedback-2',
    type: 'suggestion',
    category: 'feature_request',
    title: '希望增加移动端App',
    content: '目前只能在网页上使用，希望能开发移动端App，方便随时查看工单状态和回复消息。',
    status: 'under_review',
    priority: 'medium',
    customerId: 'cust-4',
    customer: {
      name: '美食餐饮连锁',
      email: 'it@foodchain.com',
      level: 'premium'
    },
    tags: ['功能建议', '移动端', '用户体验'],
    sentiment: 'neutral',
    urgency: 'medium',
    votes: {
      upvotes: 15,
      downvotes: 2,
      total: 17
    },
    resolution: {
      status: 'planned',
      estimatedResolution: '2024-06-01T00:00:00Z',
      notes: '已列入产品路线图，预计Q2开发'
    },
    createdAt: '2024-01-14T10:15:00Z',
    updatedAt: '2024-01-15T09:30:00Z'
  },
  {
    id: 'feedback-3',
    type: 'compliment',
    category: 'service_quality',
    title: '客服态度很好',
    content: '特别感谢张小明客服，态度非常好，技术也很专业，问题解决得很快很好。',
    status: 'acknowledged',
    priority: 'low',
    customerId: 'cust-5',
    customer: {
      name: '独立开发者小李',
      email: 'developer@freelance.com',
      level: 'regular'
    },
    ticketId: 'TK-2024-004',
    relatedAgent: {
      id: 'agent-1',
      name: '张小明',
      role: 'senior_agent'
    },
    tags: ['表扬', '服务态度', '技术专业'],
    sentiment: 'positive',
    urgency: 'low',
    resolution: {
      status: 'completed',
      actions: [
        '转发表扬给相关客服',
        '记录到员工表现档案',
        '感谢客户反馈'
      ],
      notes: '已转达表扬，客服很高兴收到正面反馈'
    },
    createdAt: '2024-01-13T16:20:00Z',
    updatedAt: '2024-01-14T09:10:00Z'
  }
];

export const mockRatings: Rating[] = [
  {
    id: 'rating-1',
    ticketId: 'TK-2024-001',
    customerId: 'cust-1',
    agentId: 'agent-1',
    overall: 5,
    categories: {
      helpfulness: 5,
      professionalism: 5,
      response_time: 4,
      problem_resolution: 5,
      communication: 4
    },
    comment: '服务很好，问题解决得很彻底',
    ratedAt: '2024-01-15T12:00:00Z',
    channel: 'email'
  },
  {
    id: 'rating-2',
    ticketId: 'TK-2024-002',
    customerId: 'cust-2',
    agentId: 'agent-2',
    overall: 3,
    categories: {
      helpfulness: 4,
      professionalism: 4,
      response_time: 3,
      problem_resolution: 2,
      communication: 3
    },
    comment: '态度不错，但是问题没有完全解决',
    ratedAt: '2024-01-15T15:30:00Z',
    channel: 'chat'
  }
];

export const mockSatisfactionMetrics: SatisfactionMetric[] = [
  {
    id: 'metric-1',
    period: {
      start: '2024-01-01T00:00:00Z',
      end: '2024-01-31T23:59:59Z',
      type: 'monthly'
    },
    overall: {
      averageRating: 4.2,
      totalRatings: 156,
      distribution: {
        1: 5,
        2: 8,
        3: 23,
        4: 67,
        5: 53
      },
      trend: 'up',
      previousPeriod: 4.0
    },
    byCategory: [
      {
        category: 'helpfulness',
        averageRating: 4.5,
        totalRatings: 156,
        trend: 'up'
      },
      {
        category: 'professionalism',
        averageRating: 4.6,
        totalRatings: 156,
        trend: 'stable'
      },
      {
        category: 'response_time',
        averageRating: 3.8,
        totalRatings: 156,
        trend: 'down'
      },
      {
        category: 'problem_resolution',
        averageRating: 4.1,
        totalRatings: 156,
        trend: 'up'
      },
      {
        category: 'communication',
        averageRating: 4.3,
        totalRatings: 156,
        trend: 'up'
      }
    ],
    byAgent: [
      {
        agentId: 'agent-1',
        agentName: '张小明',
        averageRating: 4.8,
        totalRatings: 42,
        trend: 'up'
      },
      {
        agentId: 'agent-2',
        agentName: '李小红',
        averageRating: 4.1,
        totalRatings: 38,
        trend: 'stable'
      },
      {
        agentId: 'agent-3',
        agentName: '王大力',
        averageRating: 3.9,
        totalRatings: 35,
        trend: 'up'
      }
    ],
    byChannel: [
      {
        channel: 'email',
        averageRating: 4.3,
        totalRatings: 89,
        trend: 'up'
      },
      {
        channel: 'chat',
        averageRating: 4.1,
        totalRatings: 45,
        trend: 'stable'
      },
      {
        channel: 'phone',
        averageRating: 4.0,
        totalRatings: 22,
        trend: 'down'
      }
    ],
    insights: [
      {
        type: 'trend',
        title: '整体满意度上升',
        description: '本月平均满意度比上月提升0.2分，主要得益于响应速度的改善',
        importance: 'high'
      },
      {
        type: 'warning',
        title: '电话渠道满意度下降',
        description: '电话渠道满意度较上月下降0.3分，建议关注电话客服质量',
        importance: 'medium'
      }
    ]
  }
];