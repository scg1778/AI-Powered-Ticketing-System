import React, { useState } from 'react';
import { 
  Modal, 
  Form, 
  Input, 
  Select, 
  DatePicker, 
  Upload, 
  Button, 
  Space, 
  Tabs, 
  Typography,
  Card,
  Alert,
  Tag
} from 'antd';
import { 
  PlusOutlined, 
  RobotOutlined,
  EyeOutlined,
  SaveOutlined
} from '@ant-design/icons';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

const { TabPane } = Tabs;
const { Text } = Typography;

interface KnowledgeEditorProps {
  visible: boolean;
  onClose: () => void;
  editingItem?: any;
}

const KnowledgeEditor: React.FC<KnowledgeEditorProps> = ({ 
  visible, 
  onClose, 
  editingItem 
}) => {
  const [form] = Form.useForm();
  const [content, setContent] = useState(editingItem?.content || '');
  const [variables, setVariables] = useState(editingItem?.variables || []);

  const modules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ list: 'ordered' }, { list: 'bullet' }],
      [{ color: [] }, { background: [] }],
      ['link', 'image', 'video'],
      ['clean'],
    ],
  };

  const handleAddVariable = () => {
    const newVariable = {
      key: `var_${Date.now()}`,
      label: '新变量',
      type: 'text',
      defaultValue: ''
    };
    setVariables([...variables, newVariable]);
  };

  const handleVariableChange = (index: number, field: string, value: string) => {
    const newVariables = [...variables];
    newVariables[index] = { ...newVariables[index], [field]: value };
    setVariables(newVariables);
  };

  const handleRemoveVariable = (index: number) => {
    setVariables(variables.filter((_: any, i: number) => i !== index));
  };

  const aiOptimizations = [
    {
      type: '可读性优化',
      suggestion: '建议将长句拆分为短句，提高用户阅读体验',
      confidence: 0.82
    },
    {
      type: '相似内容',
      suggestion: '发现相似知识："密码找回流程"，建议合并或引用',
      confidence: 0.75
    }
  ];

  return (
    <Modal
      title={editingItem ? '编辑知识' : '新建知识'}
      open={visible}
      onCancel={onClose}
      width={1200}
      footer={
        <Space>
          <Button onClick={onClose}>取消</Button>
          <Button icon={<SaveOutlined />}>保存草稿</Button>
          <Button icon={<EyeOutlined />}>预览</Button>
          <Button type="primary">发布</Button>
        </Space>
      }
    >
      <Tabs defaultActiveKey="basic" size="small">
        <TabPane tab="基本信息" key="basic">
          <Form
            form={form}
            layout="vertical"
            initialValues={editingItem}
          >
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '16px' }}>
              <div>
                <Form.Item
                  label="标题"
                  name="title"
                  rules={[{ required: true, message: '请输入标题' }]}
                >
                  <Input placeholder="输入知识标题" />
                </Form.Item>

                <Form.Item
                  label="内容"
                  name="content"
                  rules={[{ required: true, message: '请输入内容' }]}
                >
                  <ReactQuill
                    value={content}
                    onChange={setContent}
                    modules={modules}
                    style={{ height: '300px', marginBottom: '42px' }}
                  />
                </Form.Item>
              </div>

              <div>
                <Form.Item
                  label="分类"
                  name="categoryId"
                  rules={[{ required: true, message: '请选择分类' }]}
                >
                  <Select
                    placeholder="选择分类"
                    options={[
                      { label: '产品使用 > 基础功能', value: 'cat-1-1' },
                      { label: '产品使用 > 高级功能', value: 'cat-1-2' },
                      { label: '技术支持 > 登录问题', value: 'cat-2-1' },
                      { label: '技术支持 > 性能问题', value: 'cat-2-2' },
                    ]}
                  />
                </Form.Item>

                <Form.Item label="状态" name="status">
                  <Select
                    placeholder="选择状态"
                    options={[
                      { label: '草稿', value: 'draft' },
                      { label: '已发布', value: 'published' },
                      { label: '已归档', value: 'archived' },
                    ]}
                  />
                </Form.Item>

                <Form.Item label="适用渠道" name="channels">
                  <Select
                    mode="multiple"
                    placeholder="选择渠道"
                    options={[
                      { label: 'Web', value: 'web' },
                      { label: 'Chat', value: 'chat' },
                      { label: 'Email', value: 'email' },
                      { label: 'Phone', value: 'phone' },
                    ]}
                  />
                </Form.Item>

                <Form.Item label="标签" name="tags">
                  <Select
                    mode="tags"
                    placeholder="输入标签"
                    style={{ width: '100%' }}
                  />
                </Form.Item>

                <Form.Item label="生效时间" name="effectiveAt">
                  <DatePicker style={{ width: '100%' }} showTime />
                </Form.Item>

                <Form.Item label="失效时间" name="expiredAt">
                  <DatePicker style={{ width: '100%' }} showTime />
                </Form.Item>
              </div>
            </div>
          </Form>
        </TabPane>

        <TabPane tab="附件" key="attachments">
          <Upload
            action="/api/upload"
            listType="picture-card"
            showUploadList={{ showPreviewIcon: true }}
          >
            <div>
              <PlusOutlined />
              <div style={{ marginTop: 8 }}>上传</div>
            </div>
          </Upload>
        </TabPane>

        <TabPane tab="变量" key="variables">
          <div style={{ marginBottom: '16px' }}>
            <Button icon={<PlusOutlined />} onClick={handleAddVariable}>
              添加变量
            </Button>
            <Text type="secondary" style={{ marginLeft: '8px' }}>
              变量可在内容中使用 {'{variable_key}'} 引用
            </Text>
          </div>

          <Space direction="vertical" style={{ width: '100%' }}>
            {variables.map((variable: any, index: number) => (
              <Card key={variable.key} size="small">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr auto', gap: '8px', alignItems: 'center' }}>
                  <Input
                    placeholder="变量键"
                    value={variable.key}
                    onChange={(e) => handleVariableChange(index, 'key', e.target.value)}
                  />
                  <Input
                    placeholder="显示名称"
                    value={variable.label}
                    onChange={(e) => handleVariableChange(index, 'label', e.target.value)}
                  />
                  <Select
                    value={variable.type}
                    onChange={(value) => handleVariableChange(index, 'type', value)}
                    options={[
                      { label: '文本', value: 'text' },
                      { label: '数字', value: 'number' },
                      { label: '日期', value: 'date' },
                      { label: '选择', value: 'select' },
                    ]}
                  />
                  <Input
                    placeholder="默认值"
                    value={variable.defaultValue}
                    onChange={(e) => handleVariableChange(index, 'defaultValue', e.target.value)}
                  />
                  <Button 
                    type="text" 
                    danger 
                    onClick={() => handleRemoveVariable(index)}
                  >
                    删除
                  </Button>
                </div>
              </Card>
            ))}
          </Space>
        </TabPane>

        <TabPane tab="AI 优化建议" key="ai-optimization">
          <Alert
            message={
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <RobotOutlined />
                <span>AI 正在分析内容并提供优化建议</span>
              </div>
            }
            type="info"
            style={{ marginBottom: '16px' }}
          />

          <Space direction="vertical" style={{ width: '100%' }}>
            {aiOptimizations.map((opt, index) => (
              <Card key={index} size="small">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <Tag color="blue">{opt.type}</Tag>
                    <span>{opt.suggestion}</span>
                  </div>
                  <Space>
                    <Text type="secondary">置信度: {Math.round(opt.confidence * 100)}%</Text>
                    <Button size="small" type="primary" ghost>采纳</Button>
                    <Button size="small">忽略</Button>
                  </Space>
                </div>
              </Card>
            ))}
          </Space>
        </TabPane>

        <TabPane tab="数据预览" key="analytics">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <Card title="使用统计" size="small">
              <Space direction="vertical" style={{ width: '100%' }}>
                <div>浏览量: 1,245 次</div>
                <div>点击率: 78.3%</div>
                <div>有用评价: 1,100 / 1,145</div>
                <div>平均停留时间: 2分31秒</div>
              </Space>
            </Card>

            <Card title="反馈汇总" size="small">
              <Space direction="vertical" style={{ width: '100%' }}>
                <div>正面反馈: 96.1%</div>
                <div>负面反馈: 3.9%</div>
                <div>改进建议: 12 条</div>
                <Button size="small" type="link" style={{ padding: 0 }}>
                  查看详细反馈
                </Button>
              </Space>
            </Card>
          </div>
        </TabPane>
      </Tabs>
    </Modal>
  );
};

export default KnowledgeEditor;