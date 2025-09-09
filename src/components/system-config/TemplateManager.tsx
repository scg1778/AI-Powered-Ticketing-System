import React, { useState } from 'react';
import { 
  Card, 
  Table, 
  Button, 
  Space, 
  Tag, 
  Modal, 
  Form, 
  Input,
  Select,
  Switch,
  Tabs,
  Typography,
  Rate,
  Divider,
  TreeSelect,
  Alert
} from 'antd';
import { 
  PlusOutlined, 
  EditOutlined, 
  DeleteOutlined,
  EyeOutlined,
  CopyOutlined,
  HistoryOutlined,
  ThunderboltOutlined
} from '@ant-design/icons';
import ReactQuill from 'react-quill';
import type { MessageTemplate } from '../../types/system-config';
import { mockMessageTemplates } from '../../mocks/system-config-data';

const { TabPane } = Tabs;
const { Text, Title } = Typography;
const { TextArea } = Input;

const TemplateManager: React.FC = () => {
  const [templates, setTemplates] = useState<MessageTemplate[]>(mockMessageTemplates);
  const [editingTemplate, setEditingTemplate] = useState<MessageTemplate | null>(null);
  const [previewModalVisible, setPreviewModalVisible] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<MessageTemplate | null>(null);

  const columns = [
    {
      title: '模板名称',
      dataIndex: 'name',
      key: 'name',
      render: (name: string, record: MessageTemplate) => (
        <div>
          <div style={{ fontWeight: 500 }}>{name}</div>
          <Text type="secondary" style={{ fontSize: '12px' }}>
            {record.category} • 版本 {record.versions[0]?.version || '1.0'}
          </Text>
        </div>
      ),
    },
    {
      title: '适用渠道',
      dataIndex: 'channels',
      key: 'channels',
      render: (channels: string[]) => (
        <Space wrap>
          {channels.map(channel => (
            <Tag key={channel} color="blue">
              {channel.toUpperCase()}
            </Tag>
          ))}
        </Space>
      ),
    },
    {
      title: '标签',
      dataIndex: 'tags',
      key: 'tags',
      render: (tags: string[]) => (
        <Space wrap>
          {tags.slice(0, 3).map(tag => (
            <Tag key={tag}>{tag}</Tag>
          ))}
          {tags.length > 3 && (
            <Text type="secondary">+{tags.length - 3}</Text>
          )}
        </Space>
      ),
    },
    {
      title: '使用情况',
      dataIndex: 'usage',
      key: 'usage',
      render: (usage: MessageTemplate['usage']) => (
        <div style={{ fontSize: '12px' }}>
          <div>使用次数: {usage.totalUsed}</div>
          <div>
            <Rate 
              disabled 
              value={usage.avgRating} 
              style={{ fontSize: '12px' }} 
            />
            <Text type="secondary"> ({usage.avgRating})</Text>
          </div>
        </div>
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: MessageTemplate['status']) => {
        const statusConfig = {
          active: { color: 'green', text: '启用中' },
          draft: { color: 'orange', text: '草稿' },
          archived: { color: 'default', text: '已归档' }
        };
        const config = statusConfig[status];
        return <Tag color={config.color}>{config.text}</Tag>;
      },
    },
    {
      title: '操作',
      key: 'operations',
      width: 180,
      render: (_: unknown, record: MessageTemplate) => (
        <Space size="small">
          <Button 
            type="text" 
            size="small" 
            icon={<EyeOutlined />}
            onClick={() => handlePreview(record)}
          />
          <Button 
            type="text" 
            size="small" 
            icon={<CopyOutlined />}
            onClick={() => handleCopy(record)}
          />
          <Button 
            type="text" 
            size="small" 
            icon={<HistoryOutlined />}
            onClick={() => handleViewHistory(record)}
          />
          <Button 
            type="text" 
            size="small" 
            icon={<EditOutlined />}
            onClick={() => setEditingTemplate(record)}
          />
          <Button 
            type="text" 
            size="small" 
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record.id)}
          />
        </Space>
      ),
    },
  ];

  const handlePreview = (template: MessageTemplate) => {
    setSelectedTemplate(template);
    setPreviewModalVisible(true);
  };

  const handleCopy = (template: MessageTemplate) => {
    const newTemplate = {
      ...template,
      id: `${template.id}-copy`,
      name: `${template.name} (副本)`,
      status: 'draft' as const,
      createdAt: new Date().toISOString(),
    };
    setTemplates(prev => [newTemplate, ...prev]);
  };

  const handleViewHistory = (template: MessageTemplate) => {
    console.log('查看历史版本:', template.versions);
  };

  const handleDelete = (templateId: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这个模板吗？此操作无法撤销。',
      onOk() {
        setTemplates(prev => prev.filter(t => t.id !== templateId));
      },
    });
  };

  const categories = [
    { label: '问候', value: '问候' },
    { label: '解答', value: '解答' },
    { label: '道歉', value: '道歉' },
    { label: '结束', value: '结束' },
    { label: '通知', value: '通知' },
  ];

  const PreviewModal = () => (
    <Modal
      title="模板预览"
      open={previewModalVisible}
      onCancel={() => setPreviewModalVisible(false)}
      footer={null}
      width={800}
    >
      {selectedTemplate && (
        <Tabs defaultActiveKey="preview">
          <TabPane tab="预览" key="preview">
            <div style={{ border: '1px solid #d9d9d9', borderRadius: '6px', padding: '16px' }}>
              {selectedTemplate.subject && (
                <div style={{ marginBottom: '12px' }}>
                  <Text strong>主题: </Text>
                  {selectedTemplate.subject}
                </div>
              )}
              <div style={{ 
                whiteSpace: 'pre-line',
                lineHeight: 1.6,
                fontSize: '14px'
              }}>
                {selectedTemplate.content}
              </div>
            </div>
            
            <Divider />
            
            <Title level={5}>变量说明</Title>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              {selectedTemplate.variables.map(variable => (
                <div key={variable.key} style={{ 
                  padding: '8px', 
                  background: '#f5f5f5', 
                  borderRadius: '4px',
                  fontSize: '12px'
                }}>
                  <Text code>{'{{' + variable.key + '}}'}</Text>
                  <div style={{ color: '#666' }}>{variable.label}</div>
                </div>
              ))}
            </div>
          </TabPane>
          
          <TabPane tab="使用数据" key="analytics">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
              <Card size="small">
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1890ff' }}>
                    {selectedTemplate.usage.totalUsed}
                  </div>
                  <div style={{ color: '#666' }}>总使用次数</div>
                </div>
              </Card>
              
              <Card size="small">
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#52c41a' }}>
                    {selectedTemplate.usage.avgRating}
                  </div>
                  <div style={{ color: '#666' }}>平均评分</div>
                </div>
              </Card>
              
              <Card size="small">
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#faad14' }}>
                    78%
                  </div>
                  <div style={{ color: '#666' }}>客户满意度</div>
                </div>
              </Card>
            </div>
          </TabPane>
        </Tabs>
      )}
    </Modal>
  );

  return (
    <div>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '16px' 
      }}>
        <div>
          <Title level={4} style={{ margin: 0 }}>消息模板管理</Title>
          <Text type="secondary">管理客服回复模板，提高服务效率</Text>
        </div>
        <Space>
          <Button icon={<ThunderboltOutlined />}>
            AI生成模板
          </Button>
          <Button type="primary" icon={<PlusOutlined />}>
            新建模板
          </Button>
        </Space>
      </div>

      <Card>
        <div style={{ marginBottom: '16px' }}>
          <Space>
            <Select
              placeholder="选择分类"
              style={{ width: 120 }}
              options={categories}
              allowClear
            />
            <Select
              placeholder="适用渠道"
              style={{ width: 120 }}
              mode="multiple"
              options={[
                { label: 'Email', value: 'email' },
                { label: 'Chat', value: 'chat' },
                { label: 'Phone', value: 'phone' },
                { label: 'SMS', value: 'sms' },
              ]}
            />
            <Select
              placeholder="状态"
              style={{ width: 100 }}
              options={[
                { label: '启用中', value: 'active' },
                { label: '草稿', value: 'draft' },
                { label: '已归档', value: 'archived' },
              ]}
            />
          </Space>
        </div>

        <Table
          columns={columns}
          dataSource={templates}
          rowKey="id"
          size="small"
          pagination={{
            size: 'small',
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => 
              `第 ${range[0]}-${range[1]} 条/共 ${total} 条`,
          }}
        />
      </Card>

      <PreviewModal />
    </div>
  );
};

export default TemplateManager;