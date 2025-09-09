import React from 'react';
import { Layout, Row, Col } from 'antd';
import SampleTicketList from '../../components/quality-control/SampleTicketList';
import QcDetails from '../../components/quality-control/QcDetails';
import QcReport from '../../components/quality-control/QcReport';

const { Content } = Layout;

const QualityControl: React.FC = () => {
  const [selectedTicketId, setSelectedTicketId] = React.useState<string | null>('qc-1');
  const [activeTab, setActiveTab] = React.useState('list');

  const renderContent = () => {
    if (activeTab === 'reports') {
      return (
        <div style={{ padding: '16px' }}>
          <QcReport />
        </div>
      );
    }

    return (
      <Row gutter={16} style={{ height: '100%' }}>
        <Col span={8}>
          <SampleTicketList 
            selectedTicketId={selectedTicketId}
            onSelectTicket={setSelectedTicketId}
            onTabChange={setActiveTab}
            activeTab={activeTab}
          />
        </Col>
        <Col span={16}>
          {selectedTicketId && (
            <QcDetails ticketId={selectedTicketId} />
          )}
        </Col>
      </Row>
    );
  };

  return (
    <Layout style={{ height: '100%' }}>
      <Content style={{ padding: '16px' }}>
        {renderContent()}
      </Content>
    </Layout>
  );
};

export default QualityControl;