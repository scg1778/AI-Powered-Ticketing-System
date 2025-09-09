import React, { useState } from 'react';
import { Layout } from 'antd';
import { Outlet } from 'react-router-dom';
import MainNavigation from '../components/common/MainNavigation';

const { Content } = Layout;

const MainLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);

  const toggleCollapse = () => {
    setCollapsed(!collapsed);
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <MainNavigation 
        collapsed={collapsed} 
        onToggleCollapse={toggleCollapse}
      />
      <Content style={{ flex: 1 }}>
        <Outlet />
      </Content>
    </Layout>
  );
};

export default MainLayout;