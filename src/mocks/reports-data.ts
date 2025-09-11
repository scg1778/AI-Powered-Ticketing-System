import { Report, Dashboard, Chart, KPICard, Filter, ReportTemplate, ScheduledReport } from '../types/reports';

export const mockReports: Report[] = [
  {
    id: 'report-1',
    title: '客服团队月度绩效报告',
    description: '分析客服团队在过去一个月的工作表现和关键指标',
    type: 'performance',
    category: 'team',
    dateRange: {
      start: '2024-01-01T00:00:00Z',
      end: '2024-01-31T23:59:59Z',
      preset: 'last_month'
    },
    filters: [
      {
        field: 'agent_group',
        operator: 'in',
        value: ['customer_service', 'technical_support']
      }
    ],
    data: {
      summary: {
        totalTickets: 1567,
        resolvedTickets: 1423,
        averageResponseTime: 2.4,
        customerSatisfaction: 4.3,
        resolutionRate: 0.908
      },
      agentPerformance: [
        {
          agentId: 'agent-1',
          name: '张小明',
          ticketsHandled: 156,
          avgResponseTime: 1.8,
          resolutionRate: 0.95,
          satisfaction: 4.8,
          efficiency: 98.5
        },
        {
          agentId: 'agent-2',
          name: '李小红',
          ticketsHandled: 142,
          avgResponseTime: 2.3,
          resolutionRate: 0.89,
          satisfaction: 4.2,
          efficiency: 92.1
        }
      ]
    },
    charts: ['chart-1', 'chart-2', 'chart-3'],
    status: 'completed',
    generatedAt: '2024-02-01T09:00:00Z',
    generatedBy: {
      id: 'manager-1',
      name: '客服经理',
      type: 'user'
    },
    recipients: [
      {
        id: 'ceo',
        name: 'CEO',
        email: 'ceo@company.com',
        type: 'executive'
      },
      {
        id: 'hr',
        name: 'HR总监',
        email: 'hr@company.com',
        type: 'management'
      }
    ],
    exportFormats: ['pdf', 'excel', 'csv'],
    lastExported: '2024-02-01T10:30:00Z'
  },
  {
    id: 'report-2',
    title: '客户满意度趋势分析',
    description: '分析客户满意度的变化趋势和影响因素',
    type: 'satisfaction',
    category: 'customer',
    dateRange: {
      start: '2023-07-01T00:00:00Z',
      end: '2024-01-31T23:59:59Z',
      preset: 'last_6_months'
    },
    data: {
      trends: [
        { month: '2023-07', satisfaction: 4.1 },
        { month: '2023-08', satisfaction: 4.0 },
        { month: '2023-09', satisfaction: 4.2 },
        { month: '2023-10', satisfaction: 4.3 },
        { month: '2023-11', satisfaction: 4.4 },
        { month: '2023-12', satisfaction: 4.5 },
        { month: '2024-01', satisfaction: 4.3 }
      ],
      factors: [
        {
          factor: 'response_time',
          correlation: -0.76,
          impact: 'high',
          description: '响应时间与满意度呈强负相关'
        },
        {
          factor: 'resolution_quality',
          correlation: 0.84,
          impact: 'very_high',
          description: '问题解决质量对满意度影响最大'
        }
      ]
    },
    status: 'completed',
    generatedAt: '2024-02-01T14:30:00Z'
  },
  {
    id: 'report-3',
    title: 'AI效能分析报告',
    description: '评估AI功能的使用效果和成本效益',
    type: 'ai_analytics',
    category: 'system',
    dateRange: {
      start: '2024-01-01T00:00:00Z',
      end: '2024-01-31T23:59:59Z',
      preset: 'last_month'
    },
    data: {
      aiUsage: {
        totalRequests: 5678,
        successfulRequests: 5234,
        successRate: 0.922,
        averageConfidence: 0.847,
        totalCost: 234.56,
        costPerRequest: 0.041
      },
      scenarios: [
        {
          scenario: '自动回复建议',
          usage: 2340,
          adoptionRate: 0.78,
          accuracy: 0.91,
          timeSaved: 156.7,
          cost: 98.45
        },
        {
          scenario: '情感分析',
          usage: 1890,
          adoptionRate: 0.92,
          accuracy: 0.88,
          timeSaved: 89.3,
          cost: 67.23
        },
        {
          scenario: '智能分类',
          usage: 1448,
          adoptionRate: 0.95,
          accuracy: 0.94,
          timeSaved: 72.4,
          cost: 68.88
        }
      ]
    },
    status: 'completed',
    generatedAt: '2024-02-01T16:45:00Z'
  }
];

export const mockDashboards: Dashboard[] = [
  {
    id: 'dashboard-1',
    title: '客服运营总览',
    description: '实时监控客服团队的关键运营指标',
    type: 'operational',
    layout: 'grid',
    widgets: [
      {
        id: 'widget-1',
        type: 'kpi_card',
        title: '待处理工单',
        position: { x: 0, y: 0, w: 3, h: 2 },
        config: {
          metric: 'pending_tickets',
          value: 23,
          trend: 'down',
          trendValue: -12.5,
          target: 20,
          color: '#1890ff'
        }
      },
      {
        id: 'widget-2',
        type: 'chart',
        title: '今日工单处理量',
        position: { x: 3, y: 0, w: 6, h: 4 },
        config: {
          chartType: 'line',
          dataSource: 'real_time_tickets',
          timeRange: 'today'
        }
      },
      {
        id: 'widget-3',
        type: 'agent_status',
        title: '客服状态',
        position: { x: 9, y: 0, w: 3, h: 4 },
        config: {
          showAvailability: true,
          showWorkload: true
        }
      }
    ],
    filters: [
      {
        id: 'time_filter',
        type: 'date_range',
        label: '时间范围',
        value: 'today'
      },
      {
        id: 'channel_filter',
        type: 'multi_select',
        label: '渠道',
        options: ['email', 'chat', 'phone', 'social'],
        value: ['email', 'chat']
      }
    ],
    refreshInterval: 30, // 30秒自动刷新
    permissions: {
      view: ['agent', 'supervisor', 'manager'],
      edit: ['supervisor', 'manager'],
      share: ['manager']
    },
    isPublic: false,
    createdAt: '2024-01-01T10:00:00Z',
    updatedAt: '2024-01-15T14:30:00Z',
    createdBy: {
      id: 'manager-1',
      name: '运营经理'
    }
  },
  {
    id: 'dashboard-2',
    title: '客户满意度监控',
    description: '实时监控客户满意度和相关指标',
    type: 'satisfaction',
    layout: 'grid',
    widgets: [
      {
        id: 'widget-4',
        type: 'gauge',
        title: '整体满意度',
        position: { x: 0, y: 0, w: 4, h: 3 },
        config: {
          value: 4.3,
          min: 0,
          max: 5,
          thresholds: [
            { value: 3, color: '#ff4d4f' },
            { value: 4, color: '#faad14' },
            { value: 4.5, color: '#52c41a' }
          ]
        }
      },
      {
        id: 'widget-5',
        type: 'bar_chart',
        title: '各渠道满意度',
        position: { x: 4, y: 0, w: 8, h: 3 },
        config: {
          data: [
            { channel: 'Email', satisfaction: 4.5 },
            { channel: 'Chat', satisfaction: 4.2 },
            { channel: 'Phone', satisfaction: 4.0 },
            { channel: 'Social', satisfaction: 3.8 }
          ]
        }
      }
    ],
    refreshInterval: 60,
    permissions: {
      view: ['agent', 'supervisor', 'manager'],
      edit: ['manager'],
      share: ['manager']
    },
    isPublic: true,
    createdAt: '2024-01-05T09:30:00Z',
    updatedAt: '2024-01-20T11:15:00Z'
  }
];

export const mockCharts: Chart[] = [
  {
    id: 'chart-1',
    title: '工单处理趋势',
    type: 'line',
    description: '显示过去30天的工单处理数量变化',
    data: {
      labels: ['01-01', '01-02', '01-03', '01-04', '01-05', '01-06', '01-07'],
      datasets: [
        {
          label: '新建工单',
          data: [45, 52, 38, 67, 73, 59, 84],
          borderColor: '#1890ff',
          backgroundColor: 'rgba(24, 144, 255, 0.1)'
        },
        {
          label: '已解决工单',
          data: [42, 48, 41, 63, 69, 61, 78],
          borderColor: '#52c41a',
          backgroundColor: 'rgba(82, 196, 26, 0.1)'
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        title: {
          display: true,
          text: '工单处理趋势图'
        },
        legend: {
          position: 'top'
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: '工单数量'
          }
        },
        x: {
          title: {
            display: true,
            text: '日期'
          }
        }
      }
    },
    filters: [
      {
        field: 'date_range',
        value: 'last_30_days'
      }
    ],
    lastUpdated: '2024-01-15T16:30:00Z'
  },
  {
    id: 'chart-2',
    title: '客服团队绩效对比',
    type: 'radar',
    description: '多维度比较不同客服的绩效表现',
    data: {
      labels: ['响应速度', '解决率', '满意度', '专业度', '效率'],
      datasets: [
        {
          label: '张小明',
          data: [95, 92, 96, 94, 98],
          borderColor: '#1890ff',
          backgroundColor: 'rgba(24, 144, 255, 0.2)'
        },
        {
          label: '李小红',
          data: [88, 85, 84, 87, 92],
          borderColor: '#52c41a',
          backgroundColor: 'rgba(82, 196, 26, 0.2)'
        },
        {
          label: '王大力',
          data: [82, 89, 78, 85, 89],
          borderColor: '#faad14',
          backgroundColor: 'rgba(250, 173, 20, 0.2)'
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        title: {
          display: true,
          text: '客服团队绩效雷达图'
        }
      },
      scales: {
        r: {
          beginAtZero: true,
          max: 100
        }
      }
    },
    lastUpdated: '2024-01-15T17:00:00Z'
  }
];

export const mockReportTemplates: ReportTemplate[] = [
  {
    id: 'template-1',
    name: '月度运营报告模板',
    description: '标准的月度客服运营数据报告模板',
    category: 'operational',
    type: 'monthly',
    sections: [
      {
        id: 'summary',
        title: '执行摘要',
        type: 'text',
        order: 1,
        required: true,
        template: '本月客服团队共处理工单{{total_tickets}}个，平均响应时间{{avg_response_time}}分钟，客户满意度{{satisfaction_score}}分。'
      },
      {
        id: 'kpis',
        title: '关键指标',
        type: 'kpi_grid',
        order: 2,
        required: true,
        metrics: ['total_tickets', 'resolution_rate', 'avg_response_time', 'satisfaction_score']
      },
      {
        id: 'trends',
        title: '趋势分析',
        type: 'chart',
        order: 3,
        required: false,
        chartTypes: ['line', 'bar']
      },
      {
        id: 'recommendations',
        title: '改进建议',
        type: 'text',
        order: 4,
        required: false,
        template: '基于本月数据分析，建议：\n1. {{recommendation_1}}\n2. {{recommendation_2}}\n3. {{recommendation_3}}'
      }
    ],
    variables: [
      {
        name: 'total_tickets',
        label: '工单总数',
        type: 'number',
        source: 'metric'
      },
      {
        name: 'avg_response_time',
        label: '平均响应时间',
        type: 'decimal',
        source: 'metric',
        format: '0.1'
      },
      {
        name: 'satisfaction_score',
        label: '满意度评分',
        type: 'decimal',
        source: 'metric',
        format: '0.1'
      }
    ],
    defaultFilters: [
      {
        field: 'date_range',
        value: 'last_month'
      }
    ],
    usageCount: 24,
    isPublic: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-10T15:30:00Z',
    createdBy: {
      id: 'admin-1',
      name: '系统管理员'
    }
  },
  {
    id: 'template-2',
    name: '客户满意度分析模板',
    description: '专门用于分析客户满意度的报告模板',
    category: 'satisfaction',
    type: 'quarterly',
    sections: [
      {
        id: 'satisfaction_overview',
        title: '满意度概览',
        type: 'kpi_grid',
        order: 1,
        required: true,
        metrics: ['overall_satisfaction', 'response_rate', 'nps_score']
      },
      {
        id: 'trend_analysis',
        title: '趋势分析',
        type: 'chart',
        order: 2,
        required: true,
        chartTypes: ['line']
      },
      {
        id: 'category_breakdown',
        title: '分类分析',
        type: 'chart',
        order: 3,
        required: true,
        chartTypes: ['bar', 'pie']
      }
    ],
    usageCount: 8,
    isPublic: true,
    createdAt: '2024-01-05T10:00:00Z'
  }
];

export const mockScheduledReports: ScheduledReport[] = [
  {
    id: 'scheduled-1',
    name: '每日运营简报',
    description: '每天早上8点发送前一天的运营数据摘要',
    templateId: 'template-1',
    template: mockReportTemplates[0],
    schedule: {
      frequency: 'daily',
      time: '08:00',
      timezone: 'Asia/Shanghai',
      weekdays: [1, 2, 3, 4, 5], // 周一到周五
      enabled: true
    },
    recipients: [
      {
        id: 'manager-1',
        name: '运营经理',
        email: 'operations@company.com',
        type: 'internal'
      },
      {
        id: 'ceo',
        name: 'CEO',
        email: 'ceo@company.com',
        type: 'executive'
      }
    ],
    filters: [
      {
        field: 'date_range',
        value: 'yesterday'
      }
    ],
    format: 'pdf',
    deliveryMethod: 'email',
    status: 'active',
    lastRun: '2024-01-15T08:00:00Z',
    nextRun: '2024-01-16T08:00:00Z',
    runCount: 15,
    successCount: 14,
    failureCount: 1,
    createdAt: '2024-01-01T09:00:00Z',
    createdBy: {
      id: 'admin-1',
      name: '系统管理员'
    }
  },
  {
    id: 'scheduled-2',
    name: '月度客户满意度报告',
    description: '每月1号发送上月客户满意度分析报告',
    templateId: 'template-2',
    template: mockReportTemplates[1],
    schedule: {
      frequency: 'monthly',
      dayOfMonth: 1,
      time: '09:00',
      timezone: 'Asia/Shanghai',
      enabled: true
    },
    recipients: [
      {
        id: 'cs-manager',
        name: '客服经理',
        email: 'cs-manager@company.com',
        type: 'internal'
      },
      {
        id: 'quality-team',
        name: '质量团队',
        email: 'quality@company.com',
        type: 'internal'
      }
    ],
    filters: [
      {
        field: 'date_range',
        value: 'last_month'
      }
    ],
    format: 'excel',
    deliveryMethod: 'email',
    status: 'active',
    lastRun: '2024-01-01T09:00:00Z',
    nextRun: '2024-02-01T09:00:00Z',
    runCount: 1,
    successCount: 1,
    failureCount: 0,
    createdAt: '2023-12-01T10:00:00Z'
  }
];