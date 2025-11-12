# HTTP 静态文件服务器

一个基于 Node.js 和 Express 的轻量级静态文件服务器，适用于快速部署前端资源或静态网站。

## 功能特点

- 提供基于 HTTP 的静态文件访问服务
- 支持通过 PM2 进行进程守护和管理
- 支持开发模式下的热重载
- 易于部署和维护

## 快速开始

### 方法一：直接运行

```bash
# 安装依赖
npm install

# 启动服务
npm start
```

服务将在 `http://localhost:3000` 上运行。

### 方法二：使用 Docker 部署

#### 在 Ubuntu/Debian 上安装 Docker

```bash
sudo apt update
sudo apt install docker.io
```

如果你在安装 docker-compose-plugin 时遇到错误 “Unable to locate package docker-compose-plugin”，可能是因为你的操作系统版本的源中没有该包，或者没有正确配置 Docker 官方的 APT 仓库。

### Docker 镜像加速器

```bash
sudo vi /etc/docker/daemon.json
```

```bash
{
  "registry-mirrors": [
    "https://docker.m.daocloud.io/",
    "https://huecker.io/",
    "https://dockerhub.timeweb.cloud",
    "https://noohub.ru/",
    "https://dockerproxy.com",
    "https://docker.mirrors.ustc.edu.cn",
    "https://docker.nju.edu.cn",
    "https://xx4bwyg2.mirror.aliyuncs.com",
    "http://f1361db2.m.daocloud.io",
    "https://registry.docker-cn.com",
    "http://hub-mirror.c.163.com",
    "https://docker.mirrors.ustc.edu.cn"
  ]
}
```

```bash
# 更新 apt 包索引
sudo apt update

# 安装必要工具
sudo apt install ca-certificates curl gnupg lsb-release -y

# 添加 Docker 官方 GPG 密钥
sudo mkdir -p /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg

# 更新索引（重要）
sudo apt update

# 安装 compose 插件
sudo apt install docker-compose-plugin -y

```

#### 启动 Docker 服务

```bash
sudo systemctl start docker
sudo systemctl enable docker
```

#### 使用 Docker 命令

```bash
# 构建镜像
docker build -t http-static-server .

# 运行容器
docker run -p 3000:3000 -v $(pwd)/public:/app/public http-static-server
```

#### 使用 Docker Compose

```bash
# 构建并启动服务
docker-compose up -d
```

服务将在 `http://localhost:3000` 上运行。

### 方法三：使用 PM2 部署

```bash
# 全局安装 PM2
npm install -g pm2

# 启动服务
npm run pm2:start
```

## 开发模式

```bash
# 启动开发模式（支持热重载）
npm run dev
```

## 项目结构

```
.
├── public              # 静态文件存放目录
│   └── index.html
├── README.md           # 项目说明文档
├── ecosystem.config.js # PM2 配置文件
├── package.json        # 项目配置与脚本定义
└── server.js           # 主服务入口文件
```

## 自定义配置

可以通过设置环境变量来自定义服务：

- `PORT`: 服务端口，默认为 3000
- `NODE_ENV`: 运行环境

示例：

```bash
PORT=8080 npm start
```

## docker 相关问题

```bash
sudo systemctl daemon-reload
sudo systemctl restart docker
# 查看
docker info | grep -i "registry"
```

## 许可证

MIT
