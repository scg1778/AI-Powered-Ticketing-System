import React from 'react';
import { Menu, Card, Statistic, Space, Badge, Typography } from 'antd';
import { 
  SettingOutlined,
  RobotOutlined,
  FileTextOutlined,
  TagsOutlined,
  ClockCircleOutlined,
  SafetyCertificateOutlined,
  TeamOutlined,
  ApiOutlined
} from '@ant-design/icons';

const { Text } = Typography;

interface LeftMenuProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const LeftMenu: React.FC<LeftMenuProps> = ({ activeSection, onSectionChange }) => {
  const menuItems = [
    {
      key: 'routes',
      icon: <SettingOutlined />,
      label: '路由规则',
      badge: 12,
    },
    {
      key: 'sla',
      icon: <ClockCircleOutlined />,
      label: 'SLA配置',
      badge: 3,
    },
    {
      key: 'templates',
      icon: <FileTextOutlined />,
      label: '消息模板',
      badge: 45,
    },
    {
      key: 'tags',
      icon: <TagsOutlined />,
      label: '标签管理',
      badge: 28,
    },
    {
      key: 'permissions',
      icon: <TeamOutlined />,
      label: '权限管理',
    },
    {
      key: 'models',
      icon: <RobotOutlined />,
      label: 'AI模型',
      badge: 4,
    },
    {
      key: 'compliance',
      icon: <SafetyCertificateOutlined />,
      label: '合规设置',
    },
  ];

  const systemStats = [
    { label: '活跃规则', value: 8, color: '#52c41a' },
    { label: '模板使用率', value: '85%', color: '#1890ff' },
    { label: '合规通过率', value: '98.2%', color: '#52c41a' },
  ];

  return (
    <div style={{ padding: '16px' }}>
      <Space direction="vertical" style={{ width: '100%' }} size="middle">
        <Card size="small" title="系统配置">
          <Menu
            mode="vertical"
            selectedKeys={[activeSection]}
            onClick={({ key }) => onSectionChange(key)}
            style={{ border: 'none' }}
            items={menuItems.map(item => ({
              key: item.key,
              icon: item.icon,
              label: (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>{item.label}</span>
                  {item.badge && (
                    <Badge count={item.badge} size="small" />
                  )}
                </div>
              )
            }))}
          />
        </Card>

        <Card size="small" title="系统状态">
          <Space direction="vertical" style={{ width: '100%' }} size="small">
            {systemStats.map((stat, index) => (
              <div key={index} style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                padding: '4px 0'
              }}>
                <Text style={{ fontSize: '12px', color: '#666' }}>
                  {stat.label}
                </Text>
                <Text style={{ 
                  fontSize: '14px', 
                  fontWeight: 'bold', 
                  color: stat.color 
                }}>
                  {stat.value}
                </Text>
              </div>
            ))}
          </Space>
        </Card>

        <Card size="small" title="最近更新">
          <Space direction="vertical" style={{ width: '100%' }} size="small">
            <div style={{ fontSize: '12px', color: '#666' }}>
              <ApiOutlined /> AI模型配置更新
              <div style={{ color: '#999', fontSize: '11px' }}>2小时前</div>
            </div>
            <div style={{ fontSize: '12px', color: '#666' }}>
              <FileTextOutlined /> 新增欢迎模板
              <div style={{ color: '#999', fontSize: '11px' }}>1天前</div>
            </div>
            <div style={{ fontSize: '12px', color: '#666' }}>
              <SettingOutlined /> 路由规则优化
              <div style={{ color: '#999', fontSize: '11px' }}>3天前</div>
            </div>
          </Space>
        </Card>
      </Space>
    </div>
  );
};

export default LeftMenu;