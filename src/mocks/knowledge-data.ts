import { KnowledgeItem, KnowledgeCategory, KnowledgeStats } from '../types/knowledge';

export const mockKnowledgeCategories: KnowledgeCategory[] = [
  {
    id: 'cat-1',
    name: '产品使用',
    icon: 'ProductOutlined',
    color: '#1890ff',
    sort: 1,
    children: [
      {
        id: 'cat-1-1',
        name: '基础功能',
        parentId: 'cat-1',
        sort: 1
      },
      {
        id: 'cat-1-2',
        name: '高级功能',
        parentId: 'cat-1',
        sort: 2
      }
    ]
  },
  {
    id: 'cat-2',
    name: '技术支持',
    icon: 'ToolOutlined',
    color: '#52c41a',
    sort: 2,
    children: [
      {
        id: 'cat-2-1',
        name: '登录问题',
        parentId: 'cat-2',
        sort: 1
      },
      {
        id: 'cat-2-2',
        name: '性能问题',
        parentId: 'cat-2',
        sort: 2
      }
    ]
  },
  {
    id: 'cat-3',
    name: '账单与付费',
    icon: 'DollarOutlined',
    color: '#faad14',
    sort: 3
  }
];

export const mockKnowledgeItems: KnowledgeItem[] = [
  {
    id: 'kb-1',
    title: '如何重置密码',
    content: `# 密码重置步骤

## 方法一：通过邮箱重置
1. 点击登录页面的"忘记密码"链接
2. 输入注册邮箱地址
3. 检查邮箱中的重置链接
4. 点击链接设置新密码

## 方法二：联系客服
如果无法通过邮箱重置，请联系客服：400-1234-567

## 注意事项
- 新密码需包含大小写字母和数字
- 密码长度不少于8位`,
    categoryId: 'cat-2-1',
    category: {
      id: 'cat-2-1',
      name: '登录问题',
      parentId: 'cat-2',
      sort: 1
    },
    status: 'published',
    tags: ['密码', '登录', '重置'],
    author: {
      id: 'author-1',
      name: '技术文档组',
      avatar: '/avatars/tech-writer.jpg'
    },
    channels: ['web', 'chat', 'email'],
    effectiveAt: '2024-01-01T00:00:00Z',
    viewCount: 1245,
    helpfulCount: 1100,
    unhelpfulCount: 45,
    clickRate: 0.78,
    helpfulRate: 0.96,
    createdAt: '2024-01-01T10:00:00Z',
    updatedAt: '2024-01-10T15:30:00Z',
    attachments: [
      {
        id: 'att-kb-1',
        name: '密码重置流程图.png',
        url: '/kb-attachments/password-reset-flow.png',
        type: 'image/png',
        size: 512000
      }
    ],
    variables: [
      {
        key: 'customer_name',
        label: '客户姓名',
        type: 'text',
        defaultValue: '尊敬的用户'
      },
      {
        key: 'support_phone',
        label: '客服电话',
        type: 'text',
        defaultValue: '400-1234-567'
      }
    ]
  },
  {
    id: 'kb-2',
    title: '产品功能介绍',
    content: `# 产品核心功能

## 1. 工单管理
- 多渠道工单收集
- 智能分类与分配
- SLA 监控

## 2. 知识库
- 富文本编辑
- 智能搜索
- 版本管理

## 3. 数据分析
- 实时统计
- 趋势分析  
- 团队效能

更多功能详情请查看产品手册。`,
    categoryId: 'cat-1-1',
    category: {
      id: 'cat-1-1',
      name: '基础功能',
      parentId: 'cat-1',
      sort: 1
    },
    status: 'published',
    tags: ['产品介绍', '功能'],
    author: {
      id: 'author-2',
      name: '产品经理',
      avatar: '/avatars/pm.jpg'
    },
    channels: ['web', 'email'],
    effectiveAt: '2024-01-01T00:00:00Z',
    viewCount: 856,
    helpfulCount: 723,
    unhelpfulCount: 33,
    clickRate: 0.65,
    helpfulRate: 0.96,
    createdAt: '2024-01-05T09:00:00Z',
    updatedAt: '2024-01-12T11:15:00Z',
    attachments: [],
    variables: []
  }
];

export const mockKnowledgeStats: KnowledgeStats = {
  totalCount: 127,
  publishedCount: 98,
  draftCount: 29,
  viewCount: 15678,
  helpfulRate: 0.94,
  categoryStats: [
    {
      categoryId: 'cat-1',
      categoryName: '产品使用',
      count: 45
    },
    {
      categoryId: 'cat-2', 
      categoryName: '技术支持',
      count: 38
    },
    {
      categoryId: 'cat-3',
      categoryName: '账单与付费',
      count: 15
    }
  ]
};