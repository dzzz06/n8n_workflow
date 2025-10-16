# SmartScrap

一个本地运行的智能图片下载客户端。用户只需输入一句自然语言指令（如“下载猫咪高清图片”），系统即可自动解析语义、触发后台处理流程，并将结果反馈给用户。整个系统由前端网页、Node.js 后端和 n8n 自动化引擎组成，无需公网部署，完全在本地运行。

A local intelligent image downloading client. Users input a natural language instruction (e.g., "download high-resolution cat images"), and the system automatically parses the intent, triggers a background workflow, and returns the result. The system consists of a frontend web page, a Node.js backend, and an n8n automation engine—fully offline, no public network required.

## 核心特性 / Key Features

- **自然语言驱动**：输入一句话即可触发图片处理流程  
  **Natural Language Driven**: Trigger image processing with a single sentence
- **AI 语义理解与过滤**：集成硅基流动 API，自动提取关键词、过滤低质量图片、学术标注  
  **AI-Powered Processing**: Integrates SiliconFlow API for keyword extraction, low-quality image filtering, and academic labeling
- **完全本地运行**：所有服务（前端、后端、n8n）均运行于 localhost，数据不出本地  
  **Fully Local**: All services (frontend, backend, n8n) run on localhost; data never leaves your machine
- **零公网依赖**：无需数据库、用户系统或外部服务器  
  **No Public Network Dependency**: No database, user system, or external server required

## 快速开始 / Quick Start

1. **准备环境**：安装 Docker 和 Node.js  
   **Set up environment**: Install Docker and Node.js  
   → 详见 [SETUP.md](SETUP.md)

2. **运行项目**：导入工作流、配置 API 密钥、启动服务  
   **Run the project**: Import workflow, configure API key, and start services  
   → 详见 [RUN.md](RUN.md)

## 项目结构 / Project Structure

```
your-repo/
├── n8n_workflow_scrap.json    # 预设的 n8n 工作流（含 AI 节点）
├── scrap/                     # 项目主目录
│   ├── public/
│   │   └── index.html         # 前端界面
│   ├── server.js              # 本地代理服务器（端口 3000）
│   ├── package.json           # Node.js 依赖
│   └── downloads/             # 默认图片保存目录（运行后生成）
├── SETUP.md                   # 环境准备指南
├── RUN.md                     # 项目运行指南
└── README.md                  # 本文件
```

## 依赖服务 / Dependencies

- **n8n**：自动化工作流引擎（通过 Docker 运行）  
  **n8n**: Automation workflow engine (run via Docker)
- **硅基流动（SiliconFlow）**：提供 AI 能力（需注册账号并配置 API 密钥）  
  **SiliconFlow**: Provides AI capabilities (requires account registration and API key configuration)

## 适用场景 / Use Cases

- 个人自动化工具：批量下载教学素材、AI 训练数据集  
  Personal automation: Batch download teaching materials or AI training datasets
- 内网效率工具：非公开环境下的智能指令执行  
  Internal efficiency tool: Intelligent command execution in isolated networks
- n8n 与 AI 集成学习项目  
  Learning project for n8n and AI integration

## 许可证 / License

本项目采用 MIT 许可证。  
This project is licensed under the MIT License.
