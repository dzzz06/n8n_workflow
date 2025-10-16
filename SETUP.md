# 环境准备指南 / Environment Setup Guide

本指南帮助你在本地电脑安装并验证运行 n8n 和 Node.js 所需的基础环境。  
This guide helps you install and verify the basic environment required to run n8n and Node.js on your local machine.

提示：所有操作只需做一次。即使你以后重启电脑，环境依然有效。  
Tip: These steps only need to be done once. Your environment will persist even after restarting your computer.

## 1. 安装 Node.js / Install Node.js

Node.js 用于运行本地 JavaScript 服务（如代理服务器）。  
Node.js is used to run local JavaScript services (e.g., a proxy server).

操作步骤 / Steps:  
1. 打开 https://nodejs.org  
   Go to https://nodejs.org  
2. 点击 LTS 版本的绿色下载按钮（推荐）  
   Click the green LTS download button (recommended)  
3. 运行下载的安装程序（Windows/macOS 默认选项即可）  
   Run the installer (use default options on Windows/macOS)  
4. 安装完成后，打开终端（Windows 用 PowerShell 或 CMD，macOS 用 Terminal），输入：  
   After installation, open your terminal (use PowerShell or CMD on Windows, Terminal on macOS) and run:
   ```
   node -v
   ```
5. 如果显示类似 v18.20.4 或 v20.17.0 的版本号，说明安装成功  
   If you see a version like v18.20.4 or v20.17.0, the installation was successful

## 2. 安装 Docker / Install Docker

Docker 用于一键运行 n8n，避免手动安装复杂依赖。  
Docker allows you to run n8n with a single command, avoiding complex manual dependencies.

Windows / macOS 用户 / For Windows / macOS Users:  
1. 访问 https://www.docker.com/products/docker-desktop  
   Visit https://www.docker.com/products/docker-desktop  
2. 下载并安装 Docker Desktop  
   Download and install Docker Desktop  
3. 安装完成后，启动 Docker Desktop  
   After installation, launch Docker Desktop  
4. 等待系统托盘（Windows）或菜单栏（macOS）出现鲸鱼图标（表示 Docker 正在运行）  
   Wait for the whale icon to appear in the system tray (Windows) or menu bar (macOS), indicating Docker is running

Linux 用户（如 Ubuntu）/ For Linux Users (e.g., Ubuntu):  
在终端依次运行以下命令 / Run the following commands in your terminal:
```
sudo apt update
sudo apt install docker.io -y
sudo systemctl start docker
sudo usermod -aG docker $USER
```
执行完最后一行后，请关闭当前终端，重新打开一个新终端，使用户组生效。  
After running the last command, close your terminal and open a new one for the group change to take effect.

验证 Docker 安装 / Verify Docker Installation:  
在终端输入 / In your terminal, run:
```
docker --version
```
如果显示版本信息（如 Docker version 25.0.3），说明安装成功  
If you see version info (e.g., Docker version 25.0.3), the installation was successful

## 3. 启动 n8n 并验证 / Start n8n and Verify

我们将使用 Docker 启动 n8n，并通过浏览器确认它正常运行。  
We’ll start n8n using Docker and confirm it’s working via your browser.

启动 n8n / Start n8n:  
在终端运行以下命令（整行复制）/ Run this command in your terminal (copy the entire line):
```
docker run -d --name n8n -p 5678:5678 n8nio/n8n
```

验证 n8n 是否运行 / Verify n8n is Running:  
1. 打开浏览器 / Open your browser  
2. 访问：http://localhost:5678  
3. 如果看到 n8n 的欢迎界面（例如 “Welcome to n8n” 或 “Create your first workflow”），说明 n8n 已成功启动  
   If you see the n8n welcome screen (e.g., “Welcome to n8n” or “Create your first workflow”), n8n is running successfully

如果页面打不开：  
If the page doesn’t load:  
- 确保 Docker 正在运行（检查鲸鱼图标）  
  - Make sure Docker is running (check for the whale icon)  
- 等待 10 秒再刷新（首次启动可能稍慢）  
  - Wait 10 seconds and refresh (first launch may be slow)  
- 检查是否有其他程序占用 5678 端口（可重启电脑后重试）  
  - Check if another app is using port 5678 (try restarting your computer)

## 4. 验证 Node.js 本地服务能力 / Verify Node.js Local Server Capability

我们用一个最简示例，确认 Node.js 能启动本地网页服务。  
We’ll use a minimal example to confirm Node.js can serve a local web page.

操作步骤 / Steps:  
1. 在电脑上新建一个文件夹，例如 test-server  
   Create a new folder on your computer, e.g., test-server  
2. 在该文件夹中创建一个文件 app.js，内容如下：  
   Inside it, create a file named app.js with the following content:
   ```js
   const http = require('http');
   const server = http.createServer((req, res) => {
     res.writeHead(200, { 'Content-Type': 'text/plain' });
     res.end('Node.js 服务已启动！\nNode.js server is running!');
   });
   server.listen(3000, () => {
     console.log('服务运行中，请访问 http://localhost:3000');
     console.log('Server is running. Visit http://localhost:3000');
   });
   ```
3. 打开终端，进入该文件夹：  
   Open your terminal and navigate to the folder:
   ```
   cd path/to/test-server   # 替换为你的实际路径 / Replace with your actual path
   ```
4. 运行服务：  
   Run the server:
   ```
   node app.js
   ```
5. 打开浏览器，访问：http://localhost:3000  
6. 如果页面显示：  
   If the page shows:
   ```
   Node.js 服务已启动！
   Node.js server is running!
   ```
   说明 Node.js 本地服务功能正常  
   Then Node.js local server capability is working

按 Ctrl + C 可停止服务。  
Press Ctrl + C to stop the server.

## 完成！/ Done!

你已成功完成以下准备：  
You have successfully completed the following:

- [ ] Node.js 已安装并可用 / Node.js is installed and ready  
- [ ] Docker 已安装并运行 / Docker is installed and running  
- [ ] n8n 可通过浏览器访问（http://localhost:5678） / n8n is accessible at http://localhost:5678  
- [ ] Node.js 能启动本地 HTTP 服务 / Node.js can start a local HTTP server  

你的开发环境已就绪！  
Your development environment is ready!  
下一步可以克隆项目代码并进行配置。  
You can now clone the project and proceed with configuration.