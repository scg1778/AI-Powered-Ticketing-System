export interface KPIMetric {
  id: string;
  name: string;
  value: number;
  unit: string;
  trend: 'up' | 'down' | 'flat';
  trendValue: number;
  target?: number;
  color: string;
  description: string;
}

export interface ChartDataPoint {
  date: string;
  value: number;
  label?: string;
}

export interface TrendChart {
  id: string;
  title: string;
  type: 'line' | 'bar' | 'area' | 'pie';
  data: ChartDataPoint[];
  xAxis: string;
  yAxis: string;
  color?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  avatar?: string;
  role: string;
  ticketCount: number;
  responseTime: number;
  resolutionRate: number;
  satisfactionScore: number;
  efficiency: number;
  rank: number;
}

export interface AIEfficiencyMetric {
  id: string;
  scenario: string;
  adoptionRate: number;
  accuracyRate: number;
  timesSaved: number;
  tokenCost: number;
  trend: 'up' | 'down' | 'flat';
}

export interface SystemHealth {
  id: string;
  component: string;
  status: 'healthy' | 'warning' | 'error';
  uptime: number;
  responseTime: number;
  errorRate: number;
  lastCheckedAt: string;
}

export interface Alert {
  id: string;
  level: 'info' | 'warning' | 'error' | 'critical';
  title: string;
  message: string;
  component: string;
  triggeredAt: string;
  acknowledgedAt?: string;
  resolvedAt?: string;
}

export interface AnalyticsFilters {
  timeRange: {
    start: string;
    end: string;
    preset?: 'today' | '7days' | '30days' | '90days' | 'custom';
  };
  channels?: string[];
  teams?: string[];
  agents?: string[];
}

export interface DashboardConfig {
  layout: {
    kpiCards: boolean;
    trendCharts: boolean;
    teamRank: boolean;
    aiEfficiency: boolean;
    realtimeMonitor: boolean;
  };
  refreshInterval: number;
  autoRefresh: boolean;
}