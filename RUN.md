明白了。既然当前版本**不支持指定下载图片数量**（如“下载5张”），前端输入仅为自然语言指令（如“下载猫咪高清图片”），而实际下载数量由 n8n 工作流内部逻辑决定（例如爬取固定页数或由 AI 过滤后动态决定），那么我们需要在文档中**避免暗示用户可控制数量**，并准确描述行为。

以下是修正后的 `RUN.md` 内容，已移除“指定数量”相关表述，聚焦于自然语言指令触发、AI 处理和结果反馈：

# 运行项目 / Run the Project

本指南将帮助你导入预设的 n8n 工作流、配置 API 密钥，并启动项目以实现完整的自然语言图片下载流程。  
This guide helps you import the provided n8n workflow, configure your API key, and start the project to enable end-to-end image downloading via natural language.

> 前提：你已完成 [SETUP.md](SETUP.md) 中的环境准备。  
> Prerequisite: You have completed the environment setup in [SETUP.md](SETUP.md).

## 1. 获取项目代码 / Get the Project Code

克隆仓库并进入项目目录：  
Clone the repository and enter the project directory:

```
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```

> 请将 `your-username/your-repo-name` 替换为实际的仓库地址。  
> Replace `your-username/your-repo-name` with your actual repository URL.

项目的所有代码位于 `scrap/` 子目录中。  
All project files are located in the `scrap/` subdirectory.

## 2. 安装依赖 / Install Dependencies

进入 `scrap/` 目录并安装 Node.js 依赖：  
Navigate to the `scrap/` directory and install dependencies:

```
cd scrap
npm install
```

## 3. 启动 n8n / Start n8n

在终端运行以下命令启动 n8n（带配置持久化）：  
Run the following command to start n8n with configuration persistence:

```
docker run -d --name n8n -p 5678:5678 -v ~/.n8n:/home/node/.n8n n8nio/n8n
```

打开浏览器，访问 http://localhost:5678，确认 n8n 界面正常加载。  
Open your browser and visit http://localhost:5678 to confirm the n8n interface loads correctly.

## 4. 注册硅基流动账号并获取 API 密钥 / Register with SiliconFlow and Get API Key

本工作流依赖硅基流动（SiliconFlow）的 AI 服务，需配置 API 密钥：

1. 访问 [https://siliconflow.cn](https://siliconflow.cn)  
   Visit [https://siliconflow.cn](https://siliconflow.cn)
2. 注册账号并登录  
   Register an account and log in
3. 进入 **API Keys** 页面，创建一个新的 API 密钥  
   Go to the **API Keys** page and create a new API key
4. 复制该密钥（格式为一串字母数字字符串）  
   Copy the key (a string of alphanumeric characters)

## 5. 导入工作流并配置 API 密钥 / Import Workflow and Configure API Key

1. 在 n8n 界面点击右上角 **Settings (⚙️)** → **Import**  
   In the n8n interface, click **Settings (⚙️)** → **Import**
2. 选择项目根目录下的 `n8n_workflow_scrap.json` 文件进行导入  
   Select the `n8n_workflow_scrap.json` file from the project root directory
3. 导入后，工作流将自动打开。找到以下三个节点：  
   After import, the workflow will open automatically. Locate the following three nodes:
   - **Extract Keyword with AI**  
   - **VLM Filter Low Quality Images**  
   - **VLM Academic Labelling**
4. 对每个节点，点击进入配置，在 **Authentication** 或 **Headers** 部分：  
   For each node, click to open its settings and go to the **Authentication** or **Headers** section:
   - 找到 **Auth** 或 **Headers** 设置项  
     Find the **Auth** or **Headers** field
   - 在 **Header** 中填写：  
     In the **Header** field, enter:
     ```
     Bearer YOUR_API_KEY
     ```
     其中 `YOUR_API_KEY` 替换为你在第 4 步获取的实际密钥（注意 `Bearer` 与密钥之间有一个空格）  
     Replace `YOUR_API_KEY` with the actual key you obtained in Step 4 (note the space between `Bearer` and the key)

5. 配置完成后，点击右上角 **Activate** 激活工作流  
   After configuration, click **Activate** in the top-right corner to activate the workflow

## 6. 启动后端服务 / Start the Backend Server

确保你在 `scrap/` 目录下，运行：  
Make sure you are in the `scrap/` directory and run:

```
node server.js
```

服务启动后，终端将显示：  
On successful startup, the terminal will show:

```
Server running on http://localhost:3000
```

## 7. 访问前端并测试 / Access the Frontend and Test

1. 打开浏览器，访问 http://localhost:3000  
   Open your browser and visit http://localhost:3000
2. 在输入框中输入自然语言指令，例如：  
   Enter a natural language instruction in the input box, for example:
   ```
   下载猫咪高清图片
   ```
   > 注意：当前版本不支持指定图片数量（如“5张”），系统将根据工作流逻辑自动处理。  
   > Note: Specifying the number of images (e.g., “5 pictures”) is not supported in this version. The system will process based on the internal workflow logic.
3. 点击“提交”按钮  
   Click the “Submit” button

## 8. 验证结果 / Verify the Result

成功执行后，页面将显示结构化响应，例如：  
Upon successful execution, the page will display a structured response, such as:

```json
{
  "status": "success",
  "keyword": "猫咪",
  "total_processed": 12,
  "saved_to": "./downloads"
}
```

实际下载的图片数量由 n8n 工作流中的爬取和过滤逻辑决定，**不由用户输入控制**。  
The actual number of downloaded images is determined by the crawling and filtering logic in the n8n workflow and **is not controlled by user input**.

图片将保存在 `scrap/downloads/` 目录下（路径可在 n8n 工作流中自定义）。  
Images will be saved to the `scrap/downloads/` directory (the path can be customized in the n8n workflow).

## 常见问题 / Common Issues

- **节点返回 401 Unauthorized**  
  **Node returns 401 Unauthorized**  
  → 检查 API 密钥是否正确，格式是否为 `Bearer YOUR_KEY`（注意空格）  
     Verify the API key is correct and formatted as `Bearer YOUR_KEY` (with a space)

- **工作流执行失败或卡在某个节点**  
  **Workflow fails or hangs at a node**  
  → 在 n8n 界面点击该节点的 “Execute Node” 查看详细错误  
     Click “Execute Node” on the node in n8n to view detailed error messages

- **前端提交后无响应**  
  **No response after frontend submission**  
  → 确认 `server.js` 中的 n8n webhook URL 与工作流中 Webhook 节点的完整 URL 一致  
     Ensure the n8n webhook URL in `server.js` matches the full URL shown in the Webhook node

> 至此，你已成功配置并运行完整的本地智能图片下载系统。  
> You have now successfully configured and run the complete local intelligent image downloading system.