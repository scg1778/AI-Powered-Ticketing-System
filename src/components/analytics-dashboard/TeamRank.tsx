import React from 'react';
import { Card, List, Avatar, Progress, Typography, Space, Tag } from 'antd';
import { 
  TrophyOutlined, 
  UserOutlined, 
  ClockCircleOutlined,
  CheckCircleOutlined,
  StarOutlined
} from '@ant-design/icons';
import { mockTeamMembers } from '../../mocks/analytics-data';

const { Text, Title } = Typography;

const TeamRank: React.FC = () => {
  const getRankColor = (rank: number) => {
    if (rank === 1) return '#ffd700';
    if (rank === 2) return '#c0c0c0'; 
    if (rank === 3) return '#cd7f32';
    return '#d9d9d9';
  };

  const getRankIcon = (rank: number) => {
    if (rank <= 3) {
      return <TrophyOutlined style={{ color: getRankColor(rank), fontSize: '16px' }} />;
    }
    return <span style={{ fontSize: '14px', fontWeight: 'bold', color: '#666' }}>{rank}</span>;
  };

  return (
    <Card 
      title={
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <TrophyOutlined />
          <span>团队排名</span>
        </div>
      }
      size="small"
      extra={
        <Text type="secondary" style={{ fontSize: '12px' }}>
          本月数据
        </Text>
      }
    >
      <List
        dataSource={mockTeamMembers}
        renderItem={(member, index) => (
          <List.Item style={{ padding: '12px 0', borderBottom: index < mockTeamMembers.length - 1 ? '1px solid #f5f5f5' : 'none' }}>
            <div style={{ display: 'flex', alignItems: 'center', width: '100%', gap: '12px' }}>
              <div style={{ width: '24px', textAlign: 'center' }}>
                {getRankIcon(member.rank)}
              </div>

              <Avatar 
                src={member.avatar} 
                icon={<UserOutlined />}
                size="small"
              />

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <Title level={5} style={{ margin: 0, fontSize: '14px' }} ellipsis>
                    {member.name}
                  </Title>
                  <Tag color="blue">{member.role}</Tag>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px', fontSize: '12px' }}>
                  <Space size={4}>
                    <CheckCircleOutlined style={{ color: '#52c41a' }} />
                    <Text type="secondary">{member.ticketCount} 个</Text>
                  </Space>
                  
                  <Space size={4}>
                    <ClockCircleOutlined style={{ color: '#1890ff' }} />
                    <Text type="secondary">{member.responseTime} 分</Text>
                  </Space>

                  <Space size={4}>
                    <StarOutlined style={{ color: '#faad14' }} />
                    <Text type="secondary">{member.satisfactionScore} 分</Text>
                  </Space>

                  <Progress
                    percent={member.resolutionRate}
                    size="small"
                    strokeColor="#52c41a"
                    format={(percent) => `${percent}%`}
                    style={{ fontSize: '10px' }}
                  />
                </div>

                <div style={{ marginTop: '6px' }}>
                  <Text style={{ fontSize: '11px' }}>
                    效率指数: 
                  </Text>
                  <Progress
                    percent={member.efficiency}
                    size="small"
                    strokeColor={member.efficiency >= 90 ? '#52c41a' : member.efficiency >= 70 ? '#faad14' : '#ff4d4f'}
                    format={(percent) => `${percent}%`}
                    showInfo={true}
                  />
                </div>
              </div>
            </div>
          </List.Item>
        )}
      />

      <div style={{ 
        marginTop: '16px', 
        padding: '12px', 
        backgroundColor: '#f8f9fa', 
        borderRadius: '6px',
        fontSize: '12px'
      }}>
        <div style={{ fontWeight: 500, marginBottom: '4px', color: '#666' }}>
          排名规则
        </div>
        <div style={{ color: '#999', lineHeight: 1.4 }}>
          综合处理量(30%) + 响应时间(25%) + 解决率(25%) + 满意度(20%)
        </div>
      </div>
    </Card>
  );
};

export default TeamRank;