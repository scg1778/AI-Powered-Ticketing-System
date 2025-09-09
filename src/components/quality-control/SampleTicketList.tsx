import React, { useState } from 'react';
import { 
  Card, 
  List, 
  Button, 
  Space, 
  Tag, 
  Input,
  Select,
  DatePicker,
  Badge,
  Avatar,
  Typography,
  Tabs,
  Alert,
  Tooltip
} from 'antd';
import { 
  SearchOutlined,
  FilterOutlined,
  ReloadOutlined,
  EyeOutlined,
  ClockCircleOutlined,
  UserOutlined,
  BarChartOutlined
} from '@ant-design/icons';
import type { QualityControl } from '../../types/quality-control';
import { mockQualityControls } from '../../mocks/quality-control-data';

const { Text } = Typography;
const { TabPane } = Tabs;
const { RangePicker } = DatePicker;

interface SampleTicketListProps {
  selectedTicketId: string | null;
  onSelectTicket: (ticketId: string) => void;
  onTabChange: (activeKey: string) => void;
  activeTab: string;
}

const SampleTicketList: React.FC<SampleTicketListProps> = ({
  selectedTicketId,
  onSelectTicket,
  onTabChange,
  activeTab
}) => {
  const [qcTickets, setQcTickets] = useState<QualityControl[]>(mockQualityControls);
  const [filters, setFilters] = useState({
    status: undefined as string | undefined,
    reviewer: undefined as string | undefined,
    grade: undefined as string | undefined,
    dateRange: undefined as [string, string] | undefined
  });

  const getStatusColor = (status: string) => {
    const colors = {
      pending: 'orange',
      in_review: 'blue',
      completed: 'green',
      disputed: 'red'
    };
    return colors[status as keyof typeof colors] || 'default';
  };

  const getGradeColor = (grade: string) => {
    const colors = {
      excellent: 'green',
      good: 'blue',
      satisfactory: 'orange',
      needs_improvement: 'red',
      unsatisfactory: 'red'
    };
    return colors[grade as keyof typeof colors] || 'default';
  };

  const getGradeText = (grade: string) => {
    const texts = {
      excellent: '优秀',
      good: '良好',
      satisfactory: '合格',
      needs_improvement: '待改进',
      unsatisfactory: '不合格'
    };
    return texts[grade as keyof typeof texts] || grade;
  };

  const renderQCItem = (qc: QualityControl) => (
    <List.Item
      key={qc.id}
      onClick={() => onSelectTicket(qc.id)}
      style={{
        cursor: 'pointer',
        backgroundColor: selectedTicketId === qc.id ? '#e6f7ff' : undefined,
        borderRadius: '6px',
        margin: '4px 0',
        padding: '12px'
      }}
    >
      <div style={{ width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
          <div>
            <Text strong style={{ fontSize: '14px' }}>
              {qc.ticket.subject}
            </Text>
            <div style={{ fontSize: '12px', color: '#666', marginTop: '2px' }}>
              {qc.ticketId} • {qc.ticket.channel.toUpperCase()}
            </div>
          </div>
          <Tag color={getStatusColor(qc.reviewStatus)}>
            {qc.reviewStatus === 'pending' && '待质检'}
            {qc.reviewStatus === 'in_review' && '质检中'}
            {qc.reviewStatus === 'completed' && '已完成'}
            {qc.reviewStatus === 'disputed' && '有异议'}
          </Tag>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px' }}>
          <div>
            <Space size="small">
              <UserOutlined />
              <Text type="secondary">{qc.ticket.agent}</Text>
              <Text type="secondary">→</Text>
              <Text type="secondary">{qc.ticket.customer}</Text>
            </Space>
          </div>
          
          {qc.reviewStatus === 'completed' && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Text style={{ fontSize: '14px', fontWeight: 'bold' }}>
                {qc.overallScore}
              </Text>
              <Tag color={getGradeColor(qc.overallGrade)}>
                {getGradeText(qc.overallGrade)}
              </Tag>
            </div>
          )}
        </div>

        <div style={{ marginTop: '8px', fontSize: '12px', color: '#999' }}>
          <Space split={<span>•</span>}>
            <span>抽样: {qc.samplingReason === 'random' ? '随机' : 
                      qc.samplingReason === 'rule_based' ? '规则' : 
                      qc.samplingReason === 'manual' ? '手动' : '投诉'}</span>
            {qc.reviewer && <span>质检员: {qc.reviewer.name}</span>}
            {qc.reviewedAt && (
              <span>
                <ClockCircleOutlined /> {new Date(qc.reviewedAt).toLocaleDateString()}
              </span>
            )}
          </Space>
        </div>
      </div>
    </List.Item>
  );

  return (
    <Card 
      title="质检工单" 
      size="small"
      extra={
        <Space>
          <Button 
            size="small" 
            icon={<ReloadOutlined />}
            onClick={() => console.log('刷新')}
          />
          <Button 
            size="small" 
            type={activeTab === 'reports' ? 'primary' : 'default'}
            icon={<BarChartOutlined />}
            onClick={() => onTabChange('reports')}
          >
            报表
          </Button>
        </Space>
      }
    >
      <div style={{ marginBottom: '12px' }}>
        <Space direction="vertical" style={{ width: '100%' }} size="small">
          <Input
            placeholder="搜索工单号或客户名称"
            prefix={<SearchOutlined />}
            size="small"
            allowClear
          />
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            <Select
              placeholder="质检状态"
              size="small"
              allowClear
              value={filters.status}
              onChange={(value) => setFilters(prev => ({ ...prev, status: value }))}
              options={[
                { label: '待质检', value: 'pending' },
                { label: '质检中', value: 'in_review' },
                { label: '已完成', value: 'completed' },
                { label: '有异议', value: 'disputed' }
              ]}
            />
            
            <Select
              placeholder="评分等级"
              size="small"
              allowClear
              value={filters.grade}
              onChange={(value) => setFilters(prev => ({ ...prev, grade: value }))}
              options={[
                { label: '优秀', value: 'excellent' },
                { label: '良好', value: 'good' },
                { label: '合格', value: 'satisfactory' },
                { label: '待改进', value: 'needs_improvement' },
                { label: '不合格', value: 'unsatisfactory' }
              ]}
            />
          </div>
          
          <RangePicker 
            size="small" 
            style={{ width: '100%' }}
            placeholder={['开始日期', '结束日期']}
          />
        </Space>
      </div>

      <div style={{ marginBottom: '8px', fontSize: '12px', color: '#666' }}>
        共找到 {qcTickets.length} 个质检工单
      </div>

      <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
        <List
          dataSource={qcTickets}
          renderItem={renderQCItem}
          size="small"
          split={false}
        />
      </div>

      <div style={{ marginTop: '12px', padding: '8px', background: '#f5f5f5', borderRadius: '4px' }}>
        <div style={{ fontSize: '12px', color: '#666', marginBottom: '4px' }}>
          抽样说明
        </div>
        <div style={{ fontSize: '11px', color: '#999', lineHeight: 1.4 }}>
          • 随机抽样: 每日自动随机选择<br/>
          • 规则抽样: 根据预设条件抽取<br/>
          • 手动抽样: 管理员指定<br/>
          • 投诉触发: 客户投诉自动质检
        </div>
      </div>
    </Card>
  );
};

export default SampleTicketList;