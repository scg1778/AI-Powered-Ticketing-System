import React from 'react';
import { Layout, Card, Select, Checkbox, Button, Statistic, Progress, Space } from 'antd';
import { 
  PlusOutlined, 
  BookOutlined, 
  DashboardOutlined,
  ClockCircleOutlined,
  ExclamationCircleOutlined
} from '@ant-design/icons';
import { mockTicketStats } from '../../mocks/agent-data';

const { Sider } = Layout;

const Sidebar: React.FC = () => {
  const statusOptions = [
    { label: '新建', value: 'new' },
    { label: '处理中', value: 'open' },
    { label: '等待回复', value: 'pending' },
    { label: '已解决', value: 'resolved' },
    { label: '已关闭', value: 'closed' },
  ];

  const priorityOptions = [
    { label: '低', value: 'low' },
    { label: '普通', value: 'normal' },
    { label: '高', value: 'high' },
    { label: '紧急', value: 'urgent' },
  ];

  return (
    <Sider 
      width={300} 
      theme="light" 
      style={{ 
        borderRight: '1px solid #f0f0f0',
        padding: '16px'
      }}
    >
      <Space direction="vertical" style={{ width: '100%' }} size="middle">
        <Card size="small" title="快捷操作">
          <Space direction="vertical" style={{ width: '100%' }}>
            <Button 
              type="primary" 
              icon={<PlusOutlined />} 
              style={{ width: '100%' }}
            >
              新建工单
            </Button>
            <Button 
              icon={<BookOutlined />} 
              style={{ width: '100%' }}
            >
              知识库
            </Button>
            <Button 
              icon={<DashboardOutlined />} 
              style={{ width: '100%' }}
            >
              个人看板
            </Button>
          </Space>
        </Card>

        <Card size="small" title="队列筛选">
          <Space direction="vertical" style={{ width: '100%' }} size="small">
            <div>
              <label style={{ fontSize: '12px', color: '#666' }}>状态</label>
              <Checkbox.Group
                options={statusOptions}
                style={{ marginTop: '4px' }}
              />
            </div>
            
            <div>
              <label style={{ fontSize: '12px', color: '#666' }}>优先级</label>
              <Checkbox.Group
                options={priorityOptions}
                style={{ marginTop: '4px' }}
              />
            </div>
            
            <div>
              <label style={{ fontSize: '12px', color: '#666' }}>标签</label>
              <Select
                mode="multiple"
                style={{ width: '100%', marginTop: '4px' }}
                placeholder="选择标签"
                options={[
                  { label: '登录问题', value: '登录问题' },
                  { label: '功能咨询', value: '功能咨询' },
                  { label: '账单问题', value: '账单问题' },
                ]}
              />
            </div>
          </Space>
        </Card>

        <Card size="small" title="实时统计">
          <Space direction="vertical" style={{ width: '100%' }} size="small">
            <Statistic 
              title="总计" 
              value={mockTicketStats.total}
              valueStyle={{ fontSize: '20px' }}
            />
            
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <Statistic 
                title="新建" 
                value={mockTicketStats.new} 
                valueStyle={{ fontSize: '14px', color: '#1890ff' }}
              />
              <Statistic 
                title="处理中" 
                value={mockTicketStats.open}
                valueStyle={{ fontSize: '14px', color: '#52c41a' }}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <Statistic 
                title="等待" 
                value={mockTicketStats.pending}
                valueStyle={{ fontSize: '14px', color: '#faad14' }}
              />
              <Statistic 
                title="超时" 
                value={mockTicketStats.overdue}
                valueStyle={{ fontSize: '14px', color: '#ff4d4f' }}
                prefix={<ExclamationCircleOutlined />}
              />
            </div>

            <div style={{ marginTop: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <ClockCircleOutlined style={{ color: '#666' }} />
                <span style={{ fontSize: '12px', color: '#666' }}>SLA 达标率</span>
              </div>
              <Progress 
                percent={87} 
                size="small" 
                strokeColor="#52c41a"
                format={(percent) => `${percent}%`}
              />
            </div>
          </Space>
        </Card>
      </Space>
    </Sider>
  );
};

export default Sidebar;