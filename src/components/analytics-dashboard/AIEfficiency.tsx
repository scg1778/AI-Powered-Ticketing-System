import React from 'react';
import { Card, Row, Col, Progress, Typography, Space, Tag } from 'antd';
import { 
  RobotOutlined, 
  ArrowUpOutlined, 
  ArrowDownOutlined,
  ThunderboltOutlined,
  DollarOutlined,
  CheckCircleOutlined
} from '@ant-design/icons';
import { mockAIEfficiencyMetrics } from '../../mocks/analytics-data';

const { Text, Title } = Typography;

const AIEfficiency: React.FC = () => {
  const getTrendIcon = (trend: 'up' | 'down' | 'flat') => {
    if (trend === 'up') return <ArrowUpOutlined style={{ color: '#52c41a' }} />;
    if (trend === 'down') return <ArrowDownOutlined style={{ color: '#ff4d4f' }} />;
    return null;
  };

  const getTrendColor = (trend: 'up' | 'down' | 'flat') => {
    if (trend === 'flat') return '#666';
    return trend === 'up' ? '#52c41a' : '#ff4d4f';
  };

  return (
    <Card 
      title={
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <RobotOutlined />
          <span>AI 效率分析</span>
        </div>
      }
      size="small"
      extra={
        <Tag color="blue" style={{ fontSize: '11px' }}>
          智能化水平: 85%
        </Tag>
      }
    >
      <Row gutter={[12, 12]}>
        {mockAIEfficiencyMetrics.map((metric, index) => (
          <Col span={24} key={metric.id}>
            <div style={{
              padding: '12px',
              border: '1px solid #f0f0f0',
              borderRadius: '8px',
              backgroundColor: index % 2 === 0 ? '#fafafa' : '#fff'
            }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                marginBottom: '8px'
              }}>
                <Title level={5} style={{ margin: 0, fontSize: '14px' }}>
                  {metric.scenario}
                </Title>
                
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center',
                  color: getTrendColor(metric.trend)
                }}>
                  {getTrendIcon(metric.trend)}
                </div>
              </div>

              <Row gutter={[8, 8]}>
                <Col span={12}>
                  <Space direction="vertical" size={2} style={{ width: '100%' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <CheckCircleOutlined style={{ color: '#52c41a', fontSize: '12px' }} />
                      <Text style={{ fontSize: '12px', color: '#666' }}>采纳率</Text>
                    </div>
                    <Progress
                      percent={metric.adoptionRate}
                      size="small"
                      strokeColor="#52c41a"
                      format={(percent) => `${percent}%`}
                    />
                  </Space>
                </Col>

                <Col span={12}>
                  <Space direction="vertical" size={2} style={{ width: '100%' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <ThunderboltOutlined style={{ color: '#1890ff', fontSize: '12px' }} />
                      <Text style={{ fontSize: '12px', color: '#666' }}>准确率</Text>
                    </div>
                    <Progress
                      percent={metric.accuracyRate}
                      size="small"
                      strokeColor="#1890ff"
                      format={(percent) => `${percent}%`}
                    />
                  </Space>
                </Col>

                <Col span={12}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#52c41a' }}>
                      {metric.timesSaved}h
                    </div>
                    <Text type="secondary" style={{ fontSize: '11px' }}>节省时间</Text>
                  </div>
                </Col>

                <Col span={12}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#faad14' }}>
                      ¥{metric.tokenCost}
                    </div>
                    <Text type="secondary" style={{ fontSize: '11px' }}>Token 成本</Text>
                  </div>
                </Col>
              </Row>
            </div>
          </Col>
        ))}
      </Row>

      <div style={{ 
        marginTop: '16px', 
        padding: '12px', 
        backgroundColor: '#e6f7ff', 
        borderRadius: '6px',
        border: '1px solid #91d5ff'
      }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '8px',
          marginBottom: '8px'
        }}>
          <DollarOutlined style={{ color: '#1890ff' }} />
          <Text style={{ fontWeight: 500, fontSize: '13px' }}>
            成本效益分析
          </Text>
        </div>
        
        <Row gutter={[12, 4]}>
          <Col span={12}>
            <Text style={{ fontSize: '12px', color: '#666' }}>
              月节省成本: <strong style={{ color: '#52c41a' }}>¥12,345</strong>
            </Text>
          </Col>
          <Col span={12}>
            <Text style={{ fontSize: '12px', color: '#666' }}>
              ROI: <strong style={{ color: '#52c41a' }}>385%</strong>
            </Text>
          </Col>
          <Col span={12}>
            <Text style={{ fontSize: '12px', color: '#666' }}>
              人工替代率: <strong style={{ color: '#1890ff' }}>42%</strong>
            </Text>
          </Col>
          <Col span={12}>
            <Text style={{ fontSize: '12px', color: '#666' }}>
              质量提升: <strong style={{ color: '#52c41a' }}>+18%</strong>
            </Text>
          </Col>
        </Row>
      </div>
    </Card>
  );
};

export default AIEfficiency;