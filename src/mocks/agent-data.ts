import { Ticket, Customer, User, AIInsight, AIReply, TicketStats } from '../types/agent';

export const mockUsers: User[] = [
  {
    id: '1',
    name: '张小明',
    email: 'zhang@example.com',
    avatar: '/avatars/zhang.jpg',
    status: 'online',
    role: 'agent'
  },
  {
    id: '2',
    name: '李小红',
    email: 'li@example.com',
    avatar: '/avatars/li.jpg',
    status: 'away',
    role: 'agent'
  },
  {
    id: '3',
    name: '王主管',
    email: 'wang@example.com',
    avatar: '/avatars/wang.jpg',
    status: 'online',
    role: 'supervisor'
  }
];

export const mockCustomers: Customer[] = [
  {
    id: 'cust-1',
    name: '科技有限公司',
    email: 'contact@tech.com',
    phone: '13800138000',
    level: 'vip',
    tags: ['企业客户', '付费用户'],
    lastContact: '2024-01-15T10:30:00Z'
  },
  {
    id: 'cust-2',
    name: '个人用户A',
    email: 'user@personal.com',
    level: 'regular',
    tags: ['免费用户'],
    lastContact: '2024-01-14T16:20:00Z'
  }
];

export const mockTickets: Ticket[] = [
  {
    id: 'TK-2024-001',
    customerId: 'cust-1',
    customer: mockCustomers[0],
    subject: '无法登录系统',
    content: '用户反馈无法正常登录系统，提示密码错误',
    priority: 'high',
    status: 'open',
    assigneeId: '1',
    assignee: mockUsers[0],
    tags: ['登录问题', '紧急'],
    channel: 'email',
    createdAt: '2024-01-15T09:00:00Z',
    updatedAt: '2024-01-15T10:30:00Z',
    firstResponseAt: '2024-01-15T09:15:00Z',
    slaDeadline: '2024-01-15T17:00:00Z',
    attachments: [
      {
        id: 'att-1',
        name: '错误截图.png',
        url: '/attachments/error-screenshot.png',
        size: 1024000,
        type: 'image/png',
        uploadedAt: '2024-01-15T09:00:00Z'
      }
    ]
  },
  {
    id: 'TK-2024-002',
    customerId: 'cust-2',
    customer: mockCustomers[1],
    subject: '功能咨询',
    content: '咨询产品功能详情',
    priority: 'normal',
    status: 'new',
    tags: ['咨询'],
    channel: 'chat',
    createdAt: '2024-01-15T11:00:00Z',
    updatedAt: '2024-01-15T11:00:00Z',
    slaDeadline: '2024-01-16T11:00:00Z',
    attachments: []
  }
];

export const mockAIInsights: AIInsight[] = [
  {
    id: 'insight-1',
    ticketId: 'TK-2024-001',
    type: 'sentiment',
    content: '客户情绪：略显急躁，建议优先处理',
    confidence: 0.85,
    createdAt: '2024-01-15T09:05:00Z'
  },
  {
    id: 'insight-2',
    ticketId: 'TK-2024-001',
    type: 'category',
    content: '分类：技术支持 > 登录问题',
    confidence: 0.92,
    createdAt: '2024-01-15T09:05:00Z'
  }
];

export const mockAIReplies: AIReply[] = [
  {
    id: 'reply-1',
    ticketId: 'TK-2024-001',
    content: '您好！关于登录问题，请尝试以下步骤：1. 清除浏览器缓存 2. 重置密码 3. 联系技术支持。如有其他问题，请随时联系我们。',
    confidence: 0.78,
    references: ['KB-001', 'KB-015'],
    status: 'pending',
    createdAt: '2024-01-15T09:10:00Z'
  }
];

export const mockTicketStats: TicketStats = {
  total: 156,
  new: 12,
  open: 34,
  pending: 8,
  resolved: 89,
  closed: 13,
  overdue: 5
};