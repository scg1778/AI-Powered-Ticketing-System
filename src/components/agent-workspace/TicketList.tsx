import React, { useState } from 'react';
import { 
  Card, 
  Table, 
  Button, 
  Space, 
  Tag, 
  Avatar, 
  Tooltip, 
  Progress,
  Switch,
  Dropdown,
  MenuProps,
  TableProps
} from 'antd';
import { 
  AppstoreOutlined, 
  BarsOutlined, 
  MoreOutlined,
  ClockCircleOutlined
} from '@ant-design/icons';
import type { Ticket } from '../../types/agent';
import { mockTickets } from '../../mocks/agent-data';

const TicketList: React.FC = () => {
  const [viewMode, setViewMode] = useState<'table' | 'card'>('table');
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const priorityColors = {
    low: 'default',
    normal: 'blue',
    high: 'orange', 
    urgent: 'red'
  } as const;

  const statusColors = {
    new: 'volcano',
    open: 'green',
    pending: 'gold',
    resolved: 'cyan',
    closed: 'default'
  } as const;

  const batchActions: MenuProps['items'] = [
    {
      key: 'assign',
      label: '批量分配',
    },
    {
      key: 'status',
      label: '批量改状态',
    },
    {
      key: 'tags',
      label: '批量加标签',
    },
  ];

  const getSLAProgress = (deadline: string | undefined) => {
    if (!deadline) return { percent: 100, status: 'success' as const };
    
    const now = new Date().getTime();
    const deadlineTime = new Date(deadline).getTime();
    const timeLeft = deadlineTime - now;
    const totalTime = 8 * 60 * 60 * 1000; // 8小时
    const percent = Math.max(0, Math.min(100, (timeLeft / totalTime) * 100));
    
    let status: 'success' | 'exception' | 'active' = 'success';
    if (percent < 20) status = 'exception';
    else if (percent < 50) status = 'active';
    
    return { percent: Math.round(percent), status };
  };

  const columns: TableProps<Ticket>['columns'] = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 120,
      render: (id: string) => (
        <Button type="link" style={{ padding: 0 }}>
          {id}
        </Button>
      ),
    },
    {
      title: '客户',
      dataIndex: 'customer',
      key: 'customer',
      render: (customer: Ticket['customer']) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Avatar size="small">{customer.name[0]}</Avatar>
          <div>
            <div style={{ fontSize: '13px', fontWeight: 500 }}>{customer.name}</div>
            <div style={{ fontSize: '12px', color: '#666' }}>
              <Tag color={customer.level === 'vip' ? 'gold' : 'default'}>
                {customer.level.toUpperCase()}
              </Tag>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: '主题',
      dataIndex: 'subject',
      key: 'subject',
      ellipsis: true,
      render: (subject: string, record: Ticket) => (
        <Tooltip title={record.content}>
          <div style={{ fontWeight: 500 }}>{subject}</div>
        </Tooltip>
      ),
    },
    {
      title: '优先级',
      dataIndex: 'priority',
      key: 'priority',
      width: 80,
      render: (priority: Ticket['priority']) => (
        <Tag color={priorityColors[priority]}>
          {priority.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: Ticket['status']) => (
        <Tag color={statusColors[status]}>
          {status.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: 'SLA',
      key: 'sla',
      width: 120,
      render: (_, record: Ticket) => {
        const sla = getSLAProgress(record.slaDeadline);
        return (
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Progress 
              size="small" 
              percent={sla.percent} 
              status={sla.status}
              showInfo={false}
              style={{ flex: 1, minWidth: '60px' }}
            />
            <ClockCircleOutlined 
              style={{ 
                color: sla.status === 'exception' ? '#ff4d4f' : '#666',
                fontSize: '12px'
              }} 
            />
          </div>
        );
      },
    },
    {
      title: '分配给',
      dataIndex: 'assignee',
      key: 'assignee',
      width: 100,
      render: (assignee: Ticket['assignee']) => (
        assignee ? (
          <Avatar size="small" src={assignee.avatar}>
            {assignee.name[0]}
          </Avatar>
        ) : (
          <Button size="small" type="dashed">分配</Button>
        )
      ),
    },
    {
      title: '操作',
      key: 'actions',
      width: 60,
      render: () => (
        <Button type="text" size="small" icon={<MoreOutlined />} />
      ),
    },
  ];

  const rowSelection = {
    selectedRowKeys,
    onChange: setSelectedRowKeys,
  };

  return (
    <Card 
      title="工单列表"
      extra={
        <Space>
          <Button
            type={viewMode === 'table' ? 'primary' : 'default'}
            size="small"
            icon={<BarsOutlined />}
            onClick={() => setViewMode('table')}
          />
          <Button
            type={viewMode === 'card' ? 'primary' : 'default'}
            size="small"
            icon={<AppstoreOutlined />}
            onClick={() => setViewMode('card')}
          />
        </Space>
      }
    >
      <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between' }}>
        <Space>
          <span style={{ fontSize: '14px', color: '#666' }}>
            共 {mockTickets.length} 个工单
          </span>
          {selectedRowKeys.length > 0 && (
            <>
              <span style={{ fontSize: '14px', color: '#666' }}>
                已选择 {selectedRowKeys.length} 个
              </span>
              <Dropdown menu={{ items: batchActions }}>
                <Button size="small">批量操作</Button>
              </Dropdown>
            </>
          )}
        </Space>
        
        <Space>
          <span style={{ fontSize: '12px', color: '#666' }}>自动刷新</span>
          <Switch size="small" />
        </Space>
      </div>

      <Table
        dataSource={mockTickets}
        columns={columns}
        rowKey="id"
        size="small"
        pagination={{
          size: 'small',
          showSizeChanger: true,
          showQuickJumper: true,
          total: mockTickets.length,
          showTotal: (total, range) => 
            `第 ${range[0]}-${range[1]} 条/共 ${total} 条`,
        }}
        rowSelection={rowSelection}
        scroll={{ y: 400 }}
      />
    </Card>
  );
};

export default TicketList;