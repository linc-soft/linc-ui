# linc-ui

一个使用 Vite、Material-UI、TypeScript 和 Storybook 构建的现代化 UI 组件库。

## 功能特性

- 🚀 基于 Vite 构建，提供快速开发和优化的构建
- 📘 支持 TypeScript，具有严格的类型检查
- 🎨 集成 Material-UI，确保设计一致性
- 📚 使用 Storybook 进行组件文档化和测试
- 🔧 使用 ESLint 和 Prettier 保证代码质量
- 📦 使用 pnpm 进行高效的包管理
- 👥 由大连林创科技有限公司开发 (songxiulin@linc-soft.com)
- 🔄 支持 React 18+ 作为对等依赖
- 🏷️ 包关键字: ui, components, react, typescript, material-ui, storybook

## 快速开始

### 先决条件

- Node.js >= 18.0.0
- pnpm >= 10.12.4

### 安装

```bash
pnpm install
```

### 开发

启动开发服务器：

```bash
pnpm dev
```

启动 Storybook 进行组件开发：

```bash
pnpm storybook
```

### 构建

构建用于生产的库：

```bash
pnpm build
```

构建过程会创建以下分发文件：

- `./dist/linc-ui.cjs` - 适用于 Node.js 的 CommonJS 版本
- `./dist/linc-ui.js` - ES 模块版本
- `./dist/index.d.ts` - 类型定义

### 代码质量

运行代码检查：

```bash
pnpm lint
```

格式化代码：

```bash
pnpm format
```

类型检查：

```bash
pnpm typecheck
```

## 可用脚本

`package.json` 中提供以下脚本：

- `pnpm dev` - 启动开发服务器
- `pnpm build` - 构建用于生产的库
- `pnpm storybook` - 在端口 6006 上以开发模式启动 Storybook
- `pnpm build-storybook` - 构建 Storybook 文档
- `pnpm lint` - 运行 ESLint 检查代码质量
- `pnpm format` - 使用 Prettier 格式化代码
- `pnpm typecheck` - 执行 TypeScript 类型检查
- `pnpm clean` - 清理 dist、storybook-static 和 node_modules 目录


## 技术栈

该库使用以下技术：

- **React** (^19.2.3) - 用于构建用户界面的 JavaScript 库
- **React DOM** (^19.2.3) - React 提供的用于操作 DOM 的包
- **@types/react** (^19.2.8) - React 的 TypeScript 定义
- **@types/react-dom** (^19.2.3) - React DOM 的 TypeScript 定义
- **@vitejs/plugin-react** (^5.1.2) - 用于 React 项目的 Vite 插件
- **Material-UI** (^7.3.7) - 流行的 React UI 框架
- **Emotion** (^11.14.0, ^11.14.1) - 用于组件样式设置
- **TypeScript** (^5.9.3) - 用于静态类型检查
- **Vite** (^7.3.1) - 用于快速开发和构建
- **Storybook** (^10.1.11) - 用于组件开发和文档化

## 项目结构

```
linc-ui/
├── src/                    # 组件源代码
│   ├── components/         # UI 组件
│   ├── types/              # TypeScript 类型定义
│   ├── utils/              # 工具函数
│   └── index.ts            # 主入口文件
├── stories/                # Storybook 故事文件
├── dist/                   # 构建输出
└── package.json            # 项目依赖和脚本
```

## 许可证

ISC