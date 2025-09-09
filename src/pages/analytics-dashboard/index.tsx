import React from 'react';
import { Layout, Row, Col } from 'antd';
import TopFilter from '../../components/analytics-dashboard/TopFilter';
import KPICards from '../../components/analytics-dashboard/KPICards';
import TrendCharts from '../../components/analytics-dashboard/TrendCharts';
import TeamRank from '../../components/analytics-dashboard/TeamRank';
import AIEfficiency from '../../components/analytics-dashboard/AIEfficiency';
import RealtimeMonitor from '../../components/analytics-dashboard/RealtimeMonitor';

const { Content } = Layout;

const AnalyticsDashboard: React.FC = () => {
  return (
    <Layout style={{ height: '100%' }}>
      <TopFilter />
      <Content style={{ padding: '16px', overflow: 'auto' }}>
        <Row gutter={[16, 16]}>
          <Col span={24}>
            <KPICards />
          </Col>
          <Col span={16}>
            <TrendCharts />
          </Col>
          <Col span={8}>
            <TeamRank />
          </Col>
          <Col span={12}>
            <AIEfficiency />
          </Col>
          <Col span={12}>
            <RealtimeMonitor />
          </Col>
        </Row>
      </Content>
    </Layout>
  );
};

export default AnalyticsDashboard;