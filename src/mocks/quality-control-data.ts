import {
  QualityControl,
  QualityCriteria,
  QualityReport,
  SamplingConfig
} from '../types/quality-control';

export const mockQualityControls: QualityControl[] = [
  {
    id: 'qc-1',
    ticketId: 'TK-2024-001',
    ticket: {
      id: 'TK-2024-001',
      subject: '无法登录系统',
      customer: '科技有限公司',
      agent: '张小明',
      channel: 'email',
      createdAt: '2024-01-15T09:00:00Z',
      resolvedAt: '2024-01-15T11:30:00Z',
      priority: 'high',
      status: 'resolved'
    },
    samplingReason: 'random',
    reviewStatus: 'completed',
    reviewerId: 'reviewer-1',
    reviewer: {
      id: 'reviewer-1',
      name: '质检主管',
      role: '质量经理'
    },
    scores: [
      {
        criteriaId: 'criteria-1',
        criteriaName: '沟通礼貌性',
        category: 'communication',
        maxScore: 10,
        actualScore: 9,
        weight: 0.3,
        comments: '用词礼貌，态度友好，但可以更加主动'
      },
      {
        criteriaId: 'criteria-2',
        criteriaName: '技术准确性',
        category: 'technical',
        maxScore: 10,
        actualScore: 10,
        weight: 0.4,
        comments: '技术解答准确，步骤清晰',
        evidence: [
          {
            type: 'message',
            content: '请尝试以下步骤：1. 清除浏览器缓存 2. 重置密码',
            timestamp: '2024-01-15T09:15:00Z'
          }
        ]
      },
      {
        criteriaId: 'criteria-3',
        criteriaName: '处理效率',
        category: 'process',
        maxScore: 10,
        actualScore: 8,
        weight: 0.3,
        comments: '响应及时，但解决用时略长'
      }
    ],
    overallScore: 8.9,
    overallGrade: 'good',
    feedback: {
      positives: [
        '技术解答准确专业',
        '态度友好礼貌',
        '问题解决彻底'
      ],
      improvements: [
        '可以更主动地询问客户需求',
        '处理速度可以进一步提升'
      ],
      overallComment: '整体表现良好，技术能力强，建议在主动服务方面继续提升。',
      actionItems: [
        {
          id: 'action-1',
          description: '参加主动服务技巧培训',
          priority: 'medium',
          category: 'skill',
          assignedTo: '张小明',
          dueDate: '2024-01-30T00:00:00Z',
          status: 'pending'
        }
      ],
      coaching: {
        required: false,
        priority: 'low',
        topics: ['主动服务']
      }
    },
    aiInsights: [
      {
        id: 'ai-1',
        type: 'sentiment',
        title: '客户满意度高',
        description: 'AI检测到客户在对话过程中情绪逐渐好转，最终表示满意',
        severity: 'info',
        confidence: 0.85,
        evidence: [
          {
            messageId: 'msg-3',
            content: '太好了！现在可以正常登录了，谢谢你的帮助！',
            timestamp: '2024-01-15T11:20:00Z',
            highlights: ['太好了', '谢谢你的帮助']
          }
        ],
        recommendations: ['继续保持当前服务水平']
      },
      {
        id: 'ai-2',
        type: 'efficiency',
        title: '处理时长分析',
        description: '工单处理时长2.5小时，符合SLA要求但有优化空间',
        severity: 'warning',
        confidence: 0.92,
        evidence: [],
        recommendations: [
          '可考虑使用标准化解决方案模板',
          '建议创建登录问题的快速处理流程'
        ]
      }
    ],
    improvements: [
      {
        id: 'imp-1',
        type: 'knowledge_base',
        title: '完善登录问题知识库',
        description: '基于此案例，建议更新登录问题的解决步骤',
        impact: 'medium',
        effort: 'low',
        relatedKnowledge: ['KB-001'],
        implementation: {
          steps: [
            '整理常见登录问题及解决方案',
            '制作图文并茂的操作指南',
            '添加到知识库并推送给客服团队'
          ],
          estimatedTime: '2天',
          responsible: ['知识库管理员', '技术支持']
        }
      }
    ],
    createdAt: '2024-01-15T12:00:00Z',
    reviewedAt: '2024-01-16T10:30:00Z'
  },
  {
    id: 'qc-2',
    ticketId: 'TK-2024-002',
    ticket: {
      id: 'TK-2024-002',
      subject: '产品功能咨询',
      customer: '个人用户A',
      agent: '李小红',
      channel: 'chat',
      createdAt: '2024-01-15T14:00:00Z',
      resolvedAt: '2024-01-15T14:30:00Z',
      priority: 'normal',
      status: 'resolved'
    },
    samplingReason: 'rule_based',
    reviewStatus: 'pending',
    scores: [],
    overallScore: 0,
    overallGrade: 'satisfactory',
    feedback: {
      positives: [],
      improvements: [],
      overallComment: '',
      actionItems: [],
      coaching: {
        required: false,
        priority: 'low',
        topics: []
      }
    },
    aiInsights: [],
    improvements: [],
    createdAt: '2024-01-15T15:00:00Z'
  }
];

export const mockQualityCriteria: QualityCriteria[] = [
  {
    id: 'criteria-1',
    name: '沟通礼貌性',
    description: '评估客服与客户沟通时的礼貌程度和专业态度',
    category: 'communication',
    weight: 0.25,
    maxScore: 10,
    scoringGuide: {
      excellent: { min: 9, description: '始终使用礼貌用语，态度亲切友好，体现专业素养' },
      good: { min: 8, description: '大部分时候使用礼貌用语，态度友好' },
      satisfactory: { min: 6, description: '基本礼貌，但偶有不当表达' },
      needsImprovement: { min: 4, description: '礼貌性不足，态度一般' },
      unsatisfactory: { min: 0, description: '不礼貌或态度恶劣' }
    },
    examples: [
      {
        score: 10,
        example: '您好！感谢您联系我们，我很乐意为您解答这个问题...',
        reasoning: '主动问候，表达感谢，积极态度'
      },
      {
        score: 6,
        example: '这个问题需要您提供更多信息',
        reasoning: '表达清晰但缺乏礼貌用语'
      }
    ],
    isRequired: true,
    autoScore: {
      enabled: true,
      aiModel: 'model-1',
      prompt: '请评估以下对话中客服的礼貌程度...'
    }
  },
  {
    id: 'criteria-2',
    name: '技术准确性',
    description: '评估提供信息的准确性和解决方案的有效性',
    category: 'technical',
    weight: 0.35,
    maxScore: 10,
    scoringGuide: {
      excellent: { min: 9, description: '信息完全准确，解决方案有效且全面' },
      good: { min: 8, description: '信息基本准确，解决方案有效' },
      satisfactory: { min: 6, description: '信息大致准确，但有轻微错误或遗漏' },
      needsImprovement: { min: 4, description: '信息有明显错误或解决方案无效' },
      unsatisfactory: { min: 0, description: '信息严重错误，误导客户' }
    },
    examples: [
      {
        score: 10,
        example: '根据您的描述，这是登录超时问题。请清除缓存并重新登录，同时检查网络连接...',
        reasoning: '准确识别问题，提供有效解决方案，考虑全面'
      }
    ],
    isRequired: true
  },
  {
    id: 'criteria-3',
    name: '处理效率',
    description: '评估问题解决的速度和流程执行的效率',
    category: 'process',
    weight: 0.25,
    maxScore: 10,
    scoringGuide: {
      excellent: { min: 9, description: '快速理解问题，高效解决，流程清晰' },
      good: { min: 8, description: '处理较快，流程基本合理' },
      satisfactory: { min: 6, description: '处理速度一般，流程有待优化' },
      needsImprovement: { min: 4, description: '处理较慢，流程混乱' },
      unsatisfactory: { min: 0, description: '处理极慢或无有效进展' }
    },
    examples: [],
    isRequired: true
  },
  {
    id: 'criteria-4',
    name: '客户满意度',
    description: '评估客户对服务的整体满意程度',
    category: 'customer_satisfaction',
    weight: 0.15,
    maxScore: 10,
    scoringGuide: {
      excellent: { min: 9, description: '客户明确表示满意或感谢' },
      good: { min: 8, description: '客户态度积极，无明显不满' },
      satisfactory: { min: 6, description: '客户态度中性' },
      needsImprovement: { min: 4, description: '客户有轻微不满情绪' },
      unsatisfactory: { min: 0, description: '客户明确表示不满或投诉' }
    },
    examples: [],
    isRequired: false
  }
];

export const mockQualityReports: QualityReport[] = [
  {
    id: 'report-1',
    period: {
      start: '2024-01-01T00:00:00Z',
      end: '2024-01-31T23:59:59Z',
      type: 'monthly'
    },
    statistics: {
      totalReviews: 156,
      averageScore: 8.4,
      gradeDistribution: {
        excellent: 23,
        good: 67,
        satisfactory: 45,
        needsImprovement: 18,
        unsatisfactory: 3
      },
      categoryScores: [
        {
          category: '沟通礼貌性',
          averageScore: 8.8,
          trend: 'up'
        },
        {
          category: '技术准确性',
          averageScore: 8.2,
          trend: 'stable'
        },
        {
          category: '处理效率',
          averageScore: 8.0,
          trend: 'down'
        },
        {
          category: '客户满意度',
          averageScore: 8.6,
          trend: 'up'
        }
      ]
    },
    trends: {
      scoreHistory: [
        { date: '2024-01-01', score: 8.2 },
        { date: '2024-01-08', score: 8.3 },
        { date: '2024-01-15', score: 8.5 },
        { date: '2024-01-22', score: 8.4 },
        { date: '2024-01-29', score: 8.4 }
      ],
      commonIssues: [
        {
          issue: '处理时间过长',
          frequency: 23,
          impact: '中等',
          trend: 'increasing'
        },
        {
          issue: '信息收集不完整',
          frequency: 18,
          impact: '中等',
          trend: 'stable'
        },
        {
          issue: '知识库使用不充分',
          frequency: 15,
          impact: '低',
          trend: 'decreasing'
        }
      ]
    },
    agentPerformance: [
      {
        agentId: 'agent-1',
        agentName: '张小明',
        reviewCount: 18,
        averageScore: 9.1,
        grade: '优秀',
        strengths: ['技术能力强', '态度友好', '解决问题效率高'],
        improvements: ['可以更主动关怀客户'],
        coachingRequired: false
      },
      {
        agentId: 'agent-2',
        agentName: '李小红',
        reviewCount: 15,
        averageScore: 8.3,
        grade: '良好',
        strengths: ['沟通能力强', '耐心细致'],
        improvements: ['需要提升技术知识', '加快处理速度'],
        coachingRequired: true
      },
      {
        agentId: 'agent-3',
        agentName: '王大力',
        reviewCount: 12,
        averageScore: 7.8,
        grade: '合格',
        strengths: ['工作态度认真'],
        improvements: ['提升沟通技巧', '完善处理流程', '增强专业知识'],
        coachingRequired: true
      }
    ],
    recommendations: [
      {
        priority: 'high',
        category: '培训',
        title: '加强处理效率培训',
        description: '针对处理时间过长问题，组织时间管理和工作流程优化培训',
        impact: '预计可提升整体效率15%',
        implementation: [
          '制定标准处理流程',
          '提供时间管理培训',
          '建立效率监控机制'
        ]
      },
      {
        priority: 'medium',
        category: '工具',
        title: '完善知识库搜索功能',
        description: '优化知识库搜索算法，提供更精准的解决方案推荐',
        impact: '减少信息收集时间，提高解答准确性',
        implementation: [
          '升级搜索引擎',
          '优化知识分类',
          '添加AI推荐功能'
        ]
      }
    ],
    createdAt: '2024-02-01T10:00:00Z',
    createdBy: '质量管理员'
  }
];

export const mockSamplingConfigs: SamplingConfig[] = [
  {
    id: 'sampling-1',
    name: '标准随机抽样',
    enabled: true,
    rules: [
      {
        id: 'rule-1',
        name: 'VIP客户工单',
        weight: 2.0,
        conditions: [
          {
            field: 'customer.level',
            operator: 'equals',
            value: 'vip'
          }
        ],
        sampleRate: 0.3
      },
      {
        id: 'rule-2',
        name: '投诉工单',
        weight: 3.0,
        conditions: [
          {
            field: 'tags',
            operator: 'contains',
            value: '投诉'
          }
        ],
        sampleRate: 1.0
      }
    ],
    schedule: {
      frequency: 'daily',
      sampleSize: 10,
      maxPerAgent: 3
    },
    criteria: {
      includeResolved: true,
      minTicketAge: 2,
      maxTicketAge: 7,
      priorities: ['normal', 'high', 'urgent'],
      channels: ['email', 'chat', 'phone'],
      agentGroups: ['customer-service', 'technical-support']
    }
  }
];