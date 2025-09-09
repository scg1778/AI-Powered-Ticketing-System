import { KPIMetric, TrendChart, TeamMember, AIEfficiencyMetric, SystemHealth, Alert } from '../types/analytics';

export const mockKPIMetrics: KPIMetric[] = [
  {
    id: 'kpi-1',
    name: '工单总量',
    value: 1247,
    unit: '个',
    trend: 'up',
    trendValue: 12.5,
    target: 1200,
    color: '#1890ff',
    description: '本月处理工单总数'
  },
  {
    id: 'kpi-2',
    name: '首次响应时间',
    value: 3.2,
    unit: '分钟',
    trend: 'down',
    trendValue: -8.3,
    target: 5,
    color: '#52c41a',
    description: '平均首次响应时间'
  },
  {
    id: 'kpi-3',
    name: '平均处理时长',
    value: 24.6,
    unit: '分钟',
    trend: 'down',
    trendValue: -5.2,
    target: 30,
    color: '#faad14',
    description: '从创建到解决的平均时长'
  },
  {
    id: 'kpi-4',
    name: '首次解决率',
    value: 87.3,
    unit: '%',
    trend: 'up',
    trendValue: 3.1,
    target: 85,
    color: '#722ed1',
    description: '首次接触即解决问题的比率'
  },
  {
    id: 'kpi-5',
    name: '客户满意度',
    value: 4.6,
    unit: '分',
    trend: 'up',
    trendValue: 2.8,
    target: 4.5,
    color: '#eb2f96',
    description: '客户评价平均分数'
  },
  {
    id: 'kpi-6',
    name: 'AI自动化率',
    value: 42.1,
    unit: '%',
    trend: 'up',
    trendValue: 15.7,
    target: 40,
    color: '#13c2c2',
    description: 'AI辅助或自动处理的工单比例'
  }
];

export const mockTrendCharts: TrendChart[] = [
  {
    id: 'trend-1',
    title: '工单量趋势',
    type: 'line',
    data: [
      { date: '01-01', value: 45 },
      { date: '01-02', value: 52 },
      { date: '01-03', value: 38 },
      { date: '01-04', value: 67 },
      { date: '01-05', value: 73 },
      { date: '01-06', value: 59 },
      { date: '01-07', value: 84 }
    ],
    xAxis: '日期',
    yAxis: '工单数量',
    color: '#1890ff'
  },
  {
    id: 'trend-2',
    title: '响应时间趋势',
    type: 'area',
    data: [
      { date: '01-01', value: 4.2 },
      { date: '01-02', value: 3.8 },
      { date: '01-03', value: 3.1 },
      { date: '01-04', value: 2.9 },
      { date: '01-05', value: 3.4 },
      { date: '01-06', value: 2.7 },
      { date: '01-07', value: 3.2 }
    ],
    xAxis: '日期',
    yAxis: '响应时间(分钟)',
    color: '#52c41a'
  }
];

export const mockTeamMembers: TeamMember[] = [
  {
    id: '1',
    name: '张小明',
    avatar: '/avatars/zhang.jpg',
    role: '高级客服',
    ticketCount: 156,
    responseTime: 2.1,
    resolutionRate: 94.2,
    satisfactionScore: 4.8,
    efficiency: 98.5,
    rank: 1
  },
  {
    id: '2',
    name: '李小红',
    avatar: '/avatars/li.jpg',
    role: '客服专员',
    ticketCount: 142,
    responseTime: 2.8,
    resolutionRate: 91.5,
    satisfactionScore: 4.6,
    efficiency: 92.3,
    rank: 2
  },
  {
    id: '3',
    name: '王大力',
    avatar: '/avatars/wang.jpg',
    role: '技术支持',
    ticketCount: 98,
    responseTime: 3.2,
    resolutionRate: 96.8,
    satisfactionScore: 4.9,
    efficiency: 89.7,
    rank: 3
  }
];

export const mockAIEfficiencyMetrics: AIEfficiencyMetric[] = [
  {
    id: 'ai-1',
    scenario: '智能回复建议',
    adoptionRate: 78.3,
    accuracyRate: 91.2,
    timesSaved: 15.6,
    tokenCost: 12.4,
    trend: 'up'
  },
  {
    id: 'ai-2',
    scenario: '情感分析',
    adoptionRate: 92.1,
    accuracyRate: 87.9,
    timesSaved: 8.3,
    tokenCost: 6.8,
    trend: 'up'
  },
  {
    id: 'ai-3',
    scenario: '自动分类',
    adoptionRate: 95.7,
    accuracyRate: 94.5,
    timesSaved: 12.1,
    tokenCost: 4.2,
    trend: 'flat'
  }
];

export const mockSystemHealth: SystemHealth[] = [
  {
    id: 'sys-1',
    component: 'API服务',
    status: 'healthy',
    uptime: 99.9,
    responseTime: 145,
    errorRate: 0.1,
    lastCheckedAt: '2024-01-15T12:00:00Z'
  },
  {
    id: 'sys-2',
    component: '数据库',
    status: 'healthy',
    uptime: 99.8,
    responseTime: 89,
    errorRate: 0.2,
    lastCheckedAt: '2024-01-15T12:00:00Z'
  },
  {
    id: 'sys-3',
    component: 'AI服务',
    status: 'warning',
    uptime: 98.5,
    responseTime: 2300,
    errorRate: 1.5,
    lastCheckedAt: '2024-01-15T12:00:00Z'
  }
];

export const mockAlerts: Alert[] = [
  {
    id: 'alert-1',
    level: 'warning',
    title: 'AI服务响应时间过长',
    message: 'AI服务平均响应时间超过2秒，建议检查负载均衡配置',
    component: 'AI服务',
    triggeredAt: '2024-01-15T11:45:00Z'
  },
  {
    id: 'alert-2',
    level: 'info',
    title: '工单量激增',
    message: '当前小时工单量比平时高出30%，请关注处理队列',
    component: '工单系统',
    triggeredAt: '2024-01-15T11:30:00Z',
    acknowledgedAt: '2024-01-15T11:32:00Z'
  }
];