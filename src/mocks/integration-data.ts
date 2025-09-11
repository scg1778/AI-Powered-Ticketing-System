import { 
  Integration, 
  Webhook, 
  APIKey, 
  ExternalService, 
  SyncStatus, 
  IntegrationLog,
  ConnectorConfig,
  DataMapping 
} from '../types/integrations';

export const mockIntegrations: Integration[] = [
  {
    id: 'integration-1',
    name: 'Slack工作空间集成',
    description: '将工单通知和更新同步到Slack频道，提升团队协作效率',
    type: 'notification',
    category: 'communication',
    provider: 'slack',
    status: 'active',
    version: '2.1.0',
    configuration: {
      workspaceUrl: 'https://yourcompany.slack.com',
      defaultChannel: '#customer-support',
      notificationChannels: {
        urgent: '#urgent-tickets',
        vip: '#vip-customers',
        escalated: '#escalations'
      },
      mentionUsers: {
        urgent: ['@channel'],
        escalated: ['@supervisor']
      },
      messageFormat: {
        newTicket: '🎫 新工单: {subject} - 来自 {customer} ({priority})',
        updatedTicket: '📝 工单更新: {subject} - 状态: {status}',
        resolvedTicket: '✅ 工单已解决: {subject} - 用时: {duration}'
      }
    },
    permissions: {
      scopes: ['channels:read', 'chat:write', 'users:read'],
      webhook: true,
      readOnly: false
    },
    authentication: {
      type: 'oauth2',
      tokenType: 'bot',
      expiresAt: '2024-12-31T23:59:59Z',
      lastRefreshed: '2024-01-15T10:30:00Z'
    },
    syncSettings: {
      enabled: true,
      frequency: 'real_time',
      syncDirection: 'outbound',
      batchSize: 50,
      retryPolicy: {
        maxAttempts: 3,
        backoffStrategy: 'exponential',
        baseDelay: 1000
      }
    },
    healthStatus: {
      status: 'healthy',
      lastCheck: '2024-01-15T16:30:00Z',
      uptime: 99.8,
      averageResponseTime: 145,
      errorRate: 0.02
    },
    usage: {
      totalRequests: 5678,
      successfulRequests: 5567,
      failedRequests: 111,
      lastUsed: '2024-01-15T16:25:00Z',
      monthlyQuota: 10000,
      currentUsage: 5678
    },
    createdAt: '2024-01-01T09:00:00Z',
    updatedAt: '2024-01-15T14:20:00Z',
    createdBy: {
      id: 'admin-1',
      name: '系统管理员'
    }
  },
  {
    id: 'integration-2',
    name: 'Salesforce CRM同步',
    description: '双向同步客户信息和销售数据，实现统一的客户视图',
    type: 'crm',
    category: 'data_sync',
    provider: 'salesforce',
    status: 'active',
    version: '3.5.2',
    configuration: {
      instanceUrl: 'https://yourcompany.salesforce.com',
      apiVersion: '58.0',
      objectMappings: {
        customers: {
          source: 'Customer__c',
          fields: {
            name: 'Name',
            email: 'Email__c',
            phone: 'Phone__c',
            level: 'Customer_Level__c',
            accountManager: 'Account_Manager__c'
          }
        },
        tickets: {
          source: 'Case',
          fields: {
            subject: 'Subject',
            description: 'Description',
            priority: 'Priority',
            status: 'Status',
            contactId: 'ContactId'
          }
        }
      },
      syncRules: [
        {
          object: 'Customer__c',
          direction: 'bidirectional',
          conditions: [
            {
              field: 'Type',
              operator: 'equals',
              value: 'Support'
            }
          ]
        }
      ]
    },
    permissions: {
      scopes: ['api', 'refresh_token', 'offline_access'],
      webhook: true,
      readOnly: false
    },
    authentication: {
      type: 'oauth2',
      tokenType: 'bearer',
      expiresAt: '2024-07-15T10:30:00Z',
      lastRefreshed: '2024-01-14T16:45:00Z'
    },
    syncSettings: {
      enabled: true,
      frequency: 'scheduled',
      schedule: {
        interval: 'hourly',
        timezone: 'Asia/Shanghai'
      },
      syncDirection: 'bidirectional',
      conflictResolution: 'last_modified_wins',
      batchSize: 100
    },
    healthStatus: {
      status: 'healthy',
      lastCheck: '2024-01-15T16:00:00Z',
      uptime: 99.5,
      averageResponseTime: 2340,
      errorRate: 0.05
    },
    usage: {
      totalRequests: 12456,
      successfulRequests: 12234,
      failedRequests: 222,
      lastUsed: '2024-01-15T15:30:00Z',
      dailyQuota: 5000,
      currentUsage: 1234
    },
    createdAt: '2023-12-15T10:00:00Z',
    updatedAt: '2024-01-14T16:45:00Z'
  },
  {
    id: 'integration-3',
    name: 'Jira项目管理',
    description: '将工单转换为Jira任务，跟踪开发和修复进度',
    type: 'project_management',
    category: 'workflow',
    provider: 'jira',
    status: 'configured',
    version: '1.3.0',
    configuration: {
      baseUrl: 'https://yourcompany.atlassian.net',
      defaultProject: 'SUPPORT',
      issueTypeMappings: {
        bug: 'Bug',
        feature_request: 'Story',
        improvement: 'Task',
        urgent: 'Epic'
      },
      priorityMappings: {
        low: 'Low',
        normal: 'Medium',
        high: 'High',
        urgent: 'Highest'
      },
      autoCreateConditions: [
        {
          field: 'tags',
          operator: 'contains',
          value: 'bug'
        },
        {
          field: 'priority',
          operator: 'equals',
          value: 'urgent'
        }
      ]
    },
    permissions: {
      scopes: ['read:jira-work', 'write:jira-work', 'manage:jira-webhook'],
      webhook: true,
      readOnly: false
    },
    authentication: {
      type: 'api_token',
      username: 'admin@yourcompany.com',
      lastValidated: '2024-01-10T14:20:00Z'
    },
    syncSettings: {
      enabled: false,
      frequency: 'manual',
      syncDirection: 'outbound'
    },
    healthStatus: {
      status: 'warning',
      lastCheck: '2024-01-15T15:45:00Z',
      uptime: 95.2,
      averageResponseTime: 3200,
      errorRate: 0.12,
      issues: [
        {
          code: 'RATE_LIMIT',
          message: '接近API速率限制',
          severity: 'warning',
          occurredAt: '2024-01-15T15:30:00Z'
        }
      ]
    },
    usage: {
      totalRequests: 892,
      successfulRequests: 784,
      failedRequests: 108,
      lastUsed: '2024-01-14T11:20:00Z',
      monthlyQuota: 2000,
      currentUsage: 892
    },
    createdAt: '2024-01-05T15:30:00Z',
    updatedAt: '2024-01-10T14:20:00Z'
  }
];

export const mockWebhooks: Webhook[] = [
  {
    id: 'webhook-1',
    name: 'Slack通知Webhook',
    description: '向Slack发送工单状态更新通知',
    url: 'https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXXXXXX',
    method: 'POST',
    events: ['ticket.created', 'ticket.updated', 'ticket.resolved'],
    status: 'active',
    integrationId: 'integration-1',
    headers: {
      'Content-Type': 'application/json',
      'User-Agent': 'TicketingSystem/1.0'
    },
    payload: {
      template: {
        text: 'Ticket {ticket.subject} has been {event.action}',
        channel: '{config.channel}',
        username: 'Ticket Bot',
        icon_emoji: ':ticket:'
      },
      variables: {
        'config.channel': '#customer-support',
        'event.action': 'created|updated|resolved'
      }
    },
    security: {
      signatureHeader: 'X-Slack-Signature',
      secretKey: 'sk_xxxxxxxxxxxxxxxx',
      signatureVersion: 'v0',
      verifySSL: true
    },
    retryPolicy: {
      maxAttempts: 3,
      backoffStrategy: 'exponential',
      baseDelay: 1000,
      maxDelay: 30000
    },
    timeout: 10000,
    filters: [
      {
        field: 'ticket.priority',
        operator: 'in',
        value: ['high', 'urgent']
      }
    ],
    statistics: {
      totalCalls: 1245,
      successfulCalls: 1189,
      failedCalls: 56,
      averageResponseTime: 234,
      lastSuccessAt: '2024-01-15T16:20:00Z',
      lastFailureAt: '2024-01-12T09:15:00Z'
    },
    createdAt: '2024-01-01T10:00:00Z',
    updatedAt: '2024-01-15T14:30:00Z'
  },
  {
    id: 'webhook-2',
    name: 'CRM数据同步',
    description: '客户信息变更时同步到CRM系统',
    url: 'https://api.salesforce.com/webhook/customer-sync',
    method: 'POST',
    events: ['customer.created', 'customer.updated'],
    status: 'active',
    integrationId: 'integration-2',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer {auth.token}',
      'Salesforce-Version': '58.0'
    },
    payload: {
      template: {
        action: '{event.type}',
        customer: '{customer}',
        timestamp: '{event.timestamp}'
      }
    },
    security: {
      signatureHeader: 'X-SF-Signature',
      verifySSL: true
    },
    retryPolicy: {
      maxAttempts: 5,
      backoffStrategy: 'linear',
      baseDelay: 2000
    },
    timeout: 30000,
    statistics: {
      totalCalls: 567,
      successfulCalls: 534,
      failedCalls: 33,
      averageResponseTime: 1890,
      lastSuccessAt: '2024-01-15T15:45:00Z',
      lastFailureAt: '2024-01-13T14:22:00Z'
    },
    createdAt: '2023-12-20T11:30:00Z',
    updatedAt: '2024-01-12T16:40:00Z'
  }
];

export const mockAPIKeys: APIKey[] = [
  {
    id: 'api-key-1',
    name: 'Slack Integration Key',
    description: 'API密钥用于Slack工作空间集成',
    key: '**1234-123456789012-XXXXXXXXXXXXXXXX',
    keyPreview: 'xoxb-***...***StUvWx',
    type: 'bearer',
    scope: ['channels:read', 'chat:write', 'users:read'],
    integrationId: 'integration-1',
    status: 'active',
    permissions: {
      read: true,
      write: true,
      admin: false
    },
    rateLimit: {
      requestsPerMinute: 60,
      requestsPerHour: 3600,
      currentUsage: {
        minute: 12,
        hour: 245
      }
    },
    usage: {
      totalRequests: 15678,
      lastUsed: '2024-01-15T16:28:00Z',
      createdRequests: 234,
      errorRequests: 12
    },
    expiresAt: '2024-12-31T23:59:59Z',
    lastRotated: '2024-01-01T00:00:00Z',
    rotationPolicy: {
      autoRotate: true,
      rotationInterval: 365, // 天
      notifyBefore: 30 // 过期前30天通知
    },
    ipWhitelist: [
      '192.168.1.0/24',
      '10.0.0.0/8'
    ],
    metadata: {
      environment: 'production',
      service: 'slack-integration',
      version: '2.1.0'
    },
    createdAt: '2024-01-01T09:15:00Z',
    createdBy: {
      id: 'admin-1',
      name: '系统管理员'
    }
  },
  {
    id: 'api-key-2',
    name: 'Salesforce API Token',
    description: 'OAuth令牌用于Salesforce CRM集成',
    key: 'sf_oauth_token_xxxxxxxxxxxxxxxxxxxxxxxx',
    keyPreview: 'sf_oauth_***...***xxxxxxxx',
    type: 'oauth',
    scope: ['api', 'refresh_token', 'offline_access'],
    integrationId: 'integration-2',
    status: 'active',
    permissions: {
      read: true,
      write: true,
      admin: true
    },
    rateLimit: {
      requestsPerDay: 5000,
      currentUsage: {
        day: 1234
      }
    },
    usage: {
      totalRequests: 45678,
      lastUsed: '2024-01-15T15:42:00Z',
      createdRequests: 567,
      errorRequests: 45
    },
    expiresAt: '2024-07-15T10:30:00Z',
    refreshToken: 'sf_refresh_token_yyyyyyyyyyyyyyyyyyyy',
    lastRefreshed: '2024-01-14T16:45:00Z',
    autoRefresh: true,
    createdAt: '2023-12-15T10:15:00Z'
  }
];

export const mockExternalServices: ExternalService[] = [
  {
    id: 'service-1',
    name: 'Slack API',
    description: 'Slack工作空间API服务',
    provider: 'slack',
    baseUrl: 'https://slack.com/api',
    version: 'v1',
    status: 'operational',
    healthCheck: {
      endpoint: 'https://slack.com/api/api.test',
      method: 'GET',
      expectedStatus: 200,
      interval: 300, // 5分钟检查一次
      timeout: 10000,
      lastCheck: '2024-01-15T16:30:00Z',
      consecutiveSuccesses: 288,
      consecutiveFailures: 0
    },
    performance: {
      uptime: 99.98,
      averageResponseTime: 145,
      p95ResponseTime: 234,
      errorRate: 0.02,
      lastIncident: '2023-12-20T08:30:00Z',
      incidentDuration: 15 // 分钟
    },
    authentication: {
      type: 'oauth2',
      tokenEndpoint: 'https://slack.com/api/oauth.v2.access',
      authorizationEndpoint: 'https://slack.com/oauth/v2/authorize'
    },
    rateLimit: {
      globalLimit: {
        requestsPerMinute: 60,
        burstLimit: 100
      },
      methodLimits: {
        'chat.postMessage': { requestsPerMinute: 1 },
        'conversations.list': { requestsPerMinute: 20 }
      }
    },
    documentation: {
      apiReference: 'https://api.slack.com/web',
      webhookGuide: 'https://api.slack.com/messaging/webhooks',
      changelog: 'https://api.slack.com/changelog'
    },
    supportContact: {
      email: 'developers@slack.com',
      documentation: 'https://api.slack.com/support'
    }
  },
  {
    id: 'service-2',
    name: 'Salesforce API',
    description: 'Salesforce CRM平台API',
    provider: 'salesforce',
    baseUrl: 'https://yourcompany.salesforce.com/services/data',
    version: 'v58.0',
    status: 'degraded',
    healthCheck: {
      endpoint: 'https://yourcompany.salesforce.com/services/data/v58.0/',
      method: 'GET',
      expectedStatus: 200,
      interval: 600, // 10分钟检查一次
      timeout: 30000,
      lastCheck: '2024-01-15T16:20:00Z',
      consecutiveSuccesses: 0,
      consecutiveFailures: 2,
      lastFailureReason: 'API rate limit exceeded'
    },
    performance: {
      uptime: 99.2,
      averageResponseTime: 2340,
      p95ResponseTime: 5670,
      errorRate: 0.08,
      lastIncident: '2024-01-14T14:20:00Z',
      incidentDuration: 45
    },
    authentication: {
      type: 'oauth2',
      tokenEndpoint: 'https://login.salesforce.com/services/oauth2/token',
      authorizationEndpoint: 'https://login.salesforce.com/services/oauth2/authorize'
    },
    rateLimit: {
      globalLimit: {
        requestsPerDay: 5000,
        requestsPerHour: 1000
      }
    },
    documentation: {
      apiReference: 'https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/',
      changelog: 'https://developer.salesforce.com/docs/atlas.en-us.238.0.api_rest.meta/api_rest/release_notes.htm'
    }
  }
];

export const mockSyncStatuses: SyncStatus[] = [
  {
    id: 'sync-1',
    integrationId: 'integration-2',
    integration: mockIntegrations[1],
    type: 'full_sync',
    status: 'completed',
    direction: 'bidirectional',
    startedAt: '2024-01-15T14:00:00Z',
    completedAt: '2024-01-15T14:45:00Z',
    duration: 2700, // 45分钟
    progress: 100,
    statistics: {
      totalRecords: 1250,
      processedRecords: 1250,
      successfulRecords: 1198,
      failedRecords: 52,
      skippedRecords: 0,
      createdRecords: 45,
      updatedRecords: 1153,
      deletedRecords: 0
    },
    errors: [
      {
        recordId: 'cust-789',
        error: 'Field validation failed: Email format invalid',
        code: 'VALIDATION_ERROR',
        severity: 'warning'
      },
      {
        recordId: 'cust-890',
        error: 'Record not found in target system',
        code: 'NOT_FOUND',
        severity: 'error'
      }
    ],
    summary: {
      message: '同步基本完成，少量记录因数据格式问题跳过',
      recommendations: [
        '检查邮箱格式验证规则',
        '确认目标系统中记录的存在性'
      ]
    },
    nextScheduledSync: '2024-01-15T16:00:00Z',
    triggeredBy: {
      type: 'schedule',
      userId: null
    }
  },
  {
    id: 'sync-2',
    integrationId: 'integration-1',
    integration: mockIntegrations[0],
    type: 'incremental',
    status: 'in_progress',
    direction: 'outbound',
    startedAt: '2024-01-15T16:30:00Z',
    progress: 67,
    currentPhase: 'processing_notifications',
    estimatedCompletion: '2024-01-15T16:45:00Z',
    statistics: {
      totalRecords: 45,
      processedRecords: 30,
      successfulRecords: 28,
      failedRecords: 2,
      skippedRecords: 0
    },
    triggeredBy: {
      type: 'event',
      event: 'ticket.created',
      userId: 'agent-1'
    }
  }
];

export const mockIntegrationLogs: IntegrationLog[] = [
  {
    id: 'log-1',
    integrationId: 'integration-1',
    timestamp: '2024-01-15T16:25:00Z',
    level: 'info',
    event: 'notification_sent',
    message: '成功向Slack频道#customer-support发送工单通知',
    details: {
      ticketId: 'TK-2024-001',
      channel: '#customer-support',
      messageId: 'slack-msg-12345',
      responseTime: 234
    },
    userId: 'agent-1',
    requestId: 'req-abc123'
  },
  {
    id: 'log-2',
    integrationId: 'integration-2',
    timestamp: '2024-01-15T15:30:00Z',
    level: 'error',
    event: 'sync_failed',
    message: 'Salesforce同步失败：API速率限制超出',
    details: {
      errorCode: 'RATE_LIMIT_EXCEEDED',
      retryAfter: 3600,
      affectedRecords: 15,
      httpStatus: 429
    },
    error: {
      type: 'RateLimitError',
      stack: 'Error: Rate limit exceeded...'
    },
    requestId: 'req-def456'
  },
  {
    id: 'log-3',
    integrationId: 'integration-1',
    timestamp: '2024-01-15T14:15:00Z',
    level: 'warning',
    event: 'webhook_retry',
    message: 'Webhook调用失败，正在重试（第2次）',
    details: {
      webhookId: 'webhook-1',
      attempt: 2,
      maxAttempts: 3,
      lastError: 'Connection timeout',
      nextRetryAt: '2024-01-15T14:17:00Z'
    },
    requestId: 'req-ghi789'
  }
];

export const mockConnectorConfigs: ConnectorConfig[] = [
  {
    id: 'connector-1',
    name: 'Slack消息连接器',
    type: 'webhook',
    integrationId: 'integration-1',
    source: {
      system: 'ticketing_system',
      entity: 'ticket',
      events: ['created', 'updated', 'resolved']
    },
    target: {
      system: 'slack',
      endpoint: 'https://hooks.slack.com/services/...',
      method: 'POST'
    },
    transformation: {
      mapping: [
        {
          source: 'ticket.subject',
          target: 'text',
          transform: 'prefix("🎫 新工单: ")'
        },
        {
          source: 'ticket.priority',
          target: 'color',
          transform: 'map({"high": "danger", "normal": "good", "low": "warning"})'
        }
      ],
      template: {
        text: '🎫 {ticket.subject}',
        attachments: [
          {
            color: '{priority_color}',
            fields: [
              {
                title: '客户',
                value: '{customer.name}',
                short: true
              },
              {
                title: '优先级',
                value: '{ticket.priority}',
                short: true
              }
            ]
          }
        ]
      }
    },
    filters: [
      {
        field: 'ticket.channel',
        operator: 'not_equals',
        value: 'internal'
      }
    ],
    status: 'active',
    lastModified: '2024-01-15T10:30:00Z'
  }
];

export const mockDataMappings: DataMapping[] = [
  {
    id: 'mapping-1',
    name: '客户数据映射',
    description: '工单系统客户数据到Salesforce联系人的字段映射',
    integrationId: 'integration-2',
    sourceSystem: 'ticketing_system',
    targetSystem: 'salesforce',
    sourceEntity: 'customer',
    targetEntity: 'Contact',
    mappings: [
      {
        sourceField: 'id',
        targetField: 'External_ID__c',
        type: 'direct',
        required: true,
        description: '客户唯一标识符'
      },
      {
        sourceField: 'name',
        targetField: 'Name',
        type: 'direct',
        required: true,
        validation: {
          maxLength: 255,
          pattern: '^[a-zA-Z\\s\\u4e00-\\u9fa5]+$'
        }
      },
      {
        sourceField: 'email',
        targetField: 'Email',
        type: 'direct',
        required: true,
        validation: {
          format: 'email'
        }
      },
      {
        sourceField: 'phone',
        targetField: 'Phone',
        type: 'transform',
        transformation: 'normalizePhone()',
        validation: {
          pattern: '^\\+?[1-9]\\d{1,14}$'
        }
      },
      {
        sourceField: 'level',
        targetField: 'Customer_Level__c',
        type: 'lookup',
        lookupTable: {
          'regular': 'Standard',
          'premium': 'Premium',
          'vip': 'VIP'
        },
        defaultValue: 'Standard'
      },
      {
        sourceField: 'lastContact',
        targetField: 'Last_Contact_Date__c',
        type: 'transform',
        transformation: 'formatDate("YYYY-MM-DD")'
      }
    ],
    reverseMapping: {
      enabled: true,
      conflicts: 'source_wins',
      excludeFields: ['CreatedDate', 'LastModifiedDate']
    },
    validation: {
      strictMode: false,
      skipInvalidRecords: true,
      logErrors: true
    },
    performance: {
      batchSize: 100,
      parallelProcessing: true,
      maxConcurrency: 5
    },
    createdAt: '2023-12-20T14:30:00Z',
    updatedAt: '2024-01-10T16:20:00Z'
  }
];