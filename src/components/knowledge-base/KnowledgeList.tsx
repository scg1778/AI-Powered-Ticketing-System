import React, { useState } from 'react';
import { 
  Table, 
  Button, 
  Space, 
  Tag, 
  Avatar, 
  Progress,
  Dropdown,
  MenuProps,
  Typography,
  Tooltip,
  Rate
} from 'antd';
import { 
  EditOutlined, 
  EyeOutlined, 
  MoreOutlined,
  UserOutlined,
  ClockCircleOutlined,
  EyeInvisibleOutlined
} from '@ant-design/icons';
import type { KnowledgeItem } from '../../types/knowledge';
import { mockKnowledgeItems } from '../../mocks/knowledge-data';

const { Text } = Typography;

const KnowledgeList: React.FC = () => {
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const statusColors = {
    draft: 'orange',
    published: 'green',
    archived: 'default'
  } as const;

  const statusLabels = {
    draft: '草稿',
    published: '已发布', 
    archived: '已归档'
  } as const;

  const actionMenuItems = (record: KnowledgeItem): MenuProps['items'] => [
    {
      key: 'view',
      icon: <EyeOutlined />,
      label: '查看',
    },
    {
      key: 'edit',
      icon: <EditOutlined />,
      label: '编辑',
    },
    {
      key: 'duplicate',
      label: '复制',
    },
    {
      type: 'divider',
    },
    {
      key: 'archive',
      icon: <EyeInvisibleOutlined />,
      label: record.status === 'archived' ? '取消归档' : '归档',
      disabled: record.status === 'draft',
    },
  ];

  const columns = [
    {
      title: '标题',
      dataIndex: 'title',
      key: 'title',
      ellipsis: true,
      render: (title: string, record: KnowledgeItem) => (
        <div>
          <Button type="link" style={{ padding: 0, fontWeight: 500 }}>
            {title}
          </Button>
          <div style={{ fontSize: '12px', color: '#666', marginTop: '2px' }}>
            ID: {record.id}
          </div>
        </div>
      ),
    },
    {
      title: '分类',
      dataIndex: 'category',
      key: 'category',
      width: 120,
      render: (category: KnowledgeItem['category']) => (
        <Tag color="blue" style={{ fontSize: '12px' }}>
          {category.name}
        </Tag>
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 80,
      render: (status: KnowledgeItem['status']) => (
        <Tag color={statusColors[status]}>
          {statusLabels[status]}
        </Tag>
      ),
    },
    {
      title: '渠道',
      dataIndex: 'channels',
      key: 'channels',
      width: 120,
      render: (channels: KnowledgeItem['channels']) => (
        <div>
          {channels.slice(0, 2).map(channel => (
            <Tag key={channel} style={{ fontSize: '11px', marginBottom: '2px' }}>
              {channel.toUpperCase()}
            </Tag>
          ))}
          {channels.length > 2 && (
            <Tooltip title={channels.slice(2).join(', ')}>
              <Tag style={{ fontSize: '11px' }}>
                +{channels.length - 2}
              </Tag>
            </Tooltip>
          )}
        </div>
      ),
    },
    {
      title: '生效时间',
      dataIndex: 'effectiveAt',
      key: 'effectiveAt',
      width: 140,
      render: (effectiveAt: string) => (
        <div style={{ fontSize: '12px' }}>
          <ClockCircleOutlined style={{ marginRight: '4px', color: '#666' }} />
          {new Date(effectiveAt).toLocaleDateString()}
        </div>
      ),
    },
    {
      title: '点击率',
      dataIndex: 'clickRate',
      key: 'clickRate',
      width: 100,
      render: (clickRate: number) => (
        <Progress 
          type="circle" 
          percent={Math.round(clickRate * 100)} 
          size={40}
          format={(percent) => `${percent}%`}
        />
      ),
    },
    {
      title: '有用率',
      dataIndex: 'helpfulRate',
      key: 'helpfulRate',
      width: 120,
      render: (helpfulRate: number, record: KnowledgeItem) => (
        <div>
          <Rate 
            disabled 
            allowHalf 
            value={helpfulRate * 5} 
            style={{ fontSize: '12px' }} 
          />
          <div style={{ fontSize: '11px', color: '#666' }}>
            {record.helpfulCount}/{record.helpfulCount + record.unhelpfulCount}
          </div>
        </div>
      ),
    },
    {
      title: '作者',
      dataIndex: 'author',
      key: 'author',
      width: 100,
      render: (author: KnowledgeItem['author']) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Avatar size="small" src={author.avatar} icon={<UserOutlined />} />
          <Text style={{ fontSize: '12px' }}>{author.name}</Text>
        </div>
      ),
    },
    {
      title: '更新时间',
      dataIndex: 'updatedAt',
      key: 'updatedAt',
      width: 140,
      sorter: true,
      render: (updatedAt: string) => (
        <Text style={{ fontSize: '12px' }}>
          {new Date(updatedAt).toLocaleString()}
        </Text>
      ),
    },
    {
      title: '操作',
      key: 'actions',
      width: 120,
      render: (_: unknown, record: KnowledgeItem) => (
        <Space size="small">
          <Button 
            type="text" 
            size="small" 
            icon={<EyeOutlined />}
            title="查看"
          />
          <Button 
            type="text" 
            size="small" 
            icon={<EditOutlined />}
            title="编辑"
          />
          <Dropdown 
            menu={{ items: actionMenuItems(record) }}
            trigger={['click']}
          >
            <Button type="text" size="small" icon={<MoreOutlined />} />
          </Dropdown>
        </Space>
      ),
    },
  ];

  const rowSelection = {
    selectedRowKeys,
    onChange: setSelectedRowKeys,
  };

  return (
    <div>
      <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between' }}>
        <Space>
          <Text type="secondary">
            共 {mockKnowledgeItems.length} 条知识
          </Text>
          {selectedRowKeys.length > 0 && (
            <>
              <Text type="secondary">
                已选择 {selectedRowKeys.length} 条
              </Text>
              <Button size="small">批量编辑</Button>
              <Button size="small">批量归档</Button>
            </>
          )}
        </Space>
      </div>

      <Table
        dataSource={mockKnowledgeItems}
        columns={columns}
        rowKey="id"
        size="small"
        rowSelection={rowSelection}
        pagination={{
          size: 'small',
          showSizeChanger: true,
          showQuickJumper: true,
          total: mockKnowledgeItems.length,
          showTotal: (total, range) => 
            `第 ${range[0]}-${range[1]} 条/共 ${total} 条`,
        }}
        scroll={{ x: 1200, y: 500 }}
      />
    </div>
  );
};

export default KnowledgeList;