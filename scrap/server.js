const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = 3000;

// 中间件设置
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// 代理路由
app.post('/api/scrap', async (req, res) => {
    try {
        const response = await axios.post('http://localhost:5678/webhook/scrap', req.body, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        res.json(response.data);
    } catch (error) {
        console.error('Error:', error.message);
        res.status(500).json({
            error: '请求处理失败',
            message: error.message
        });
    }
});

// 启动服务器
app.listen(PORT, () => {
    console.log(`服务器已启动，访问 http://localhost:${PORT} 查看应用`);
});