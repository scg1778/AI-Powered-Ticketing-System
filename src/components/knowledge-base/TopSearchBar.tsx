import React, { useState } from 'react';
import { 
  Card, 
  Input, 
  Select, 
  Button, 
  Space, 
  DatePicker, 
  Dropdown,
  MenuProps
} from 'antd';
import { 
  SearchOutlined, 
  PlusOutlined, 
  FilterOutlined,
  ExportOutlined,
  SettingOutlined
} from '@ant-design/icons';

const { Search } = Input;
const { RangePicker } = DatePicker;

const TopSearchBar: React.FC = () => {
  const [searchValue, setSearchValue] = useState('');

  const filterMenuItems: MenuProps['items'] = [
    {
      key: 'category',
      label: '按分类筛选',
    },
    {
      key: 'status',
      label: '按状态筛选',
    },
    {
      key: 'author',
      label: '按作者筛选',
    },
  ];

  const exportMenuItems: MenuProps['items'] = [
    {
      key: 'excel',
      label: '导出为 Excel',
    },
    {
      key: 'pdf',
      label: '导出为 PDF',
    },
    {
      key: 'word',
      label: '导出为 Word',
    },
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
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
          <Search
            placeholder="搜索知识库标题、内容、标签..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            style={{ width: 400 }}
            size="middle"
            enterButton={<SearchOutlined />}
          />

          <Select
            placeholder="分类"
            style={{ width: 120 }}
            allowClear
            options={[
              { label: '产品使用', value: 'cat-1' },
              { label: '技术支持', value: 'cat-2' },
              { label: '账单付费', value: 'cat-3' },
            ]}
          />

          <Select
            placeholder="状态"
            style={{ width: 100 }}
            allowClear
            options={[
              { label: '草稿', value: 'draft' },
              { label: '已发布', value: 'published' },
              { label: '已归档', value: 'archived' },
            ]}
          />

          <RangePicker 
            placeholder={['开始日期', '结束日期']}
            style={{ width: 240 }}
          />

          <Dropdown menu={{ items: filterMenuItems }}>
            <Button icon={<FilterOutlined />}>
              高级筛选
            </Button>
          </Dropdown>
        </div>

        <Space>
          <Dropdown menu={{ items: exportMenuItems }}>
            <Button icon={<ExportOutlined />}>
              导出
            </Button>
          </Dropdown>
          
          <Button icon={<SettingOutlined />}>
            设置
          </Button>

          <Button type="primary" icon={<PlusOutlined />}>
            新建知识
          </Button>
        </Space>
      </div>
    </Card>
  );
};

export default TopSearchBar;