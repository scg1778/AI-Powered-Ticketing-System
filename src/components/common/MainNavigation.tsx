import React from 'react';
import { Layout, Menu, Button } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  CustomerServiceOutlined,
  BookOutlined,
  BarChartOutlined,
  SettingOutlined,
  AuditOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined
} from '@ant-design/icons';

const { Header } = Layout;

interface MainNavigationProps {
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

const MainNavigation: React.FC<MainNavigationProps> = ({ 
  collapsed = false, 
  onToggleCollapse 
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      key: '/agent-workspace',
      icon: <CustomerServiceOutlined />,
      label: '客服工作台',
    },
    {
      key: '/knowledge-base',
      icon: <BookOutlined />,
      label: '知识库',
    },
    {
      key: '/analytics-dashboard',
      icon: <BarChartOutlined />,
      label: '数据分析',
    },
    {
      key: '/system-config',
      icon: <SettingOutlined />,
      label: '系统配置',
    },
    {
      key: '/quality-control',
      icon: <AuditOutlined />,
      label: '质检',
    },
  ];

  const handleMenuClick = ({ key }: { key: string }) => {
    navigate(key);
  };

  return (
    <Header style={{ 
      background: '#fff', 
      padding: '0 16px', 
      borderBottom: '1px solid #f0f0f0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        {onToggleCollapse && (
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={onToggleCollapse}
          />
        )}
        
        <div style={{ 
          fontSize: '18px', 
          fontWeight: 'bold', 
          color: '#1890ff',
          minWidth: '180px'
        }}>
          CIA 客服系统
        </div>

        <Menu
          mode="horizontal"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={handleMenuClick}
          style={{ 
            borderBottom: 'none',
            minWidth: '500px'
          }}
        />
      </div>

      <div style={{ 
        fontSize: '12px', 
        color: '#666',
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      }}>
        <span>当前页面:</span>
        <strong>
          {menuItems.find(item => item.key === location.pathname)?.label || '未知'}
        </strong>
      </div>
    </Header>
  );
};

export default MainNavigation;