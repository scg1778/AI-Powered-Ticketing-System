import React from 'react';
import { Card, Row, Col } from 'antd';
import { Line, Column, Pie } from '@ant-design/plots';
import { mockTrendCharts } from '../../mocks/analytics-data';

const TrendCharts: React.FC = () => {
  const ticketTrendConfig = {
    data: mockTrendCharts[0].data,
    xField: 'date',
    yField: 'value',
    smooth: true,
    color: '#1890ff',
    point: {
      size: 4,
      shape: 'circle',
    },
    tooltip: {
      title: '日期',
      formatter: (datum: any) => ({
        name: '工单数量',
        value: `${datum.value} 个`,
      }),
    },
    annotations: [
      {
        type: 'line',
        start: ['min', 60],
        end: ['max', 60],
        style: {
          stroke: '#ff4d4f',
          lineDash: [4, 4],
        },
        text: {
          content: '目标线 (60)',
          position: 'end',
          style: { fill: '#ff4d4f' },
        },
      },
    ],
  };

  const responseTimeConfig = {
    data: mockTrendCharts[1].data,
    xField: 'date',
    yField: 'value',
    smooth: true,
    color: '#52c41a',
    areaStyle: {
      fill: 'l(270) 0:#ffffff 0.5:#52c41a30 1:#52c41a',
    },
    tooltip: {
      title: '日期',
      formatter: (datum: any) => ({
        name: '响应时间',
        value: `${datum.value} 分钟`,
      }),
    },
  };

  const categoryData = [
    { type: '技术问题', value: 45, percent: 0.35 },
    { type: '功能咨询', value: 32, percent: 0.25 },
    { type: '账单问题', value: 25, percent: 0.19 },
    { type: '投诉建议', value: 18, percent: 0.14 },
    { type: '其他', value: 8, percent: 0.07 },
  ];

  const categoryPieConfig = {
    data: categoryData,
    angleField: 'value',
    colorField: 'type',
    radius: 0.8,
    innerRadius: 0.4,
    label: {
      type: 'outer',
      content: '{name}\n{percentage}',
    },
    statistic: {
      title: false,
      content: {
        style: {
          whiteSpace: 'pre-wrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        },
        content: '工单\n分类',
      },
    },
  };

  const resolutionData = [
    { month: '10月', resolved: 234, total: 267 },
    { month: '11月', resolved: 198, total: 223 },
    { month: '12月', resolved: 289, total: 312 },
    { month: '1月', resolved: 267, total: 289 },
    { month: '2月', resolved: 234, total: 245 },
  ];

  const resolutionConfig = {
    data: resolutionData,
    xField: 'month',
    yField: ['resolved', 'total'],
    geometryOptions: [
      {
        geometry: 'column',
        color: '#52c41a',
        label: {
          position: 'top',
          formatter: (datum: any) => `${datum.resolved}`,
        },
      },
      {
        geometry: 'column',
        color: '#f0f0f0',
        label: {
          position: 'top',
          formatter: (datum: any) => `${datum.total}`,
        },
      },
    ],
    tooltip: {
      formatter: (datum: any) => [
        { name: '已解决', value: `${datum.resolved} 个` },
        { name: '总计', value: `${datum.total} 个` },
        { name: '解决率', value: `${((datum.resolved / datum.total) * 100).toFixed(1)}%` },
      ],
    },
  };

  return (
    <Row gutter={[16, 16]}>
      <Col span={12}>
        <Card title="工单量趋势" size="small">
          <Line {...ticketTrendConfig} height={200} />
        </Card>
      </Col>
      
      <Col span={12}>
        <Card title="响应时间趋势" size="small">
          <Line {...responseTimeConfig} height={200} />
        </Card>
      </Col>

      <Col span={12}>
        <Card title="工单分类分布" size="small">
          <Pie {...categoryPieConfig} height={200} />
        </Card>
      </Col>

      <Col span={12}>
        <Card title="解决率统计" size="small">
          <Column {...resolutionConfig} height={200} />
        </Card>
      </Col>
    </Row>
  );
};

export default TrendCharts;