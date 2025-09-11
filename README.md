<<<<<<< HEAD
# 客服工单智能处理系统 (CIA)

Customer Service Ticket Intelligent Processing System

一个基于 React 18 + TypeScript + Ant Design 5 构建的现代化客服工单智能处理系统前端应用。

## 🚀 技术栈

- **前端框架**: React 18 + TypeScript 5
- **UI 组件库**: Ant Design 5
- **状态管理**: Redux Toolkit + RTK Query
- **路由管理**: React Router 6
- **图表库**: ECharts
- **构建工具**: Vite 5

## 📋 系统功能

### 🎯 五大核心模块

### 1. 客服工作台 (Agent Workspace)
- **工单处理**: 智能分配、状态跟踪、优先级管理、批量操作
- **实时沟通**: 多渠道聊天、快捷回复、文件传输、会话记录
- **客户信息**: 360度客户视图、历史记录、标签管理、行为分析

### 2. 知识库 (Knowledge Base)
- **知识管理**: 分类体系、版本控制、协作编辑、审核流程
- **智能问答**: AI驱动搜索、语义匹配、自动推荐、相关性排序
- **内容审核**: 质量把控、发布流程、权限管理、使用统计

### 3. 数据分析 (Analytics Dashboard)
- **工单统计**: 实时监控、趋势分析、KPI追踪、异常告警
- **客服效能**: 响应时间、解决率、满意度、工作负载分析
- **系统监控**: 性能指标、资源使用、健康检查、容量规划

### 4. 系统配置 (System Config)
- **路由规则**: 智能分配规则、优先级设置、条件配置、规则测试
- **模板管理**: 消息模板、邮件模板、版本控制、变量支持
- **AI模型设置**: 模型选择、参数调优、成本控制、效果评估

### 5. 质检 (Quality Control)
- **样本抽取**: 智能采样策略、质检任务分配、进度跟踪
- **质检详情**: 多维度评分、AI辅助分析、改进建议、标准化流程
- **质检报告**: 数据统计、趋势分析、绩效评估、团队对比

## 🛠️ 开发环境搭建

### 环境要求
- Node.js >= 16
- npm >= 8

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm run dev
```
**访问地址**: http://localhost:5173

### 构建生产版本
```bash
npm run build
```

### 预览生产版本
```bash
npm run preview
```

### 类型检查
```bash
npm run lint
```

## 📁 项目结构

```
src/
├── routes/                  # 路由配置
├── pages/                   # 页面级组件
│   ├── agent-workspace/     # 客服工作台
│   ├── knowledge-base/      # 知识库
│   ├── analytics-dashboard/ # 数据分析
│   ├── system-config/       # 系统配置
│   └── quality-control/     # 质检
├── components/              # 业务组件
│   ├── common/              # 公共组件
│   ├── agent-workspace/     # 客服工作台组件
│   ├── knowledge-base/      # 知识库组件
│   ├── analytics-dashboard/ # 数据分析组件
│   ├── system-config/       # 系统配置组件
│   └── quality-control/     # 质检组件
├── types/                   # TypeScript 类型定义
├── mocks/                   # 模拟数据
├── store/                   # Redux 状态管理
├── utils/                   # 工具函数
└── App.tsx                  # 应用入口
```

## ✨ 特性亮点

- 📱 **响应式设计**: 支持桌面端、平板、移动端适配
- 🌙 **深色模式**: 预留深色主题支持
- ♿ **无障碍访问**: 遵循WCAG 2.1标准
- 🚀 **性能优化**: 路由懒加载、组件按需引入
- 🔧 **TypeScript**: 严格类型检查，提升代码质量
- 📊 **数据可视化**: 丰富的图表和统计面板
- 🤖 **AI智能**: 智能问答、自动分配、质量评估
- ⚡ **快速交互**: 核心功能≤2次点击完成

## 🎨 设计规范

### 布局架构
- **三栏响应式布局**: 左侧导航、中间内容、右侧辅助信息
- **组件层级**: Page级 → Business级 → Sub级组件

### 用户体验
- ✅ 所有核心操作 ≤2 次点击
- ✅ 符合 WCAG 2.1 无障碍规范
- ✅ 统一的 Ant Design 设计语言
- ✅ 智能提示和上下文感知

## 🔧 开发规范

### 代码规范
- 函数组件 + Hooks 架构
- PascalCase 组件命名
- kebab-case 文件命名
- 严格 TypeScript 类型约束
- 默认导出组件

### 组件架构
- **Page级组件**: 对应路由页面(H1标题)
- **Business级组件**: 业务功能模块(H2标题)  
- **Sub级组件**: Ant Design细分组件(H3标题)

## 📊 Mock 数据

项目内置完整的业务场景 Mock 数据：
- **客服工作台**: 工单数据、客户信息、沟通记录
- **知识库**: 知识文章、分类体系、使用统计
- **数据分析**: KPI指标、图表数据、绩效排名
- **系统配置**: 路由规则、消息模板、AI模型配置
- **质检**: 质检样本、评分标准、质检报告

## 🚀 部署说明

### 生产环境
1. 构建项目: `npm run build`
2. 将 `dist` 目录部署到 Web 服务器
3. 配置路由转发到 `index.html` (SPA模式)

### 环境变量
```bash
# 开发环境
VITE_API_BASE_URL=http://localhost:3000/api
VITE_WS_URL=ws://localhost:3000

# 生产环境  
VITE_API_BASE_URL=https://api.yourcompany.com
VITE_WS_URL=wss://ws.yourcompany.com
```

## 📝 许可证

MIT License

---

**项目状态**: ✅ 开发完成，可直接运行  
**演示地址**: http://localhost:5173 (开发环境)  
**技术支持**: 如有问题请联系开发团队

© 2024 客服工单智能处理系统 (CIA). All rights reserved.
=======
# AI-Powered-Ticketing-System
>>>>>>> b833844117a04e6e0eaa9b761bd013c3ac4d9afc
