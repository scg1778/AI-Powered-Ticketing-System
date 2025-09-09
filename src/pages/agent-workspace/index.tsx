import React from 'react';
import { Layout } from 'antd';
import Sidebar from '../../components/agent-workspace/Sidebar';
import TicketList from '../../components/agent-workspace/TicketList';
import TicketDetailWithAI from '../../components/agent-workspace/TicketDetailWithAI';

const { Content } = Layout;

const AgentWorkspace: React.FC = () => {
  return (
    <Layout style={{ height: '100%' }}>
      <Sidebar />
      <Content style={{ padding: '16px', display: 'flex', gap: '16px' }}>
        <div style={{ flex: 1 }}>
          <TicketList />
        </div>
        <div style={{ flex: 1 }}>
          <TicketDetailWithAI />
        </div>
      </Content>
    </Layout>
  );
};

export default AgentWorkspace;