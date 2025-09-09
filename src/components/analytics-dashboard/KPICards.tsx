import React from 'react';
import { Row, Col, Card, Statistic, Typography, Progress } from 'antd';
import { 
  ArrowUpOutlined, 
  ArrowDownOutlined,
  FieldTimeOutlined,
  SmileOutlined,
  ThunderboltOutlined,
  RobotOutlined
} from '@ant-design/icons';
import { mockKPIMetrics } from '../../mocks/analytics-data';

const { Text } = Typography;

const KPICards: React.FC = () => {
  const getIcon = (name: string) => {
    const iconMap: Record<string, React.ReactNode> = {
      '工单总量': <FieldTimeOutlined />,
      '首次响应时间': <ThunderboltOutlined />,
      '平均处理时长': <FieldTimeOutlined />,
      '首次解决率': <ThunderboltOutlined />,
      '客户满意度': <SmileOutlined />,
      'AI自动化率': <RobotOutlined />
    };
    return iconMap[name] || <FieldTimeOutlined />;
  };

  const getTrendIcon = (trend: 'up' | 'down' | 'flat') => {
    if (trend === 'up') return <ArrowUpOutlined style={{ color: '#52c41a' }} />;
    if (trend === 'down') return <ArrowDownOutlined style={{ color: '#ff4d4f' }} />;
    return null;
  };

  const getTrendColor = (trend: 'up' | 'down' | 'flat', isPositiveMetric: boolean = true) => {
    if (trend === 'flat') return '#666';
    const isGoodTrend = (trend === 'up' && isPositiveMetric) || (trend === 'down' && !isPositiveMetric);
    return isGoodTrend ? '#52c41a' : '#ff4d4f';
  };

  const isPositiveMetric = (name: string) => {
    return ![
      '首次响应时间', 
      '平均处理时长'
    ].includes(name);
  };

  return (
    <Row gutter={[16, 16]}>
      {mockKPIMetrics.map((metric) => (
        <Col xs={24} sm={12} md={8} lg={4} key={metric.id}>
          <Card
            style={{ 
              borderColor: metric.color,
              borderWidth: 2
            }}
            bodyStyle={{ padding: '16px' }}
          >
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              marginBottom: '8px'
            }}>
              <div style={{ 
                color: metric.color, 
                fontSize: '20px'
              }}>
                {getIcon(metric.name)}
              </div>
              {metric.target && (
                <Progress
                  type="circle"
                  size={32}
                  percent={Math.round((metric.value / metric.target) * 100)}
                  strokeColor={metric.color}
                  format={() => ''}
                />
              )}
            </div>

            <Statistic
              title={
                <Text style={{ fontSize: '12px', color: '#666' }}>
                  {metric.name}
                </Text>
              }
              value={metric.value}
              suffix={metric.unit}
              valueStyle={{
                fontSize: '24px',
                fontWeight: 'bold',
                color: '#000'
              }}
            />

            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              marginTop: '8px'
            }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center',
                color: getTrendColor(metric.trend, isPositiveMetric(metric.name))
              }}>
                {getTrendIcon(metric.trend)}
                <Text 
                  style={{ 
                    marginLeft: '4px', 
                    fontSize: '12px',
                    color: getTrendColor(metric.trend, isPositiveMetric(metric.name))
                  }}
                >
                  {metric.trendValue > 0 ? '+' : ''}{metric.trendValue}%
                </Text>
              </div>

              {metric.target && (
                <Text 
                  type="secondary" 
                  style={{ fontSize: '11px' }}
                >
                  目标: {metric.target}{metric.unit}
                </Text>
              )}
            </div>

            <div style={{ 
              marginTop: '8px',
              padding: '4px 8px',
              backgroundColor: '#f5f5f5',
              borderRadius: '4px'
            }}>
              <Text 
                type="secondary" 
                style={{ fontSize: '11px' }}
                title={metric.description}
              >
                {metric.description}
              </Text>
            </div>
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default KPICards;