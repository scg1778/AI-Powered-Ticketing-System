import React from 'react';
import { Layout } from 'antd';
import TopSearchBar from '../../components/knowledge-base/TopSearchBar';
import LeftCategoryNav from '../../components/knowledge-base/LeftCategoryNav';
import KnowledgeList from '../../components/knowledge-base/KnowledgeList';

const { Sider, Content } = Layout;

const KnowledgeBase: React.FC = () => {
  return (
    <Layout style={{ height: '100%' }}>
      <TopSearchBar />
      <Layout style={{ flex: 1 }}>
        <Sider width={280} theme="light" style={{ borderRight: '1px solid #f0f0f0' }}>
          <LeftCategoryNav />
        </Sider>
        <Content style={{ padding: '16px' }}>
          <KnowledgeList />
        </Content>
      </Layout>
    </Layout>
  );
};

export default KnowledgeBase;