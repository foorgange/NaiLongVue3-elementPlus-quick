<h1 align="center">NaiLongVue3-elementPlus-quick</h1>

<p align="center">基于 Vue 3、Vite 和 Element Plus 的奶龙管理前端 Demo，包含奶龙与类型管理页面以及 Axios 接口封装。</p>

<p align="center">
  <a href="package.json"><img src="https://img.shields.io/badge/version-0.0.0-2563eb?style=flat-square&amp;labelColor=555" alt="Version: 0.0.0"></a>
  <a href="package-lock.json"><img src="https://img.shields.io/badge/Vue-3.5.13-4FC08D?style=flat-square&amp;logo=vuedotjs&amp;logoColor=white" alt="Vue 3.5.13"></a>
  <a href="package-lock.json"><img src="https://img.shields.io/badge/Vite-5.4.18-646CFF?style=flat-square&amp;logo=vite&amp;logoColor=white" alt="Vite 5.4.18"></a>
  <a href="package.json"><img src="https://img.shields.io/badge/Element%20Plus-2.9.9-409EFF?style=flat-square&amp;logo=element&amp;logoColor=white" alt="Element Plus 2.9.9"></a>
  <a href="#当前限制"><img src="https://img.shields.io/badge/Frontend-Demo-64748b?style=flat-square&amp;labelColor=555" alt="Frontend demo"></a>
</p>

<p align="center">
  <a href="#快速开始">快速开始</a> ·
  <a href="#接口说明">接口说明</a> ·
  <a href="#项目结构">项目结构</a> ·
  <a href="#当前限制">当前限制</a>
</p>

> [!NOTE]
> 本仓库是前端学习 Demo，未包含后端服务，也未提供自动化测试。页面可以单独启动，但数据读写依赖兼容项目接口规范的后端。

## 核心功能

| 能力 | 说明 |
|---|---|
| 奶龙管理 | 列表展示、新增、编辑、删除，并支持按类型和状态筛选 |
| 类型管理 | 类型列表、新增、编辑、删除和按名称查询 |
| 表单交互 | 使用 Element Plus 表格、对话框、消息提示和加载状态 |
| 请求封装 | 基于 Axios 统一配置 `/api` 基础路径、超时时间和拦截器 |
| 路由框架 | 使用 Vue Router 管理奶龙与类型两个页面 |

## 技术栈

| 技术 | 锁定版本 |
|---|---|
| Vue | 3.5.13 |
| Vite | 5.4.18 |
| Element Plus | 2.9.9 |
| Vue Router | 4.5.1 |
| Axios | 1.9.0 |

版本信息来自 `package-lock.json`。

## 快速开始

### 环境要求

- Node.js 18 或更高版本
- npm 8 或更高版本

### 安装与运行

```bash
git clone https://github.com/foorgange/NaiLongVue3-elementPlus-quick.git
cd NaiLongVue3-elementPlus-quick

npm install
npm run dev
```

开发服务器默认地址为 `http://localhost:5173`。

### 可用脚本

| 命令 | 说明 |
|---|---|
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 构建生产文件到 `dist/` |
| `npm run preview` | 预览生产构建 |

## 接口说明

接口封装位于 `src/api/dragon.js`，请求基础路径为 `/api`。开发环境通过 `vite.config.js` 将 `/api` 代理到 `http://localhost:9090`，并移除路径中的 `/api` 前缀。

| 模块 | 接口 |
|---|---|
| 奶龙 | 列表、详情、新增、更新、删除、按类型查询、按状态查询 |
| 奶龙类型 | 列表、详情、新增、更新、删除、按名称查询 |

完整路径与示例响应见 [jiekou.md](jiekou.md)。

## 项目结构

```text
NaiLongVue3-elementPlus-quick/
├── src/
│   ├── api/                 # Axios 接口封装
│   ├── assets/              # 图片与图标资源
│   ├── components/          # 自定义组件
│   ├── router/              # 路由配置
│   ├── views/               # 奶龙与类型管理页面
│   ├── App.vue              # 根组件
│   └── main.js              # 入口文件
├── public/                  # 静态公共资源
├── jiekou.md                # 接口文档
├── package.json
├── package-lock.json
└── vite.config.js
```

## 当前限制

- 本仓库不包含后端实现，数据操作需要额外启动兼容 `jiekou.md` 的服务。
- 奶龙列表的名称搜索框已预留，但当前搜索逻辑尚未实现；类型和状态筛选通过接口请求完成。
- `src/App.vue` 引用了 `src/assets/abc/background.jpg`，当前仓库未包含该文件，背景图可能无法显示。
- 仓库未提供自动化测试，也未提供 `LICENSE` 文件。
