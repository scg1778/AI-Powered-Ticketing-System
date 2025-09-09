import React, { useState } from 'react';
import { 
  Card, 
  Table, 
  Button, 
  Space, 
  Tag, 
  Switch, 
  Modal, 
  Form, 
  Input,
  Select,
  InputNumber,
  Tooltip,
  Typography,
  Divider,
  Alert
} from 'antd';
import { 
  PlusOutlined, 
  EditOutlined, 
  DeleteOutlined,
  PlayCircleOutlined,
  DragOutlined,
  InfoCircleOutlined,
  BugOutlined
} from '@ant-design/icons';
import type { RouteRule } from '../../types/system-config';
import { mockRouteRules } from '../../mocks/system-config-data';

const { Text, Title } = Typography;

const RouteRules: React.FC = () => {
  const [rules, setRules] = useState<RouteRule[]>(mockRouteRules);
  const [editingRule, setEditingRule] = useState<RouteRule | null>(null);
  const [testModalVisible, setTestModalVisible] = useState(false);
  const [selectedRule, setSelectedRule] = useState<RouteRule | null>(null);

  const columns = [
    {
      title: '排序',
      key: 'sort',
      width: 60,
      render: () => (
        <DragOutlined style={{ cursor: 'move', color: '#999' }} />
      ),
    },
    {
      title: '优先级',
      dataIndex: 'priority',
      key: 'priority',
      width: 80,
      render: (priority: number) => (
        <Tag color={priority <= 3 ? 'red' : priority <= 6 ? 'orange' : 'green'}>
          P{priority}
        </Tag>
      ),
    },
    {
      title: '规则名称',
      dataIndex: 'name',
      key: 'name',
      render: (name: string, record: RouteRule) => (
        <div>
          <div style={{ fontWeight: 500 }}>{name}</div>
          <Text type="secondary" style={{ fontSize: '12px' }}>
            {record.description}
          </Text>
        </div>
      ),
    },
    {
      title: '条件',
      dataIndex: 'conditions',
      key: 'conditions',
      render: (conditions: RouteRule['conditions']) => (
        <Space wrap>
          {conditions.map((condition, index) => (
            <Tag key={index} color="blue">
              {condition.field} {condition.operator} {
                Array.isArray(condition.value) 
                  ? condition.value.join(',') 
                  : condition.value
              }
            </Tag>
          ))}
        </Space>
      ),
    },
    {
      title: '动作',
      dataIndex: 'actions',
      key: 'actions',
      render: (actions: RouteRule['actions']) => (
        <Space wrap>
          {actions.map((action, index) => (
            <Tag key={index} color="green">
              {action.type}
            </Tag>
          ))}
        </Space>
      ),
    },
    {
      title: '测试结果',
      dataIndex: 'testResults',
      key: 'testResults',
      render: (testResults: RouteRule['testResults']) => (
        testResults ? (
          <div style={{ fontSize: '12px' }}>
            <div style={{ color: '#52c41a' }}>✓ {testResults.passed}</div>
            <div style={{ color: '#ff4d4f' }}>✗ {testResults.failed}</div>
          </div>
        ) : (
          <Text type="secondary">未测试</Text>
        )
      ),
    },
    {
      title: '状态',
      dataIndex: 'enabled',
      key: 'enabled',
      render: (enabled: boolean, record: RouteRule) => (
        <Switch 
          checked={enabled} 
          size="small"
          onChange={(checked) => handleToggleRule(record.id, checked)}
        />
      ),
    },
    {
      title: '操作',
      key: 'operations',
      width: 150,
      render: (_: unknown, record: RouteRule) => (
        <Space size="small">
          <Tooltip title="测试规则">
            <Button 
              type="text" 
              size="small" 
              icon={<PlayCircleOutlined />}
              onClick={() => handleTestRule(record)}
            />
          </Tooltip>
          <Tooltip title="编辑">
            <Button 
              type="text" 
              size="small" 
              icon={<EditOutlined />}
              onClick={() => setEditingRule(record)}
            />
          </Tooltip>
          <Tooltip title="删除">
            <Button 
              type="text" 
              size="small" 
              danger
              icon={<DeleteOutlined />}
              onClick={() => handleDeleteRule(record.id)}
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  const handleToggleRule = (ruleId: string, enabled: boolean) => {
    setRules(prev => prev.map(rule => 
      rule.id === ruleId ? { ...rule, enabled } : rule
    ));
  };

  const handleDeleteRule = (ruleId: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这个路由规则吗？',
      onOk() {
        setRules(prev => prev.filter(rule => rule.id !== ruleId));
      },
    });
  };

  const handleTestRule = (rule: RouteRule) => {
    setSelectedRule(rule);
    setTestModalVisible(true);
  };

  const TestRuleModal = () => (
    <Modal
      title="测试路由规则"
      open={testModalVisible}
      onCancel={() => setTestModalVisible(false)}
      footer={[
        <Button key="cancel" onClick={() => setTestModalVisible(false)}>
          取消
        </Button>,
        <Button key="test" type="primary" icon={<BugOutlined />}>
          执行测试
        </Button>,
      ]}
      width={600}
    >
      {selectedRule && (
        <div>
          <Alert
            message="规则测试"
            description={`正在测试规则: ${selectedRule.name}`}
            type="info"
            showIcon
            style={{ marginBottom: '16px' }}
          />
          
          <Title level={5}>测试条件</Title>
          <Form layout="vertical">
            <Form.Item label="工单内容">
              <Input.TextArea 
                rows={3} 
                placeholder="输入测试工单内容..."
              />
            </Form.Item>
            <Form.Item label="客户级别">
              <Select placeholder="选择客户级别">
                <Select.Option value="vip">VIP</Select.Option>
                <Select.Option value="regular">普通</Select.Option>
                <Select.Option value="new">新客户</Select.Option>
              </Select>
            </Form.Item>
            <Form.Item label="渠道">
              <Select placeholder="选择渠道">
                <Select.Option value="email">邮件</Select.Option>
                <Select.Option value="chat">在线聊天</Select.Option>
                <Select.Option value="phone">电话</Select.Option>
              </Select>
            </Form.Item>
          </Form>

          <Divider />

          <Title level={5}>预期结果</Title>
          <div style={{ background: '#f5f5f5', padding: '12px', borderRadius: '6px' }}>
            {selectedRule.actions.map((action, index) => (
              <div key={index} style={{ fontSize: '13px', marginBottom: '4px' }}>
                <Tag color="green">{action.type}</Tag>
                {JSON.stringify(action.parameters)}
              </div>
            ))}
          </div>
        </div>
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
          <Title level={4} style={{ margin: 0 }}>路由规则管理</Title>
          <Text type="secondary">配置工单自动分配和处理规则</Text>
        </div>
        <Button type="primary" icon={<PlusOutlined />}>
          新建规则
        </Button>
      </div>

      <Card>
        <div style={{ marginBottom: '16px' }}>
          <Alert
            message="规则执行顺序"
            description="路由规则按优先级从高到低执行，匹配第一个符合条件的规则后停止。可以拖拽调整顺序。"
            type="info"
            icon={<InfoCircleOutlined />}
            showIcon
          />
        </div>

        <Table
          columns={columns}
          dataSource={rules}
          rowKey="id"
          size="small"
          pagination={false}
          rowClassName={(record) => record.enabled ? '' : 'disabled-row'}
        />
      </Card>

      <TestRuleModal />

      <style>{`
        .disabled-row {
          opacity: 0.6;
          background-color: #fafafa;
        }
        .ant-table-tbody > tr:hover.disabled-row > td {
          background-color: #f5f5f5 !important;
        }
      `}</style>
    </div>
  );
};

export default RouteRules;