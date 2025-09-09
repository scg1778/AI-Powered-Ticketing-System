import React, { useState } from 'react';
import { 
  Card, 
  Table, 
  Button, 
  Space, 
  Tag, 
  Modal, 
  Form, 
  InputNumber,
  Tabs,
  Typography,
  Progress,
  Divider,
  Alert,
  Row,
  Col,
  Slider
} from 'antd';
import { 
  PlusOutlined, 
  EditOutlined,
  BugOutlined,
  SettingOutlined,
  DollarOutlined,
  SafetyCertificateOutlined,
  ThunderboltOutlined,
  RobotOutlined
} from '@ant-design/icons';
import type { AIModelConfig, PromptTemplate } from '../../types/system-config';
import { mockAIModels, mockPromptTemplates } from '../../mocks/system-config-data';

const { TabPane } = Tabs;
const { Text, Title } = Typography;

const ModelSettings: React.FC = () => {
  const [models, setModels] = useState<AIModelConfig[]>(mockAIModels);
  const [prompts, setPrompts] = useState<PromptTemplate[]>(mockPromptTemplates);
  const [editingModel, setEditingModel] = useState<AIModelConfig | null>(null);
  const [configModalVisible, setConfigModalVisible] = useState(false);

  const modelColumns = [
    {
      title: '模型信息',
      key: 'info',
      render: (_: unknown, record: AIModelConfig) => (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <RobotOutlined />
            <span style={{ fontWeight: 500 }}>{record.name}</span>
            <Tag color="blue">{record.provider}</Tag>
          </div>
          <Text type="secondary" style={{ fontSize: '12px' }}>
            {record.model} • 版本 {record.version}
          </Text>
        </div>
      ),
    },
    {
      title: '能力',
      dataIndex: 'capabilities',
      key: 'capabilities',
      render: (capabilities: string[]) => (
        <Space wrap>
          {capabilities.map(cap => (
            <Tag key={cap} color="green">{cap}</Tag>
          ))}
        </Space>
      ),
    },
    {
      title: '定价',
      key: 'pricing',
      render: (_: unknown, record: AIModelConfig) => (
        <div style={{ fontSize: '12px' }}>
          <div>输入: ${record.pricing.inputTokenCost}/1K tokens</div>
          <div>输出: ${record.pricing.outputTokenCost}/1K tokens</div>
        </div>
      ),
    },
    {
      title: '限制',
      key: 'limits',
      render: (_: unknown, record: AIModelConfig) => (
        <div style={{ fontSize: '12px' }}>
          <div>最大: {record.limits.maxTokens.toLocaleString()} tokens</div>
          <div>速率: {record.limits.rateLimit}/min</div>
          {record.limits.dailyQuota && (
            <div>日配额: {record.limits.dailyQuota.toLocaleString()}</div>
          )}
        </div>
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const statusConfig = {
          active: { color: 'green', text: '运行中' },
          maintenance: { color: 'orange', text: '维护中' },
          disabled: { color: 'red', text: '已禁用' }
        };
        const config = statusConfig[status as keyof typeof statusConfig];
        return <Tag color={config.color}>{config.text}</Tag>;
      },
    },
    {
      title: '操作',
      key: 'operations',
      render: (_: unknown, record: AIModelConfig) => (
        <Space size="small">
          <Button 
            type="text" 
            size="small" 
            icon={<SettingOutlined />}
            onClick={() => handleConfigModel(record)}
          />
          <Button 
            type="text" 
            size="small" 
            icon={<BugOutlined />}
            onClick={() => handleTestModel(record)}
          />
          <Button 
            type="text" 
            size="small" 
            icon={<EditOutlined />}
            onClick={() => setEditingModel(record)}
          />
        </Space>
      ),
    },
  ];

  const promptColumns = [
    {
      title: 'Prompt名称',
      dataIndex: 'name',
      key: 'name',
      render: (name: string, record: PromptTemplate) => (
        <div>
          <div style={{ fontWeight: 500 }}>{name}</div>
          <Text type="secondary" style={{ fontSize: '12px' }}>
            {record.purpose} • 版本 {record.version}
          </Text>
        </div>
      ),
    },
    {
      title: '关联模型',
      dataIndex: 'modelId',
      key: 'modelId',
      render: (modelId: string) => {
        const model = models.find(m => m.id === modelId);
        return model ? <Tag color="blue">{model.name}</Tag> : <Text type="secondary">未关联</Text>;
      },
    },
    {
      title: '性能指标',
      key: 'performance',
      render: (_: unknown, record: PromptTemplate) => (
        <div style={{ fontSize: '12px' }}>
          <div>准确率: {Math.round(record.performance.accuracy * 100)}%</div>
          <div>成功率: {Math.round(record.performance.successRate * 100)}%</div>
          <div>响应时间: {record.performance.avgResponseTime}s</div>
        </div>
      ),
    },
    {
      title: '使用次数',
      dataIndex: 'performance',
      key: 'usage',
      render: (performance: PromptTemplate['performance']) => (
        <Text>{performance.totalUsage.toLocaleString()}</Text>
      ),
    },
    {
      title: '测试状态',
      dataIndex: 'testCases',
      key: 'testStatus',
      render: (testCases: PromptTemplate['testCases']) => {
        const passed = testCases.filter(t => t.passed).length;
        const total = testCases.length;
        const percentage = total > 0 ? Math.round((passed / total) * 100) : 0;
        
        return (
          <div>
            <Progress 
              percent={percentage} 
              size="small" 
              status={percentage < 80 ? 'exception' : 'success'}
            />
            <Text style={{ fontSize: '12px' }}>{passed}/{total} 通过</Text>
          </div>
        );
      },
    },
  ];

  const handleConfigModel = (model: AIModelConfig) => {
    setEditingModel(model);
    setConfigModalVisible(true);
  };

  const handleTestModel = (model: AIModelConfig) => {
    console.log('测试模型:', model.name);
  };

  const ModelConfigModal = () => (
    <Modal
      title="模型配置"
      open={configModalVisible}
      onCancel={() => setConfigModalVisible(false)}
      width={800}
      footer={[
        <Button key="cancel" onClick={() => setConfigModalVisible(false)}>
          取消
        </Button>,
        <Button key="test" icon={<BugOutlined />}>
          测试配置
        </Button>,
        <Button key="save" type="primary">
          保存配置
        </Button>,
      ]}
    >
      {editingModel && (
        <Form layout="vertical" initialValues={editingModel.configuration}>
          <Alert
            message="参数调整说明"
            description="调整这些参数会影响AI的回复质量和风格，建议在测试环境中验证效果后再应用到生产环境。"
            type="info"
            showIcon
            style={{ marginBottom: '16px' }}
          />

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item 
                label="Temperature (创造性)"
                name="temperature"
                tooltip="控制输出的随机性，值越高越有创造性"
              >
                <div>
                  <Slider
                    min={0}
                    max={2}
                    step={0.1}
                    marks={{
                      0: '保守',
                      1: '平衡',
                      2: '创新'
                    }}
                    defaultValue={editingModel.configuration.temperature}
                  />
                </div>
              </Form.Item>
            </Col>
            
            <Col span={12}>
              <Form.Item 
                label="Max Tokens (最大长度)"
                name="maxTokens"
                tooltip="限制生成内容的最大长度"
              >
                <InputNumber
                  min={100}
                  max={editingModel.limits.maxTokens}
                  style={{ width: '100%' }}
                />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item 
                label="Top P (核心概率)"
                name="topP"
                tooltip="控制词汇选择的多样性"
              >
                <Slider
                  min={0}
                  max={1}
                  step={0.05}
                  marks={{
                    0: '确定',
                    0.5: '均衡',
                    1: '多样'
                  }}
                  defaultValue={editingModel.configuration.topP}
                />
              </Form.Item>
            </Col>
            
            <Col span={12}>
              <Form.Item 
                label="Frequency Penalty (重复惩罚)"
                name="frequencyPenalty"
              >
                <Slider
                  min={-2}
                  max={2}
                  step={0.1}
                  marks={{
                    '-2': '鼓励',
                    0: '中性',
                    2: '抑制'
                  }}
                  defaultValue={editingModel.configuration.frequencyPenalty}
                />
              </Form.Item>
            </Col>
          </Row>

          <Divider />

          <Title level={5}>成本控制</Title>
          <Row gutter={16}>
            <Col span={8}>
              <Card size="small">
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#1890ff' }}>
                    ${editingModel.pricing.inputTokenCost}
                  </div>
                  <div style={{ fontSize: '12px', color: '#666' }}>输入成本/1K</div>
                </div>
              </Card>
            </Col>
            
            <Col span={8}>
              <Card size="small">
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#52c41a' }}>
                    ${editingModel.pricing.outputTokenCost}
                  </div>
                  <div style={{ fontSize: '12px', color: '#666' }}>输出成本/1K</div>
                </div>
              </Card>
            </Col>
            
            <Col span={8}>
              <Card size="small">
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#faad14' }}>
                    {editingModel.limits.rateLimit}
                  </div>
                  <div style={{ fontSize: '12px', color: '#666' }}>请求/分钟</div>
                </div>
              </Card>
            </Col>
          </Row>
        </Form>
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
          <Title level={4} style={{ margin: 0 }}>AI模型设置</Title>
          <Text type="secondary">管理AI模型配置、Prompt模板和成本控制</Text>
        </div>
        <Space>
          <Button icon={<DollarOutlined />}>
            成本分析
          </Button>
          <Button icon={<SafetyCertificateOutlined />}>
            合规检查
          </Button>
          <Button type="primary" icon={<PlusOutlined />}>
            添加模型
          </Button>
        </Space>
      </div>

      <Tabs defaultActiveKey="models">
        <TabPane 
          tab={
            <span>
              <RobotOutlined />
              AI模型
            </span>
          } 
          key="models"
        >
          <Card>
            <Table
              columns={modelColumns}
              dataSource={models}
              rowKey="id"
              size="small"
              pagination={false}
            />
          </Card>
        </TabPane>
        
        <TabPane 
          tab={
            <span>
              <ThunderboltOutlined />
              Prompt模板
            </span>
          } 
          key="prompts"
        >
          <Card>
            <div style={{ marginBottom: '16px' }}>
              <Space>
                <Button icon={<PlusOutlined />}>新建Prompt</Button>
                <Button icon={<BugOutlined />}>批量测试</Button>
              </Space>
            </div>
            
            <Table
              columns={promptColumns}
              dataSource={prompts}
              rowKey="id"
              size="small"
              pagination={{
                size: 'small',
                showSizeChanger: true,
                showTotal: (total, range) => 
                  `第 ${range[0]}-${range[1]} 条/共 ${total} 条`,
              }}
            />
          </Card>
        </TabPane>
        
        <TabPane 
          tab={
            <span>
              <DollarOutlined />
              成本控制
            </span>
          } 
          key="cost"
        >
          <Row gutter={16}>
            <Col span={12}>
              <Card title="月度预算" size="small">
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span>已使用</span>
                    <span>$2,850 / $5,000</span>
                  </div>
                  <Progress percent={57} status="active" />
                </div>
                
                <Space direction="vertical" style={{ width: '100%' }} size="small">
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Text>GPT-4 Turbo:</Text>
                    <Text>$1,680 (59%)</Text>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Text>Claude 3:</Text>
                    <Text>$1,170 (41%)</Text>
                  </div>
                </Space>
              </Card>
            </Col>
            
            <Col span={12}>
              <Card title="使用限制" size="small">
                <Form layout="vertical" size="small">
                  <Form.Item label="每用户日请求限制">
                    <InputNumber min={1} max={10000} defaultValue={1000} />
                  </Form.Item>
                  <Form.Item label="单次请求Token限制">
                    <InputNumber min={100} max={8000} defaultValue={4000} />
                  </Form.Item>
                  <Form.Item label="预算告警阈值 (%)">
                    <Slider
                      marks={{ 50: '50%', 80: '80%', 90: '90%', 100: '100%' }}
                      defaultValue={80}
                    />
                  </Form.Item>
                </Form>
              </Card>
            </Col>
          </Row>
        </TabPane>
      </Tabs>

      <ModelConfigModal />
    </div>
  );
};

export default ModelSettings;