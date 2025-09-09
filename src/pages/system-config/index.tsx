import React from 'react';
import { Layout, Row, Col } from 'antd';
import LeftMenu from '../../components/system-config/LeftMenu';
import RouteRules from '../../components/system-config/RouteRules';
import TemplateManager from '../../components/system-config/TemplateManager';
import ModelSettings from '../../components/system-config/ModelSettings';

const { Sider, Content } = Layout;

const SystemConfig: React.FC = () => {
  const [activeSection, setActiveSection] = React.useState('routes');

  const renderContent = () => {
    switch (activeSection) {
      case 'routes':
        return <RouteRules />;
      case 'templates':
        return <TemplateManager />;
      case 'models':
        return <ModelSettings />;
      default:
        return <RouteRules />;
    }
  };

  return (
    <Layout style={{ height: '100%' }}>
      <Sider width={280} theme="light" style={{ borderRight: '1px solid #f0f0f0' }}>
        <LeftMenu activeSection={activeSection} onSectionChange={setActiveSection} />
      </Sider>
      <Content style={{ padding: '16px', overflow: 'auto' }}>
        {renderContent()}
      </Content>
    </Layout>
  );
};

export default SystemConfig;