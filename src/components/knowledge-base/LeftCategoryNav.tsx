import React from 'react';
import { Tree, Card, Tag, Typography, Space, Statistic } from 'antd';
import { 
  FolderOutlined, 
  FileTextOutlined,
  ClockCircleOutlined 
} from '@ant-design/icons';
import { mockKnowledgeCategories, mockKnowledgeStats } from '../../mocks/knowledge-data';

const { Text } = Typography;

const LeftCategoryNav: React.FC = () => {
  const buildTreeData = (categories: typeof mockKnowledgeCategories) => {
    return categories.map(category => ({
      key: category.id,
      title: (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <FolderOutlined style={{ color: category.color }} />
          <span>{category.name}</span>
          <Text type="secondary" style={{ fontSize: '12px' }}>
            ({mockKnowledgeStats.categoryStats.find(s => s.categoryId === category.id)?.count || 0})
          </Text>
        </div>
      ),
      children: category.children?.map(child => ({
        key: child.id,
        title: (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FileTextOutlined style={{ color: '#666' }} />
            <span>{child.name}</span>
          </div>
        ),
      })),
    }));
  };

  const recentUpdates = [
    { title: '如何重置密码', time: '2小时前' },
    { title: '产品功能介绍', time: '1天前' },
    { title: '账单说明文档', time: '3天前' },
  ];

  const popularTags = [
    { name: '密码', count: 24 },
    { name: '登录', count: 18 },
    { name: '功能', count: 15 },
    { name: '账单', count: 12 },
    { name: '技术', count: 9 },
  ];

  return (
    <div style={{ padding: '16px' }}>
      <Space direction="vertical" style={{ width: '100%' }} size="middle">
        <Card size="small" title="知识分类">
          <Tree
            showLine={{ showLeafIcon: false }}
            defaultExpandAll
            treeData={buildTreeData(mockKnowledgeCategories)}
            style={{ fontSize: '13px' }}
          />
        </Card>

        <Card size="small" title="统计概览">
          <Space direction="vertical" style={{ width: '100%' }} size="small">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <Statistic 
                title="总计" 
                value={mockKnowledgeStats.totalCount}
                valueStyle={{ fontSize: '16px' }}
              />
              <Statistic 
                title="已发布" 
                value={mockKnowledgeStats.publishedCount}
                valueStyle={{ fontSize: '16px', color: '#52c41a' }}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <Statistic 
                title="草稿" 
                value={mockKnowledgeStats.draftCount}
                valueStyle={{ fontSize: '16px', color: '#faad14' }}
              />
              <Statistic 
                title="有用率" 
                value={mockKnowledgeStats.helpfulRate * 100}
                precision={1}
                suffix="%"
                valueStyle={{ fontSize: '16px', color: '#1890ff' }}
              />
            </div>
          </Space>
        </Card>

        <Card size="small" title="热门标签">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
            {popularTags.map(tag => (
              <Tag 
                key={tag.name} 
                style={{ cursor: 'pointer', marginBottom: '4px' }}
              >
                {tag.name} ({tag.count})
              </Tag>
            ))}
          </div>
        </Card>

        <Card 
          size="small" 
          title={
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <ClockCircleOutlined />
              <span>最近更新</span>
            </div>
          }
        >
          <Space direction="vertical" style={{ width: '100%' }} size="small">
            {recentUpdates.map((item, index) => (
              <div key={index} style={{ 
                cursor: 'pointer',
                padding: '4px 0',
                borderBottom: index < recentUpdates.length - 1 ? '1px solid #f5f5f5' : 'none'
              }}>
                <div style={{ fontSize: '13px', fontWeight: 500 }}>
                  {item.title}
                </div>
                <Text type="secondary" style={{ fontSize: '12px' }}>
                  {item.time}
                </Text>
              </div>
            ))}
          </Space>
        </Card>
      </Space>
    </div>
  );
};

export default LeftCategoryNav;