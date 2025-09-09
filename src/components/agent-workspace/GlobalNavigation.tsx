import React from 'react';
import { Layout, Avatar, Badge, Input, Space, Dropdown, Button, MenuProps } from 'antd';
import { 
  SearchOutlined, 
  BellOutlined, 
  UserOutlined, 
  SettingOutlined, 
  LogoutOutlined 
} from '@ant-design/icons';

const { Header } = Layout;
const { Search } = Input;

const GlobalNavigation: React.FC = () => {
  const userMenuItems: MenuProps['items'] = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: '个人资料',
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: '系统设置',
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: '退出登录',
    },
  ];

  const notificationMenuItems: MenuProps['items'] = [
    {
      key: '1',
      label: '您有3个新的工单待处理',
    },
    {
      key: '2',
      label: '系统维护通知：今晚22:00-23:00',
    },
    {
      key: '3',
      label: 'AI服务响应时间略有延迟',
    },
  ];

  return (
    <Header style={{ 
      background: '#fff', 
      padding: '0 16px', 
      borderBottom: '1px solid #f0f0f0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        <div style={{ 
          fontSize: '20px', 
          fontWeight: 'bold', 
          color: '#1890ff' 
        }}>
          CIA 客服系统
        </div>
        <Search
          placeholder="全局搜索工单、客户、知识..."
          style={{ width: 300 }}
          prefix={<SearchOutlined />}
        />
      </div>

      <Space size="middle">
        <Dropdown 
          menu={{ items: notificationMenuItems }} 
          placement="bottomRight"
          trigger={['click']}
        >
          <Button type="text" shape="circle" size="large">
            <Badge count={3} size="small">
              <BellOutlined style={{ fontSize: '18px' }} />
            </Badge>
          </Button>
        </Dropdown>

        <Dropdown 
          menu={{ items: userMenuItems }} 
          placement="bottomRight"
          trigger={['click']}
        >
          <Space style={{ cursor: 'pointer' }}>
            <Avatar src="/avatars/current-user.jpg" />
            <div>
              <div style={{ fontSize: '14px', fontWeight: 500 }}>张小明</div>
              <div style={{ fontSize: '12px', color: '#666' }}>在线</div>
            </div>
          </Space>
        </Dropdown>
      </Space>
    </Header>
  );
};

export default GlobalNavigation;