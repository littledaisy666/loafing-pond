# Loafing Pond 摸鱼池

一个轻量级网页 Demo：多人电脑屏幕将逐步拼成一个公共泳池，小黄鸭会在大泳池中漂流。

当前实现范围：Day 1 - Day 3。

- Vite + React + TypeScript 前端
- Canvas 2D 俯视泳池、水面、鸭子与水波视觉
- Node.js + TypeScript + Express + Socket.IO 后端基础架构
- 前端可连接后端并显示在线人数

## 环境要求

- Node.js 24+
- npm 11+

## 本地运行

先安装依赖：

```bash
npm install
```

复制环境变量示例：

```bash
cp .env.example .env
```

启动后端：

```bash
npm run dev:server
```

后端默认运行在：

```text
http://localhost:4000
```

健康检查：

```text
http://localhost:4000/health
```

启动前端：

```bash
npm run dev:web
```

前端默认运行在：

```text
http://localhost:5173
```

## 验证前后端连接

1. 先启动后端 `npm run dev:server`。
2. 再启动前端 `npm run dev:web`。
3. 打开 `http://localhost:5173`。
4. 页面右上角应显示 `后端已连接`。
5. 后端终端应打印 socket 连接日志。
6. 再打开一个浏览器窗口，在线人数应增加。

## 当前视觉效果

- 俯视视角泳池
- Canvas 自适应容器大小
- devicePixelRatio 高清绘制
- 池边边框与瓷砖感背景
- 简单动态水面波纹
- 简化小黄鸭绘制
- 鸭子轻微漂浮感
- 鸭子移动时产生自然水波
- 分享按钮复制当前页面链接

## 下一阶段

Day 4 - Day 6 将接入后端权威状态：

- 后端维护 world 坐标
- 后端按在线人数分配矩阵 viewport
- 前端只渲染当前 viewport 内的鸭子
- 鸭子数量按在线人数的 1/10 向上取整，并在矩阵拼接的 world 中跨屏漂移
