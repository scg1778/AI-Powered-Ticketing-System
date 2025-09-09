import React from 'react';
import { 
  Card, 
  Tabs, 
  Timeline, 
  Button, 
  Space, 
  Tag, 
  Typography,
  Form,
  Input,
  Rate,
  Alert,
  Badge,
  Divider,
  Progress
} from 'antd';
import { 
  MessageOutlined,
  RobotOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  HeartOutlined,
  TrophyOutlined,
  BulbOutlined,
  UserOutlined,
  StarOutlined
} from '@ant-design/icons';
import type { QualityControl } from '../../types/quality-control';
import { mockQualityControls, mockQualityCriteria } from '../../mocks/quality-control-data';

const { TabPane } = Tabs;
const { Text, Title, Paragraph } = Typography;

interface QcDetailsProps {
  ticketId: string;
}

const QcDetails: React.FC<QcDetailsProps> = ({ ticketId }) => {
  const [form] = Form.useForm();
  const qc = mockQualityControls.find(q => q.id === ticketId);

  if (!qc) {
    return (
      <Card>
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <Text type="secondary">请选择一个质检工单</Text>
        </div>
      </Card>
    );
  }

  const renderConversationHistory = () => (
    <Card size="small" title="对话历史">
      <Timeline>
        <Timeline.Item 
          dot={<UserOutlined style={{ color: '#1890ff' }} />}
          color="blue"
        >
          <div style={{ fontSize: '12px', color: '#666', marginBottom: '4px' }}>
            {new Date(qc.ticket.createdAt).toLocaleString()} - 客户
          </div>
          <div style={{ 
            background: '#f5f5f5', 
            padding: '8px 12px', 
            borderRadius: '8px',
            marginBottom: '8px'
          }}>
            您好，我无法登录系统，提示密码错误，但我确定密码是正确的。
          </div>
          
          {qc.aiInsights.filter(insight => insight.type === 'sentiment').map(insight => (
            <Alert
              key={insight.id}
              message={
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <RobotOutlined style={{ fontSize: '12px' }} />
                  <span style={{ fontSize: '11px' }}>AI检测: {insight.description}</span>
                  <Badge 
                    count={`${Math.round(insight.confidence * 100)}%`} 
                    style={{ backgroundColor: '#52c41a', fontSize: '10px' }} 
                  />
                </div>
              }
              type="info"
              showIcon={false}
              style={{ marginTop: '4px', padding: '4px 8px' }}
            />
          ))}
        </Timeline.Item>

        <Timeline.Item 
          dot={<MessageOutlined style={{ color: '#52c41a' }} />}
          color="green"
        >
          <div style={{ fontSize: '12px', color: '#666', marginBottom: '4px' }}>
            {new Date('2024-01-15T09:15:00Z').toLocaleString()} - {qc.ticket.agent}
          </div>
          <div style={{ 
            background: '#e6f7ff', 
            padding: '8px 12px', 
            borderRadius: '8px',
            marginBottom: '8px'
          }}>
            您好！很抱歉给您带来困扰。请尝试以下步骤：
            1. 清除浏览器缓存
            2. 使用忘记密码功能重置密码
            3. 确认用户名是否正确
            如果还是无法解决，请提供您的用户名，我来帮您检查。
          </div>

          <div style={{ fontSize: '11px', color: '#52c41a' }}>
            ✓ AI标记: 回复及时、步骤清晰、态度友好
          </div>
        </Timeline.Item>

        <Timeline.Item 
          dot={<UserOutlined style={{ color: '#1890ff' }} />}
          color="blue"
        >
          <div style={{ fontSize: '12px', color: '#666', marginBottom: '4px' }}>
            {new Date('2024-01-15T11:20:00Z').toLocaleString()} - 客户
          </div>
          <div style={{ 
            background: '#f5f5f5', 
            padding: '8px 12px', 
            borderRadius: '8px'
          }}>
            太好了！重置密码后现在可以正常登录了，谢谢你的帮助！
          </div>
          
          <Alert
            message={
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <HeartOutlined style={{ fontSize: '12px', color: '#52c41a' }} />
                <span style={{ fontSize: '11px' }}>AI检测: 客户满意度高，问题得到解决</span>
              </div>
            }
            type="success"
            showIcon={false}
            style={{ marginTop: '4px', padding: '4px 8px' }}
          />
        </Timeline.Item>
      </Timeline>
    </Card>
  );

  const renderQualityScoring = () => (
    <Card size="small" title="质检评分">
      <Form form={form} layout="vertical">
        {mockQualityCriteria.map((criteria, index) => {
          const score = qc.scores.find(s => s.criteriaId === criteria.id);
          return (
            <div key={criteria.id} style={{ marginBottom: '24px' }}>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                marginBottom: '8px'
              }}>
                <div>
                  <Text strong>{criteria.name}</Text>
                  <Text type="secondary" style={{ marginLeft: '8px' }}>
                    (权重: {Math.round(criteria.weight * 100)}%)
                  </Text>
                </div>
                <div>
                  <Text>得分: </Text>
                  {score && (
                    <Text strong style={{ color: '#1890ff' }}>
                      {score.actualScore}/{criteria.maxScore}
                    </Text>
                  )}
                </div>
              </div>
              
              <Text type="secondary" style={{ fontSize: '12px' }}>
                {criteria.description}
              </Text>
              
              <div style={{ margin: '8px 0' }}>
                <Rate 
                  count={criteria.maxScore}
                  value={score?.actualScore || 0}
                  disabled={qc.reviewStatus === 'completed'}
                />
              </div>

              {score?.comments && (
                <div style={{ 
                  background: '#f5f5f5', 
                  padding: '8px', 
                  borderRadius: '4px',
                  fontSize: '12px'
                }}>
                  <Text type="secondary">评语: </Text>
                  {score.comments}
                </div>
              )}

              {score?.evidence && score.evidence.length > 0 && (
                <div style={{ marginTop: '8px' }}>
                  <Text style={{ fontSize: '12px', color: '#666' }}>证据:</Text>
                  {score.evidence.map((evidence, idx) => (
                    <div key={idx} style={{ 
                      background: '#e6f7ff', 
                      padding: '6px 8px', 
                      borderRadius: '4px',
                      margin: '4px 0',
                      fontSize: '11px'
                    }}>
                      {evidence.content}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {qc.reviewStatus === 'completed' && (
          <div style={{ 
            background: '#f6ffed', 
            border: '1px solid #b7eb8f',
            padding: '16px', 
            borderRadius: '6px',
            marginTop: '16px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <TrophyOutlined style={{ color: '#52c41a' }} />
              <Text strong>综合评分: {qc.overallScore}/10</Text>
              <Tag color="green">{qc.overallGrade}</Tag>
            </div>
            
            <div style={{ marginBottom: '8px' }}>
              <Progress 
                percent={qc.overallScore * 10} 
                strokeColor="#52c41a"
                showInfo={false}
              />
            </div>

            <Text style={{ fontSize: '13px' }}>
              {qc.feedback.overallComment}
            </Text>
          </div>
        )}
      </Form>
    </Card>
  );

  const renderAIInsights = () => (
    <Card size="small" title="AI 洞察分析">
      <Space direction="vertical" style={{ width: '100%' }} size="middle">
        {qc.aiInsights.map(insight => (
          <Alert
            key={insight.id}
            message={
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <RobotOutlined />
                  <Text strong>{insight.title}</Text>
                  <Badge 
                    count={`置信度 ${Math.round(insight.confidence * 100)}%`}
                    style={{ backgroundColor: '#1890ff' }}
                  />
                </div>
                <Text style={{ fontSize: '13px' }}>{insight.description}</Text>
              </div>
            }
            type={insight.severity === 'critical' ? 'error' : 
                  insight.severity === 'warning' ? 'warning' : 'info'}
            showIcon
            style={{ fontSize: '12px' }}
          />
        ))}

        <Divider />

        <div>
          <Title level={5} style={{ fontSize: '14px' }}>推荐改进措施</Title>
          {qc.improvements.map(improvement => (
            <Card key={improvement.id} size="small" style={{ marginBottom: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <Text strong style={{ fontSize: '13px' }}>{improvement.title}</Text>
                  <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
                    {improvement.description}
                  </div>
                  <div style={{ marginTop: '4px' }}>
                    <Tag color="blue">影响: {improvement.impact}</Tag>
                    <Tag color="orange">工作量: {improvement.effort}</Tag>
                  </div>
                </div>
                <BulbOutlined style={{ color: '#faad14' }} />
              </div>
            </Card>
          ))}
        </div>
      </Space>
    </Card>
  );

  const renderFeedback = () => (
    <Card size="small" title="质检反馈">
      <Space direction="vertical" style={{ width: '100%' }} size="middle">
        <div>
          <Title level={5} style={{ fontSize: '14px', color: '#52c41a' }}>
            <CheckCircleOutlined /> 做得好的地方
          </Title>
          <ul style={{ paddingLeft: '20px', margin: 0 }}>
            {qc.feedback.positives.map((positive, index) => (
              <li key={index} style={{ fontSize: '13px', marginBottom: '4px' }}>
                {positive}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <Title level={5} style={{ fontSize: '14px', color: '#faad14' }}>
            <ExclamationCircleOutlined /> 需要改进
          </Title>
          <ul style={{ paddingLeft: '20px', margin: 0 }}>
            {qc.feedback.improvements.map((improvement, index) => (
              <li key={index} style={{ fontSize: '13px', marginBottom: '4px' }}>
                {improvement}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <Title level={5} style={{ fontSize: '14px' }}>行动项目</Title>
          {qc.feedback.actionItems.map(action => (
            <div key={action.id} style={{ 
              display: 'flex', 
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '8px',
              background: '#f5f5f5',
              borderRadius: '4px',
              marginBottom: '6px'
            }}>
              <div>
                <Text style={{ fontSize: '13px' }}>{action.description}</Text>
                <div style={{ fontSize: '11px', color: '#666' }}>
                  分配给: {action.assignedTo} | 截止: {new Date(action.dueDate).toLocaleDateString()}
                </div>
              </div>
              <Tag color={action.priority === 'high' ? 'red' : 
                         action.priority === 'medium' ? 'orange' : 'blue'}>
                {action.priority}
              </Tag>
            </div>
          ))}
        </div>

        <div style={{ 
          background: '#f0f0f0', 
          padding: '12px', 
          borderRadius: '6px'
        }}>
          <Text strong>总体评价: </Text>
          <Paragraph style={{ margin: '8px 0 0 0', fontSize: '13px' }}>
            {qc.feedback.overallComment}
          </Paragraph>
        </div>
      </Space>
    </Card>
  );

  return (
    <div>
      <Card size="small" style={{ marginBottom: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <Title level={4} style={{ margin: 0 }}>
              质检详情 - {qc.ticket.subject}
            </Title>
            <Text type="secondary">
              工单ID: {qc.ticketId} | 客服: {qc.ticket.agent} | 客户: {qc.ticket.customer}
            </Text>
          </div>
          
          <Space>
            {qc.reviewStatus === 'pending' && (
              <Button type="primary">开始质检</Button>
            )}
            {qc.reviewStatus === 'in_review' && (
              <Button type="primary">完成质检</Button>
            )}
            {qc.reviewStatus === 'completed' && (
              <Button>导出报告</Button>
            )}
          </Space>
        </div>
      </Card>

      <Tabs defaultActiveKey="conversation" size="small">
        <TabPane 
          tab={
            <span>
              <MessageOutlined />
              对话历史
            </span>
          } 
          key="conversation"
        >
          {renderConversationHistory()}
        </TabPane>
        
        <TabPane 
          tab={
            <span>
              <StarOutlined />
              质检评分
            </span>
          } 
          key="scoring"
        >
          {renderQualityScoring()}
        </TabPane>
        
        <TabPane 
          tab={
            <span>
              <RobotOutlined />
              AI 洞察
            </span>
          } 
          key="ai-insights"
        >
          {renderAIInsights()}
        </TabPane>
        
        <TabPane 
          tab={
            <span>
              <CheckCircleOutlined />
              质检反馈
            </span>
          } 
          key="feedback"
        >
          {renderFeedback()}
        </TabPane>
      </Tabs>
    </div>
  );
};

export default QcDetails;