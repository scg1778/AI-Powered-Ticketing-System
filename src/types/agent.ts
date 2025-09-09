export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  status: 'online' | 'away' | 'busy' | 'offline';
  role: 'agent' | 'supervisor' | 'admin';
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone?: string;
  level: 'vip' | 'regular' | 'new';
  tags: string[];
  lastContact?: string;
}

export interface Ticket {
  id: string;
  customerId: string;
  customer: Customer;
  subject: string;
  content: string;
  priority: 'low' | 'normal' | 'high' | 'urgent';
  status: 'new' | 'open' | 'pending' | 'resolved' | 'closed';
  assigneeId?: string;
  assignee?: User;
  tags: string[];
  channel: 'email' | 'chat' | 'phone' | 'social';
  createdAt: string;
  updatedAt: string;
  firstResponseAt?: string;
  resolvedAt?: string;
  slaDeadline?: string;
  attachments: Attachment[];
}

export interface Attachment {
  id: string;
  name: string;
  url: string;
  size: number;
  type: string;
  uploadedAt: string;
}

export interface AIInsight {
  id: string;
  ticketId: string;
  type: 'summary' | 'sentiment' | 'category' | 'priority' | 'suggestion';
  content: string;
  confidence: number;
  references?: string[];
  createdAt: string;
}

export interface AIReply {
  id: string;
  ticketId: string;
  content: string;
  confidence: number;
  references: string[];
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
}

export interface TicketStats {
  total: number;
  new: number;
  open: number;
  pending: number;
  resolved: number;
  closed: number;
  overdue: number;
}

export interface FilterOptions {
  status?: string[];
  priority?: string[];
  tags?: string[];
  assignee?: string[];
  channel?: string[];
  dateRange?: [string, string];
}