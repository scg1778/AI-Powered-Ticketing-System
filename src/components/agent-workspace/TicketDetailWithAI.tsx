import React, { useState } from 'react';
import { 
  Card, 
  Tabs, 
  Timeline, 
  Button, 
  Space, 
  Tag, 
  Avatar, 
  Divider,
  Alert,
  Progress,
  Typography,
  Input,
  Badge
} from 'antd';
import { 
  UserOutlined, 
  PhoneOutlined, 
  MailOutlined,
  ClockCircleOutlined,
  RobotOutlined,
  SendOutlined,
  DislikeOutlined,
  BulbOutlined
} from '@ant-design/icons';
import { mockTickets, mockAIInsights, mockAIReplies } from '../../mocks/agent-data';

const { TabPane } = Tabs;
const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;

const TicketDetailWithAI: React.FC = () => {
  const [selectedTicket] = useState(mockTickets[0]);
  const [replyText, setReplyText] = useState('');

  const AIInsightCard: React.FC<{ insight: typeof mockAIInsights[0] }> = ({ insight }) => (
    <Alert
      message={
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <RobotOutlined />
          <span>{insight.content}</span>
          <Progress 
            type="circle" 
            size={20} 
            percent={Math.round(insight.confidence * 100)}
            format={(percent) => `${percent}%`}
          />
        </div>
      }
      type="info"
      style={{ marginBottom: '8px' }}
    />
  );

  const AISuggestionCard: React.FC<{ suggestion: typeof mockAIReplies[0] }> = ({ suggestion }) => (
    <Card 
      size="small" 
      style={{ marginBottom: '12px', border: '1px solid #e6f7ff' }}
      extra={
        <Space>
          <Text type="secondary">置信度: {Math.round(suggestion.confidence * 100)}%</Text>
          <Button size="small" type="primary" ghost icon={<SendOutlined />}>
            采纳
          </Button>
          <Button size="small" icon={<DislikeOutlined />}>
            忽略
          </Button>
        </Space>
      }
    >
      <Paragraph style={{ margin: 0, fontSize: '13px' }}>
        {suggestion.content}
      </Paragraph>
      {suggestion.references.length > 0 && (
        <div style={{ marginTop: '8px' }}>
          <Text type="secondary" style={{ fontSize: '12px' }}>引用知识: </Text>
          {suggestion.references.map(ref => (
            <Tag key={ref} color="blue">{ref}</Tag>
          ))}
        </div>
      )}
    </Card>
  );

  return (
    <Card title="工单详情 & AI 助手" size="small">
      <Tabs defaultActiveKey="details" size="small">
        <TabPane tab="详情" key="details">
          <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
            <Space direction="vertical" style={{ width: '100%' }} size="small">
              <Card size="small" title="客户信息">
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Avatar size="large">{selectedTicket.customer.name[0]}</Avatar>
                  <div>
                    <Title level={5} style={{ margin: 0 }}>{selectedTicket.customer.name}</Title>
                    <Space size="small">
                      <MailOutlined />
                      <Text type="secondary">{selectedTicket.customer.email}</Text>
                    </Space>
                    {selectedTicket.customer.phone && (
                      <div>
                        <PhoneOutlined />
                        <Text type="secondary" style={{ marginLeft: '4px' }}>
                          {selectedTicket.customer.phone}
                        </Text>
                      </div>
                    )}
                    <div style={{ marginTop: '4px' }}>
                      {selectedTicket.customer.tags.map(tag => (
                        <Tag key={tag}>{tag}</Tag>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>

              <Card size="small" title="工单信息">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '13px' }}>
                  <div>ID: {selectedTicket.id}</div>
                  <div>渠道: <Tag>{selectedTicket.channel}</Tag></div>
                  <div>优先级: <Tag color="orange">{selectedTicket.priority}</Tag></div>
                  <div>状态: <Tag color="green">{selectedTicket.status}</Tag></div>
                  <div>创建时间: {new Date(selectedTicket.createdAt).toLocaleString()}</div>
                  <div>更新时间: {new Date(selectedTicket.updatedAt).toLocaleString()}</div>
                </div>
              </Card>

              <Card size="small" title="时间线">
                <Timeline>
                  <Timeline.Item 
                    dot={<UserOutlined style={{ color: '#1890ff' }} />}
                    color="blue"
                  >
                    <Text style={{ fontSize: '12px' }}>
                      {new Date(selectedTicket.createdAt).toLocaleString()} - 工单创建
                    </Text>
                    <div style={{ marginTop: '4px' }}>
                      <Title level={5}>{selectedTicket.subject}</Title>
                      <Paragraph style={{ fontSize: '13px', color: '#666' }}>
                        {selectedTicket.content}
                      </Paragraph>
                    </div>
                  </Timeline.Item>
                  
                  {selectedTicket.firstResponseAt && (
                    <Timeline.Item 
                      dot={<ClockCircleOutlined style={{ color: '#52c41a' }} />}
                      color="green"
                    >
                      <Text style={{ fontSize: '12px' }}>
                        {new Date(selectedTicket.firstResponseAt).toLocaleString()} - 首次响应
                      </Text>
                    </Timeline.Item>
                  )}
                </Timeline>
              </Card>
            </Space>
          </div>
        </TabPane>

        <TabPane 
          tab={
            <Badge count={mockAIInsights.length} size="small">
              <span>AI 洞察</span>
            </Badge>
          } 
          key="ai-insights"
        >
          <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
            <Space direction="vertical" style={{ width: '100%' }} size="small">
              {mockAIInsights.map(insight => (
                <AIInsightCard key={insight.id} insight={insight} />
              ))}
            </Space>
          </div>
        </TabPane>

        <TabPane 
          tab={
            <Badge count={mockAIReplies.length} size="small">
              <span>AI 回复</span>
            </Badge>
          } 
          key="ai-replies"
        >
          <div style={{ maxHeight: '400px', overflowY: 'auto', marginBottom: '12px' }}>
            <Space direction="vertical" style={{ width: '100%' }} size="small">
              <Alert
                message={
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <BulbOutlined />
                    <span>AI 建议基于历史数据和知识库生成</span>
                  </div>
                }
                type="info"
                showIcon={false}
                style={{ marginBottom: '12px' }}
              />
              
              {mockAIReplies.map(suggestion => (
                <AISuggestionCard key={suggestion.id} suggestion={suggestion} />
              ))}
            </Space>
          </div>

          <Divider style={{ margin: '12px 0' }} />
          
          <div>
            <Title level={5} style={{ marginBottom: '8px' }}>手动回复</Title>
            <TextArea
              rows={4}
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="输入回复内容..."
              style={{ marginBottom: '8px' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <Space>
                <Button size="small">插入模板</Button>
                <Button size="small">@知识库</Button>
              </Space>
              <Space>
                <Button size="small">保存草稿</Button>
                <Button type="primary" size="small" icon={<SendOutlined />}>
                  发送
                </Button>
              </Space>
            </div>
          </div>
        </TabPane>

        <TabPane tab="合规检查" key="compliance">
          <Space direction="vertical" style={{ width: '100%' }}>
            <Alert
              message="合规检查通过"
              description="回复内容符合服务规范，未发现敏感信息"
              type="success"
              showIcon
            />
            <Card size="small" title="检查项目">
              <Space direction="vertical" style={{ width: '100%' }} size="small">
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>敏感词检测</span>
                  <Tag color="green">通过</Tag>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>语言规范性</span>
                  <Tag color="green">通过</Tag>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>信息泄露风险</span>
                  <Tag color="green">低风险</Tag>
                </div>
              </Space>
            </Card>
          </Space>
        </TabPane>
      </Tabs>
    </Card>
  );
};

export default TicketDetailWithAI;