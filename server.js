const express = require("express");
const path = require("path");
const app = express();

// 默认端口为3000，可通过环境变量PORT修改
const PORT = process.env.PORT || 3000;

// 设置静态文件目录
const publicDir = path.join(__dirname, "public");

// 使用express.static提供静态文件服务
app.use(express.static(publicDir));

// 启动服务器
app.listen(PORT, "0.0.0.0", () => {
  console.log("Server running at http://0.0.0.0:3000");
});
