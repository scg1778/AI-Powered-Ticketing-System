import { 
  TrainingModule, 
  TrainingSession, 
  TrainingProgress, 
  Skill, 
  PerformanceGoal, 
  CoachingPlan,
  Assessment,
  Certificate
} from '../types/training';

export const mockTrainingModules: TrainingModule[] = [
  {
    id: 'module-1',
    title: '客服基础礼仪培训',
    description: '学习专业的客户服务礼仪和沟通技巧',
    category: 'communication',
    level: 'beginner',
    duration: 120, // 120分钟
    type: 'interactive',
    status: 'published',
    prerequisites: [],
    objectives: [
      '掌握基本的客服礼仪规范',
      '学会使用礼貌用语',
      '理解客户心理和需求',
      '提升沟通效果'
    ],
    content: {
      chapters: [
        {
          id: 'chapter-1',
          title: '客服礼仪基础',
          duration: 30,
          type: 'video',
          content: {
            videoUrl: '/training/videos/etiquette-basics.mp4',
            slides: [
              {
                title: '第一印象的重要性',
                content: '客户对服务的第一印象往往决定了整个服务体验...'
              },
              {
                title: '基本礼仪原则',
                content: '尊重、耐心、专业、主动...'
              }
            ]
          }
        },
        {
          id: 'chapter-2',
          title: '沟通技巧实践',
          duration: 45,
          type: 'interactive',
          content: {
            scenarios: [
              {
                id: 'scenario-1',
                title: '处理投诉客户',
                description: '客户因产品问题表示不满，如何妥善处理？',
                options: [
                  { text: '立即道歉并了解具体问题', score: 10 },
                  { text: '解释产品功能让客户理解', score: 5 },
                  { text: '转接给技术人员处理', score: 3 }
                ],
                feedback: '正确！首先道歉表示理解客户感受，然后深入了解问题才能提供最佳解决方案。'
              }
            ]
          }
        },
        {
          id: 'chapter-3',
          title: '知识检测',
          duration: 45,
          type: 'quiz',
          content: {
            questions: [
              {
                id: 'q1',
                type: 'multiple_choice',
                question: '当客户表达不满时，最重要的是？',
                options: [
                  '立即提供解决方案',
                  '认真倾听并表示理解',
                  '解释公司政策',
                  '转接给主管'
                ],
                correctAnswer: 1,
                explanation: '倾听和理解是处理客户不满的第一步，这样才能准确了解问题并提供针对性的解决方案。'
              }
            ]
          }
        }
      ]
    },
    assessment: {
      passingScore: 80,
      attempts: 3,
      timeLimit: 60
    },
    tags: ['基础培训', '沟通技巧', '客服礼仪'],
    difficulty: 2,
    popularity: 95,
    rating: 4.7,
    enrollments: 234,
    completions: 198,
    completionRate: 0.85,
    instructor: {
      id: 'instructor-1',
      name: '培训专家李老师',
      avatar: '/avatars/instructor-li.jpg',
      bio: '拥有10年客服培训经验，专注于沟通技巧和团队建设'
    },
    createdAt: '2024-01-01T10:00:00Z',
    updatedAt: '2024-01-15T14:30:00Z',
    publishedAt: '2024-01-05T09:00:00Z'
  },
  {
    id: 'module-2',
    title: 'AI工具使用进阶',
    description: '深度学习如何有效使用AI辅助工具提升工作效率',
    category: 'technology',
    level: 'intermediate',
    duration: 180,
    type: 'hands_on',
    status: 'published',
    prerequisites: ['module-1'],
    objectives: [
      '熟练使用AI回复建议功能',
      '掌握情感分析结果的应用',
      '学会自定义AI提示词',
      '提升AI工具使用效率'
    ],
    content: {
      chapters: [
        {
          id: 'ai-chapter-1',
          title: 'AI功能概览',
          duration: 45,
          type: 'presentation'
        },
        {
          id: 'ai-chapter-2',
          title: '实战练习',
          duration: 90,
          type: 'lab'
        },
        {
          id: 'ai-chapter-3',
          title: '高级技巧',
          duration: 45,
          type: 'interactive'
        }
      ]
    },
    assessment: {
      passingScore: 85,
      attempts: 2,
      timeLimit: 90
    },
    tags: ['AI工具', '效率提升', '进阶技能'],
    difficulty: 4,
    popularity: 78,
    rating: 4.5,
    enrollments: 156,
    completions: 89,
    completionRate: 0.57,
    instructor: {
      id: 'instructor-2',
      name: 'AI专家王博士',
      avatar: '/avatars/instructor-wang.jpg',
      bio: 'AI技术专家，专注于AI在客服领域的应用和培训'
    },
    createdAt: '2024-01-10T15:00:00Z',
    updatedAt: '2024-01-20T11:20:00Z',
    publishedAt: '2024-01-15T10:00:00Z'
  },
  {
    id: 'module-3',
    title: '危机处理与升级管理',
    description: '学习如何处理复杂的客户问题和危机情况',
    category: 'crisis_management',
    level: 'advanced',
    duration: 240,
    type: 'simulation',
    status: 'draft',
    prerequisites: ['module-1', 'module-2'],
    objectives: [
      '识别和评估危机情况',
      '掌握危机沟通技巧',
      '学会合理的升级策略',
      '维护客户关系和公司形象'
    ],
    tags: ['危机处理', '升级管理', '高级技能'],
    difficulty: 5,
    popularity: 45,
    rating: 0,
    enrollments: 0,
    completions: 0,
    completionRate: 0,
    instructor: {
      id: 'instructor-3',
      name: '危机管理专家张总',
      avatar: '/avatars/instructor-zhang.jpg',
      bio: '20年客户关系管理经验，危机处理专家'
    },
    createdAt: '2024-01-20T09:00:00Z',
    updatedAt: '2024-01-25T16:45:00Z'
  }
];

export const mockTrainingSessions: TrainingSession[] = [
  {
    id: 'session-1',
    moduleId: 'module-1',
    module: mockTrainingModules[0],
    userId: 'agent-1',
    user: {
      id: 'agent-1',
      name: '张小明',
      role: 'agent',
      avatar: '/avatars/zhang.jpg'
    },
    status: 'completed',
    progress: 100,
    startedAt: '2024-01-10T09:00:00Z',
    completedAt: '2024-01-10T11:30:00Z',
    timeSpent: 150, // 分钟
    score: 92,
    grade: 'excellent',
    attempts: 1,
    bookmarks: [
      {
        chapterId: 'chapter-1',
        timestamp: 1250,
        note: '重要的沟通原则'
      }
    ],
    notes: [
      {
        id: 'note-1',
        chapterId: 'chapter-2',
        content: '处理投诉时要保持冷静，先倾听再解决',
        timestamp: 1800,
        createdAt: '2024-01-10T10:30:00Z'
      }
    ],
    assessmentResults: [
      {
        questionId: 'q1',
        answer: 1,
        correct: true,
        score: 10,
        timeSpent: 45
      }
    ],
    certificate: {
      id: 'cert-1',
      issuedAt: '2024-01-10T11:30:00Z',
      validUntil: '2025-01-10T11:30:00Z',
      verificationCode: 'CERT-2024-001-ZHANG'
    }
  },
  {
    id: 'session-2',
    moduleId: 'module-1',
    module: mockTrainingModules[0],
    userId: 'agent-2',
    user: {
      id: 'agent-2',
      name: '李小红',
      role: 'agent',
      avatar: '/avatars/li.jpg'
    },
    status: 'in_progress',
    progress: 65,
    startedAt: '2024-01-15T14:00:00Z',
    timeSpent: 78,
    currentChapter: 'chapter-2',
    lastActivity: '2024-01-15T15:18:00Z',
    bookmarks: [],
    notes: []
  },
  {
    id: 'session-3',
    moduleId: 'module-2',
    module: mockTrainingModules[1],
    userId: 'agent-1',
    user: {
      id: 'agent-1',
      name: '张小明',
      role: 'agent',
      avatar: '/avatars/zhang.jpg'
    },
    status: 'enrolled',
    progress: 0,
    enrolledAt: '2024-01-20T10:00:00Z',
    estimatedCompletion: '2024-01-25T18:00:00Z'
  }
];

export const mockSkills: Skill[] = [
  {
    id: 'skill-1',
    name: '沟通技巧',
    description: '与客户进行有效沟通的能力',
    category: 'communication',
    type: 'soft_skill',
    levels: [
      {
        level: 1,
        name: '基础',
        description: '能够进行基本的客户对话',
        requirements: ['完成基础礼仪培训'],
        criteria: [
          '使用礼貌用语',
          '保持友好态度',
          '基本问题解答'
        ]
      },
      {
        level: 2,
        name: '熟练',
        description: '能够处理常见的客户问题',
        requirements: ['基础沟通技巧', '处理50个以上工单'],
        criteria: [
          '主动倾听客户需求',
          '准确理解客户问题',
          '提供清晰的解决方案'
        ]
      },
      {
        level: 3,
        name: '专家',
        description: '能够处理复杂和敏感的客户情况',
        requirements: ['熟练沟通技巧', '客户满意度>4.5'],
        criteria: [
          '化解客户不满情绪',
          '处理投诉和争议',
          '建立长期客户关系'
        ]
      }
    ],
    relatedModules: ['module-1', 'module-3'],
    assessmentMethods: ['peer_review', 'customer_feedback', 'supervisor_evaluation'],
    industry: 'customer_service',
    trending: true,
    demandLevel: 'high',
    averageRating: 4.6,
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 'skill-2',
    name: 'AI工具运用',
    description: '有效使用AI辅助工具提升工作效率',
    category: 'technology',
    type: 'technical_skill',
    levels: [
      {
        level: 1,
        name: '入门',
        description: '了解AI功能基本用法',
        requirements: ['完成AI工具基础培训'],
        criteria: [
          '能够使用AI回复建议',
          '理解置信度指标',
          '基本的AI工具操作'
        ]
      },
      {
        level: 2,
        name: '进阶',
        description: '能够灵活运用AI工具',
        requirements: ['AI工具入门', '完成进阶培训'],
        criteria: [
          '自定义AI提示词',
          '优化AI使用策略',
          '结合多种AI功能'
        ]
      }
    ],
    relatedModules: ['module-2'],
    assessmentMethods: ['practical_test', 'efficiency_metrics'],
    industry: 'customer_service',
    trending: true,
    demandLevel: 'very_high',
    averageRating: 4.4,
    createdAt: '2024-01-10T00:00:00Z'
  }
];

export const mockPerformanceGoals: PerformanceGoal[] = [
  {
    id: 'goal-1',
    title: '提升客户满意度',
    description: '在下个季度将个人客户满意度评分提升到4.5分以上',
    type: 'satisfaction',
    category: 'quality',
    targetValue: 4.5,
    currentValue: 4.2,
    unit: '分',
    period: {
      start: '2024-01-01T00:00:00Z',
      end: '2024-03-31T23:59:59Z',
      type: 'quarterly'
    },
    status: 'in_progress',
    priority: 'high',
    userId: 'agent-2',
    user: {
      id: 'agent-2',
      name: '李小红',
      role: 'agent'
    },
    assignedBy: {
      id: 'supervisor-1',
      name: '客服主管',
      role: 'supervisor'
    },
    milestones: [
      {
        id: 'milestone-1',
        title: '完成沟通技巧培训',
        description: '完成客服基础礼仪培训模块',
        targetDate: '2024-01-31T00:00:00Z',
        status: 'completed',
        completedAt: '2024-01-25T10:30:00Z'
      },
      {
        id: 'milestone-2',
        title: '处理投诉工单数量减少',
        description: '本月接收的投诉工单比上月减少20%',
        targetDate: '2024-02-28T00:00:00Z',
        status: 'in_progress',
        progress: 0.6
      },
      {
        id: 'milestone-3',
        title: '参与客户关系维护培训',
        description: '完成高级客户关系管理课程',
        targetDate: '2024-03-15T00:00:00Z',
        status: 'pending'
      }
    ],
    metrics: [
      {
        name: 'customer_satisfaction',
        current: 4.2,
        target: 4.5,
        trend: 'up'
      },
      {
        name: 'complaint_rate',
        current: 0.08,
        target: 0.05,
        trend: 'down'
      }
    ],
    supportingActions: [
      {
        action: '参加沟通技巧培训',
        status: 'completed',
        completedAt: '2024-01-25T10:30:00Z'
      },
      {
        action: '每周与主管进行一对一反馈会议',
        status: 'ongoing',
        frequency: 'weekly'
      }
    ],
    createdAt: '2024-01-01T09:00:00Z',
    updatedAt: '2024-01-25T15:20:00Z'
  },
  {
    id: 'goal-2',
    title: '掌握AI工具高级功能',
    description: '在2个月内完成AI工具进阶培训并在实际工作中有效运用',
    type: 'skill_development',
    category: 'technology',
    targetValue: 100,
    currentValue: 35,
    unit: '%',
    period: {
      start: '2024-01-15T00:00:00Z',
      end: '2024-03-15T23:59:59Z',
      type: 'custom'
    },
    status: 'in_progress',
    priority: 'medium',
    userId: 'agent-1',
    user: {
      id: 'agent-1',
      name: '张小明',
      role: 'agent'
    },
    relatedSkills: ['skill-2'],
    relatedModules: ['module-2'],
    milestones: [
      {
        id: 'ai-milestone-1',
        title: '完成理论学习',
        targetDate: '2024-02-15T00:00:00Z',
        status: 'in_progress',
        progress: 0.7
      },
      {
        id: 'ai-milestone-2',
        title: '实践应用考核',
        targetDate: '2024-03-01T00:00:00Z',
        status: 'pending'
      }
    ],
    createdAt: '2024-01-15T14:00:00Z'
  }
];

export const mockCoachingPlans: CoachingPlan[] = [
  {
    id: 'coaching-1',
    title: '李小红个人发展计划',
    description: '针对沟通技巧和客户关系管理的专项辅导计划',
    userId: 'agent-2',
    user: {
      id: 'agent-2',
      name: '李小红',
      role: 'agent',
      avatar: '/avatars/li.jpg'
    },
    coachId: 'supervisor-1',
    coach: {
      id: 'supervisor-1',
      name: '客服主管',
      role: 'supervisor',
      avatar: '/avatars/supervisor.jpg'
    },
    status: 'active',
    period: {
      start: '2024-01-01T00:00:00Z',
      end: '2024-06-30T23:59:59Z',
      duration: 6 // 6个月
    },
    objectives: [
      {
        id: 'obj-1',
        title: '提升客户满意度',
        description: '将个人客户满意度从4.2分提升到4.5分以上',
        priority: 'high',
        targetDate: '2024-03-31T00:00:00Z',
        status: 'in_progress',
        progress: 0.4
      },
      {
        id: 'obj-2',
        title: '增强处理复杂问题的能力',
        description: '能够独立处理投诉和争议类工单',
        priority: 'medium',
        targetDate: '2024-05-31T00:00:00Z',
        status: 'pending'
      }
    ],
    developmentAreas: [
      {
        area: '沟通技巧',
        currentLevel: 'beginner',
        targetLevel: 'intermediate',
        importance: 'high',
        strategies: [
          '参加沟通技巧培训',
          '观察优秀同事的服务方式',
          '练习主动倾听技巧'
        ]
      },
      {
        area: '情绪管理',
        currentLevel: 'beginner',
        targetLevel: 'intermediate',
        importance: 'medium',
        strategies: [
          '学习情绪识别技巧',
          '掌握压力管理方法',
          '提升自我调节能力'
        ]
      }
    ],
    activities: [
      {
        id: 'activity-1',
        type: 'training',
        title: '客服基础礼仪培训',
        description: '完成基础沟通技巧培训模块',
        scheduledDate: '2024-01-25T00:00:00Z',
        status: 'completed',
        completedAt: '2024-01-25T15:30:00Z',
        feedback: '表现良好，掌握了基本的沟通原则，需要在实践中进一步应用'
      },
      {
        id: 'activity-2',
        type: 'mentoring',
        title: '一对一辅导会议',
        description: '每周30分钟的个人发展讨论',
        scheduledDate: '2024-02-01T14:00:00Z',
        status: 'scheduled',
        recurring: {
          frequency: 'weekly',
          duration: 30
        }
      },
      {
        id: 'activity-3',
        type: 'shadowing',
        title: '观摩学习',
        description: '跟随高级客服张小明观摩学习处理技巧',
        scheduledDate: '2024-02-05T09:00:00Z',
        status: 'pending',
        mentor: {
          id: 'agent-1',
          name: '张小明',
          role: 'senior_agent'
        }
      }
    ],
    assessments: [
      {
        id: 'assessment-1',
        type: 'skill_assessment',
        title: '沟通技巧评估',
        date: '2024-01-31T00:00:00Z',
        score: 75,
        feedback: '在基本沟通方面有显著进步，建议继续加强情绪管理技巧',
        areas: [
          { area: '语言表达', score: 80 },
          { area: '倾听技巧', score: 75 },
          { area: '情绪控制', score: 70 }
        ]
      }
    ],
    progress: {
      overall: 35,
      milestones: [
        {
          milestone: '完成基础培训',
          completed: true,
          completedDate: '2024-01-25T00:00:00Z'
        },
        {
          milestone: '客户满意度达到4.3',
          completed: false,
          targetDate: '2024-02-29T00:00:00Z'
        }
      ]
    },
    notes: [
      {
        id: 'note-1',
        date: '2024-01-25T16:00:00Z',
        author: 'supervisor-1',
        content: '李小红在培训中表现积极，学习态度很好。建议在实际工作中多练习主动倾听技巧。',
        type: 'observation'
      }
    ],
    createdAt: '2024-01-01T10:00:00Z',
    updatedAt: '2024-01-25T16:30:00Z'
  }
];

export const mockAssessments: Assessment[] = [
  {
    id: 'assessment-1',
    title: '客服基础礼仪认证考试',
    description: '评估客服人员的基础礼仪和沟通技巧掌握程度',
    type: 'certification',
    category: 'communication',
    moduleId: 'module-1',
    module: mockTrainingModules[0],
    status: 'active',
    duration: 60, // 60分钟
    passingScore: 80,
    maxAttempts: 3,
    questions: [
      {
        id: 'q1',
        type: 'multiple_choice',
        question: '当客户表达不满时，客服应该首先做什么？',
        options: [
          'A. 立即提供解决方案',
          'B. 认真倾听并表示理解',
          'C. 解释公司政策',
          'D. 转接给主管处理'
        ],
        correctAnswer: 'B',
        points: 10,
        explanation: '倾听和理解是处理客户不满的第一步，这样才能准确了解问题。',
        difficulty: 'easy'
      },
      {
        id: 'q2',
        type: 'true_false',
        question: '在与客户沟通时，可以使用技术术语来显示专业性。',
        correctAnswer: false,
        points: 5,
        explanation: '应该使用客户容易理解的语言，避免过多技术术语造成沟通障碍。',
        difficulty: 'medium'
      },
      {
        id: 'q3',
        type: 'scenario',
        question: '客户投诉产品质量问题，要求退款。请描述你的处理步骤。',
        sampleAnswer: '1. 表示理解和歉意 2. 详细了解问题 3. 查看退款政策 4. 提供解决方案 5. 跟进确认',
        rubric: [
          { criteria: '表达同理心', points: 5 },
          { criteria: '收集信息', points: 5 },
          { criteria: '提供解决方案', points: 10 },
          { criteria: '专业表达', points: 5 }
        ],
        points: 25,
        difficulty: 'hard'
      }
    ],
    totalPoints: 100,
    timeLimit: 3600, // 秒
    randomizeQuestions: true,
    showCorrectAnswers: false,
    certificateTemplate: {
      id: 'cert-template-1',
      name: '客服基础礼仪认证证书',
      validityPeriod: 365 // 有效期1年
    },
    statistics: {
      totalAttempts: 245,
      passRate: 0.82,
      averageScore: 85.3,
      averageTime: 2847 // 秒
    },
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T10:30:00Z'
  },
  {
    id: 'assessment-2',
    title: 'AI工具应用能力测试',
    description: '测试客服人员使用AI工具的熟练程度',
    type: 'practical',
    category: 'technology',
    moduleId: 'module-2',
    status: 'draft',
    duration: 90,
    passingScore: 85,
    maxAttempts: 2,
    questions: [],
    practicalTasks: [
      {
        id: 'task-1',
        title: '使用AI生成客户回复',
        description: '根据给定的客户问题，使用AI工具生成合适的回复',
        scenario: '客户询问产品功能详情，语气略显急躁',
        requirements: [
          '使用AI回复建议功能',
          '调整AI生成的内容使其更加个性化',
          '确保回复语气友好且专业'
        ],
        evaluationCriteria: [
          { criteria: 'AI工具使用正确性', weight: 0.3 },
          { criteria: '回复内容质量', weight: 0.4 },
          { criteria: '个性化程度', weight: 0.3 }
        ],
        timeLimit: 15 // 分钟
      }
    ],
    totalPoints: 100,
    createdAt: '2024-01-15T00:00:00Z'
  }
];

export const mockCertificates: Certificate[] = [
  {
    id: 'cert-1',
    title: '客服基础礼仪认证',
    description: '证明持有人掌握了专业的客服礼仪和沟通技巧',
    type: 'course_completion',
    level: 'beginner',
    userId: 'agent-1',
    user: {
      id: 'agent-1',
      name: '张小明',
      email: 'zhang@company.com'
    },
    moduleId: 'module-1',
    module: mockTrainingModules[0],
    assessmentId: 'assessment-1',
    score: 92,
    grade: 'excellent',
    issuedAt: '2024-01-25T15:30:00Z',
    validUntil: '2025-01-25T15:30:00Z',
    verificationCode: 'CERT-2024-001-ZHANG-CSE',
    verificationUrl: 'https://company.com/verify/CERT-2024-001-ZHANG-CSE',
    issuer: {
      name: '公司培训中心',
      logo: '/images/company-logo.png',
      contact: 'training@company.com'
    },
    metadata: {
      courseHours: 2,
      passedDate: '2024-01-25T14:45:00Z',
      attemptNumber: 1,
      skillsValidated: ['沟通技巧', '客服礼仪', '客户关系管理']
    },
    digitalSignature: {
      algorithm: 'SHA256',
      hash: 'a7b8c9d0e1f2g3h4i5j6k7l8m9n0o1p2',
      timestamp: '2024-01-25T15:30:00Z'
    },
    sharingSettings: {
      allowPublicVerification: true,
      allowLinkedInShare: true,
      allowDownload: true
    },
    status: 'active'
  },
  {
    id: 'cert-2',
    title: '客服基础礼仪认证',
    description: '证明持有人掌握了专业的客服礼仪和沟通技巧',
    type: 'course_completion',
    level: 'beginner',
    userId: 'agent-2',
    user: {
      id: 'agent-2',
      name: '李小红',
      email: 'li@company.com'
    },
    moduleId: 'module-1',
    assessmentId: 'assessment-1',
    score: 86,
    grade: 'good',
    issuedAt: '2024-01-30T11:20:00Z',
    validUntil: '2025-01-30T11:20:00Z',
    verificationCode: 'CERT-2024-002-LI-CSE',
    verificationUrl: 'https://company.com/verify/CERT-2024-002-LI-CSE',
    issuer: {
      name: '公司培训中心',
      logo: '/images/company-logo.png',
      contact: 'training@company.com'
    },
    metadata: {
      courseHours: 2,
      passedDate: '2024-01-30T10:45:00Z',
      attemptNumber: 2,
      skillsValidated: ['沟通技巧', '客服礼仪', '客户关系管理']
    },
    status: 'active'
  }
];