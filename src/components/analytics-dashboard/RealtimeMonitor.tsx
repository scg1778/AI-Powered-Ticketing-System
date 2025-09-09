import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Badge, Progress, Typography, Alert, Space, Tag } from 'antd';
import { 
  CheckCircleOutlined, 
  ExclamationCircleOutlined,
  CloseCircleOutlined,
  ClockCircleOutlined,
  DatabaseOutlined,
  ApiOutlined,
  RobotOutlined
} from '@ant-design/icons';
import { mockSystemHealth, mockAlerts } from '../../mocks/analytics-data';

const { Text, Title } = Typography;

const RealtimeMonitor: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const getStatusIcon = (status: 'healthy' | 'warning' | 'error') => {
    const iconProps = { style: { fontSize: '16px' } };
    
    switch (status) {
      case 'healthy':
        return <CheckCircleOutlined {...iconProps} style={{ color: '#52c41a' }} />;
      case 'warning':
        return <ExclamationCircleOutlined {...iconProps} style={{ color: '#faad14' }} />;
      case 'error':
        return <CloseCircleOutlined {...iconProps} style={{ color: '#ff4d4f' }} />;
      default:
        return <ClockCircleOutlined {...iconProps} style={{ color: '#d9d9d9' }} />;
    }
  };

  const getStatusColor = (status: 'healthy' | 'warning' | 'error') => {
    switch (status) {
      case 'healthy':
        return '#52c41a';
      case 'warning':
        return '#faad14';
      case 'error':
        return '#ff4d4f';
      default:
        return '#d9d9d9';
    }
  };

  const getStatusText = (status: 'healthy' | 'warning' | 'error') => {
    switch (status) {
      case 'healthy':
        return '正常';
      case 'warning':
        return '警告';
      case 'error':
        return '错误';
      default:
        return '未知';
    }
  };

  const getComponentIcon = (component: string) => {
    switch (component) {
      case 'API服务':
        return <ApiOutlined />;
      case '数据库':
        return <DatabaseOutlined />;
      case 'AI服务':
        return <RobotOutlined />;
      default:
        return <CheckCircleOutlined />;
    }
  };

  const getAlertLevelColor = (level: 'info' | 'warning' | 'error' | 'critical') => {
    switch (level) {
      case 'info':
        return 'blue';
      case 'warning':
        return 'orange';
      case 'error':
        return 'red';
      case 'critical':
        return 'red';
      default:
        return 'default';
    }
  };

  const getAlertLevelText = (level: 'info' | 'warning' | 'error' | 'critical') => {
    switch (level) {
      case 'info':
        return '信息';
      case 'warning':
        return '警告';
      case 'error':
        return '错误';
      case 'critical':
        return '严重';
      default:
        return level;
    }
  };

  return (
    <Card 
      title={
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Space>
            <Badge status="processing" />
            <span>实时监控</span>
          </Space>
          <Text type="secondary" style={{ fontSize: '12px' }}>
            {currentTime.toLocaleString()}
          </Text>
        </div>
      }
      size="small"
    >
      <Space direction="vertical" style={{ width: '100%' }} size="middle">
        <div>
          <Title level={5} style={{ margin: '0 0 8px 0', fontSize: '14px' }}>
            系统健康状态
          </Title>
          <Row gutter={[8, 8]}>
            {mockSystemHealth.map((system) => (
              <Col span={24} key={system.id}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '8px 12px',
                  border: '1px solid #f0f0f0',
                  borderRadius: '6px',
                  backgroundColor: system.status === 'healthy' ? '#f6ffed' : 
                                  system.status === 'warning' ? '#fffbe6' : '#fff2f0'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {getComponentIcon(system.component)}
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: 500 }}>
                        {system.component}
                      </div>
                      <div style={{ fontSize: '11px', color: '#666' }}>
                        可用性 {system.uptime}% | 响应时间 {system.responseTime}ms
                      </div>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Tag color={getStatusColor(system.status)}>
                      {getStatusText(system.status)}
                    </Tag>
                    {getStatusIcon(system.status)}
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </div>

        <div>
          <Title level={5} style={{ margin: '0 0 8px 0', fontSize: '14px' }}>
            实时队列状态
          </Title>
          <Row gutter={[8, 8]}>
            <Col span={8}>
              <div style={{ textAlign: 'center', padding: '8px' }}>
                <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#1890ff' }}>
                  23
                </div>
                <Text type="secondary" style={{ fontSize: '12px' }}>
                  待处理
                </Text>
              </div>
            </Col>
            <Col span={8}>
              <div style={{ textAlign: 'center', padding: '8px' }}>
                <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#52c41a' }}>
                  156
                </div>
                <Text type="secondary" style={{ fontSize: '12px' }}>
                  处理中
                </Text>
              </div>
            </Col>
            <Col span={8}>
              <div style={{ textAlign: 'center', padding: '8px' }}>
                <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#faad14' }}>
                  8
                </div>
                <Text type="secondary" style={{ fontSize: '12px' }}>
                  等待回复
                </Text>
              </div>
            </Col>
          </Row>
          
          <div style={{ marginTop: '8px' }}>
            <Text style={{ fontSize: '12px', color: '#666' }}>队列负载:</Text>
            <Progress 
              percent={78} 
              size="small" 
              strokeColor="#1890ff"
              format={(percent) => `${percent}%`}
            />
          </div>
        </div>

        <div>
          <Title level={5} style={{ margin: '0 0 8px 0', fontSize: '14px' }}>
            异常告警
          </Title>
          <Space direction="vertical" style={{ width: '100%' }} size="small">
            {mockAlerts.map((alert) => (
              <Alert
                key={alert.id}
                message={
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: 500 }}>
                        {alert.title}
                      </div>
                      <div style={{ fontSize: '12px', color: '#666', marginTop: '2px' }}>
                        {alert.message}
                      </div>
                    </div>
                    
                    <Space size="small">
                      <Tag 
                        color={getAlertLevelColor(alert.level)}
                        style={{ fontSize: '11px' }}
                      >
                        {getAlertLevelText(alert.level)}
                      </Tag>
                      <Text type="secondary" style={{ fontSize: '11px' }}>
                        {new Date(alert.triggeredAt).toLocaleTimeString()}
                      </Text>
                    </Space>
                  </div>
                }
                type={alert.level === 'info' ? 'info' : 
                      alert.level === 'warning' ? 'warning' : 'error'}
                showIcon={false}
                style={{ 
                  padding: '8px 12px',
                  fontSize: '12px'
                }}
                closable
              />
            ))}
          </Space>
        </div>
      </Space>
    </Card>
  );
};

export default RealtimeMonitor;