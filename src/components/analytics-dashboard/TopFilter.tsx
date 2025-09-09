import React from 'react';
import { 
  Card, 
  DatePicker, 
  Select, 
  Button, 
  Space, 
  Dropdown,
  MenuProps
} from 'antd';
import { 
  CalendarOutlined,
  FilterOutlined, 
  ExportOutlined,
  ReloadOutlined
} from '@ant-design/icons';

const { RangePicker } = DatePicker;

const TopFilter: React.FC = () => {
  const exportMenuItems: MenuProps['items'] = [
    {
      key: 'pdf',
      label: '导出 PDF 报告',
    },
    {
      key: 'excel',
      label: '导出 Excel 数据',
    },
    {
      key: 'image',
      label: '导出图片',
    },
  ];

  const presetRanges = [
    { label: '今天', value: 'today' },
    { label: '昨天', value: 'yesterday' },
    { label: '最近7天', value: '7days' },
    { label: '最近30天', value: '30days' },
    { label: '本月', value: 'thisMonth' },
    { label: '上月', value: 'lastMonth' },
  ];

  return (
    <Card 
      style={{ 
        borderRadius: 0, 
        borderBottom: '1px solid #f0f0f0',
        borderLeft: 'none',
        borderRight: 'none',
        borderTop: 'none'
      }}
    >
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CalendarOutlined />
            <span style={{ fontSize: '14px', fontWeight: 500 }}>时间范围:</span>
          </div>
          
          <Select
            defaultValue="7days"
            style={{ width: 120 }}
            options={presetRanges.map(range => ({ 
              label: range.label, 
              value: range.value 
            }))}
          />

          <RangePicker 
            style={{ width: 280 }}
            showTime
          />

          <Select
            placeholder="渠道"
            style={{ width: 120 }}
            mode="multiple"
            allowClear
            options={[
              { label: 'Email', value: 'email' },
              { label: 'Chat', value: 'chat' },
              { label: 'Phone', value: 'phone' },
              { label: 'Social', value: 'social' },
            ]}
          />

          <Select
            placeholder="队列"
            style={{ width: 120 }}
            mode="multiple"
            allowClear
            options={[
              { label: '技术支持', value: 'tech' },
              { label: '销售咨询', value: 'sales' },
              { label: '客户服务', value: 'service' },
              { label: '投诉处理', value: 'complaint' },
            ]}
          />

          <Select
            placeholder="客服"
            style={{ width: 120 }}
            mode="multiple"
            allowClear
            options={[
              { label: '张小明', value: 'user1' },
              { label: '李小红', value: 'user2' },
              { label: '王大力', value: 'user3' },
            ]}
          />

          <Button icon={<FilterOutlined />}>
            高级筛选
          </Button>
        </div>

        <Space>
          <Button 
            icon={<ReloadOutlined />}
            onClick={() => window.location.reload()}
          >
            刷新
          </Button>
          
          <Dropdown menu={{ items: exportMenuItems }}>
            <Button icon={<ExportOutlined />}>
              导出报告
            </Button>
          </Dropdown>
        </Space>
      </div>
    </Card>
  );
};

export default TopFilter;