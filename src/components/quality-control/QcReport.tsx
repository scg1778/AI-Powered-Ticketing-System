import React from 'react';
import { 
  Card, 
  Row, 
  Col, 
  Statistic, 
  Table, 
  Button,
  Space,
  Typography,
  Tag,
  Progress,
  Alert,
  Select,
  DatePicker
} from 'antd';
import { 
  TrophyOutlined,
  TeamOutlined,
  RiseOutlined,
  ExportOutlined,
  FilterOutlined,
  BarChartOutlined,
  UsergroupAddOutlined
} from '@ant-design/icons';
import { Line, Column, Pie } from '@ant-design/plots';
import type { QualityReport } from '../../types/quality-control';
import { mockQualityReports } from '../../mocks/quality-control-data';

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;

const QcReport: React.FC = () => {
  const report = mockQualityReports[0];

  const agentColumns = [
    {
      title: '排名',
      dataIndex: 'rank',
      key: 'rank',
      width: 60,
      render: (rank: number) => (
        <div style={{ textAlign: 'center' }}>
          {rank <= 3 ? (
            <TrophyOutlined style={{ 
              color: rank === 1 ? '#ffd700' : rank === 2 ? '#c0c0c0' : '#cd7f32',
              fontSize: '16px'
            }} />
          ) : (
            <Text>{rank}</Text>
          )}
        </div>
      )
    },
    {
      title: '客服姓名',
      dataIndex: 'agentName',
      key: 'agentName',
      render: (name: string, record: typeof report.agentPerformance[0]) => (
        <div>
          <Text strong>{name}</Text>
          <div style={{ fontSize: '12px', color: '#666' }}>
            质检数: {record.reviewCount}
          </div>
        </div>
      )
    },
    {
      title: '平均分',
      dataIndex: 'averageScore',
      key: 'averageScore',
      render: (score: number) => (
        <div style={{ textAlign: 'center' }}>
          <Text style={{ fontSize: '16px', fontWeight: 'bold', color: '#1890ff' }}>
            {score}
          </Text>
        </div>
      )
    },
    {
      title: '等级',
      dataIndex: 'grade',
      key: 'grade',
      render: (grade: string) => {
        const gradeColors = {
          '优秀': 'green',
          '良好': 'blue',
          '合格': 'orange'
        };
        return (
          <Tag color={gradeColors[grade as keyof typeof gradeColors]}>
            {grade}
          </Tag>
        );
      }
    },
    {
      title: '优势',
      dataIndex: 'strengths',
      key: 'strengths',
      render: (strengths: string[]) => (
        <div>
          {strengths.slice(0, 2).map((strength, index) => (
            <Tag key={index} color="green" style={{ fontSize: '11px', marginBottom: '2px' }}>
              {strength}
            </Tag>
          ))}
          {strengths.length > 2 && (
            <Text type="secondary" style={{ fontSize: '11px' }}>
              +{strengths.length - 2}
            </Text>
          )}
        </div>
      )
    },
    {
      title: '待改进',
      dataIndex: 'improvements',
      key: 'improvements',
      render: (improvements: string[]) => (
        <div>
          {improvements.slice(0, 2).map((improvement, index) => (
            <Tag key={index} color="orange" style={{ fontSize: '11px', marginBottom: '2px' }}>
              {improvement}
            </Tag>
          ))}
          {improvements.length > 2 && (
            <Text type="secondary" style={{ fontSize: '11px' }}>
              +{improvements.length - 2}
            </Text>
          )}
        </div>
      )
    },
    {
      title: '辅导',
      dataIndex: 'coachingRequired',
      key: 'coachingRequired',
      render: (required: boolean) => (
        <Tag color={required ? 'red' : 'green'}>
          {required ? '需要' : '无需'}
        </Tag>
      )
    }
  ];

  const scoreLineConfig = {
    data: report.trends.scoreHistory,
    xField: 'date',
    yField: 'score',
    smooth: true,
    color: '#1890ff',
    point: {
      size: 4,
      shape: 'circle',
    },
    yAxis: {
      min: 7,
      max: 10,
    },
    annotations: [
      {
        type: 'line',
        start: ['min', 8.5],
        end: ['max', 8.5],
        style: {
          stroke: '#52c41a',
          lineDash: [4, 4],
        },
        text: {
          content: '目标线 (8.5)',
          position: 'end',
          style: { fill: '#52c41a' },
        },
      },
    ],
  };

  const gradeDistributionConfig = {
    data: Object.entries(report.statistics.gradeDistribution).map(([grade, count]) => ({
      grade: grade === 'excellent' ? '优秀' :
             grade === 'good' ? '良好' :
             grade === 'satisfactory' ? '合格' :
             grade === 'needs_improvement' ? '待改进' : '不合格',
      count
    })),
    angleField: 'count',
    colorField: 'grade',
    radius: 0.8,
    innerRadius: 0.5,
    label: {
      type: 'outer',
      content: '{name}\n{percentage}',
    },
  };

  const categoryScoreConfig = {
    data: report.statistics.categoryScores,
    xField: 'category',
    yField: 'averageScore',
    color: ({ trend }: { trend: string }) => 
      trend === 'up' ? '#52c41a' : trend === 'down' ? '#ff4d4f' : '#1890ff',
    label: {
      position: 'top',
      style: {
        fill: '#000',
        fontSize: 12,
      },
    },
  };

  return (
    <div>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '16px' 
      }}>
        <div>
          <Title level={4} style={{ margin: 0 }}>质检报告</Title>
          <Text type="secondary">
            {new Date(report.period.start).toLocaleDateString()} - 
            {new Date(report.period.end).toLocaleDateString()}
          </Text>
        </div>
        <Space>
          <RangePicker size="small" />
          <Select
            placeholder="团队"
            size="small"
            style={{ width: 100 }}
            options={[
              { label: '全部', value: 'all' },
              { label: '客服', value: 'cs' },
              { label: '技术', value: 'tech' }
            ]}
          />
          <Button icon={<FilterOutlined />} size="small">
            筛选
          </Button>
          <Button type="primary" icon={<ExportOutlined />} size="small">
            导出报告
          </Button>
        </Space>
      </div>

      <Row gutter={[16, 16]}>
        {/* KPI 概览 */}
        <Col span={24}>
          <Card title="质检概览">
            <Row gutter={[16, 16]}>
              <Col span={6}>
                <Statistic
                  title="总质检数"
                  value={report.statistics.totalReviews}
                  prefix={<BarChartOutlined />}
                />
              </Col>
              <Col span={6}>
                <Statistic
                  title="平均分"
                  value={report.statistics.averageScore}
                  precision={1}
                  prefix={<TrophyOutlined />}
                  valueStyle={{ color: '#1890ff' }}
                />
              </Col>
              <Col span={6}>
                <Statistic
                  title="优良率"
                  value={Math.round(
                    ((report.statistics.gradeDistribution.excellent + 
                      report.statistics.gradeDistribution.good) / 
                     report.statistics.totalReviews) * 100
                  )}
                  suffix="%"
                  prefix={<RiseOutlined />}
                  valueStyle={{ color: '#52c41a' }}
                />
              </Col>
              <Col span={6}>
                <Statistic
                  title="需辅导人数"
                  value={report.agentPerformance.filter(agent => agent.coachingRequired).length}
                  prefix={<UsergroupAddOutlined />}
                  valueStyle={{ color: '#faad14' }}
                />
              </Col>
            </Row>
          </Card>
        </Col>

        {/* 趋势分析 */}
        <Col span={12}>
          <Card title="评分趋势" size="small">
            <Line {...scoreLineConfig} height={200} />
          </Card>
        </Col>

        <Col span={12}>
          <Card title="等级分布" size="small">
            <Pie {...gradeDistributionConfig} height={200} />
          </Card>
        </Col>

        {/* 分类评分 */}
        <Col span={24}>
          <Card title="各类别评分" size="small">
            <Column {...categoryScoreConfig} height={200} />
          </Card>
        </Col>

        {/* 常见问题 */}
        <Col span={24}>
          <Card title="质量问题分析" size="small">
            <Row gutter={[16, 16]}>
              {report.trends.commonIssues.map((issue, index) => (
                <Col span={8} key={index}>
                  <Card size="small">
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '4px' }}>
                        {issue.frequency}
                      </div>
                      <div style={{ fontSize: '12px', color: '#666', marginBottom: '8px' }}>
                        {issue.issue}
                      </div>
                      <Tag color={
                        issue.trend === 'increasing' ? 'red' :
                        issue.trend === 'decreasing' ? 'green' : 'blue'
                      }>
                        {issue.trend === 'increasing' ? '上升' :
                         issue.trend === 'decreasing' ? '下降' : '稳定'}
                      </Tag>
                    </div>
                  </Card>
                </Col>
              ))}
            </Row>
          </Card>
        </Col>

        {/* 团队表现 */}
        <Col span={24}>
          <Card 
            title="团队表现排名" 
            size="small"
            extra={
              <Button size="small" icon={<TeamOutlined />}>
                团队对比
              </Button>
            }
          >
            <Table
              columns={agentColumns}
              dataSource={report.agentPerformance}
              rowKey="agentId"
              size="small"
              pagination={false}
            />
          </Card>
        </Col>

        {/* 改进建议 */}
        <Col span={24}>
          <Card title="改进建议" size="small">
            <Space direction="vertical" style={{ width: '100%' }}>
              {report.recommendations.map((rec, index) => (
                <Alert
                  key={index}
                  message={rec.title}
                  description={
                    <div>
                      <div style={{ marginBottom: '8px' }}>{rec.description}</div>
                      <div style={{ fontSize: '12px', color: '#666' }}>
                        <strong>预期影响:</strong> {rec.impact}
                      </div>
                      <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
                        <strong>实施步骤:</strong>
                        <ul style={{ paddingLeft: '16px', margin: '4px 0 0 0' }}>
                          {rec.implementation.map((step, idx) => (
                            <li key={idx}>{step}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  }
                  type={rec.priority === 'high' ? 'warning' : 'info'}
                  showIcon
                  style={{ marginBottom: '8px' }}
                />
              ))}
            </Space>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default QcReport;