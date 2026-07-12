# Loafing Pond 摸鱼池

一个轻量级网页 Demo：多人电脑屏幕以矩阵 viewport 拼成一个公共泳池，小黄鸭会在大泳池 world 坐标中漂流。

当前实现范围：Day 1 - Day 6，并补充了最小线上预览部署配置。

- Vite + React + TypeScript 前端
- Canvas 2D 俯视泳池、水面、鸭子与水波视觉
- Node.js + TypeScript + Express + Socket.IO 后端基础架构
- 后端维护 world 坐标、矩阵 viewport、ducks 数组与在线人数
- 前端只绘制当前用户 viewport 内的鸭子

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

## 环境变量

### 前端 / Vercel

| 变量 | 示例 | 说明 |
| --- | --- | --- |
| `VITE_SOCKET_URL` | `https://loafing-pond-server.onrender.com` | 公网 Socket.IO 后端地址，不要以 `/` 结尾。 |

### 后端 / Render

| 变量 | 示例 | 说明 |
| --- | --- | --- |
| `PORT` | Render 自动提供 | 后端监听端口；本地可用 `4000`。 |
| `CLIENT_ORIGIN` | `https://your-project.vercel.app` | 允许连接后端的前端域名。 |
| `CORS_ORIGIN` | `https://your-project.vercel.app,https://preview-url.vercel.app` | 可选；逗号分隔多个允许的前端 origin。设置后优先于 `CLIENT_ORIGIN`。 |

> 不要把后端地址硬编码到前端代码里。前端通过 `VITE_SOCKET_URL` 连接后端。

## 部署后端到 Render

推荐先部署后端，因为前端 Vercel 需要填写后端公网地址。

1. 在 Render 新建 Web Service，连接当前仓库。
2. 如果使用 `render.yaml` Blueprint，可以直接创建 `loafing-pond-server` 服务。
3. 如果手动配置，使用：
   - Environment: `Node`
   - Build Command: `npm install && npm run build -w packages/shared && npm run build -w apps/server`
   - Start Command: `npm run start -w apps/server`
   - Health Check Path: `/health`
4. 环境变量：
   - `CLIENT_ORIGIN`: 先填本地或临时前端域名；拿到 Vercel 域名后改成 Vercel 生产域名。
   - `CORS_ORIGIN`: 如果需要允许多个 Vercel Preview URL，用逗号分隔填写。
   - `PORT`: Render 会自动提供，不需要手动填写。
5. 部署完成后打开：

```text
https://你的-render-service.onrender.com/health
```

应看到 `onlineCount`、`duckCount`、`world`、`serverTime`。

## 部署前端到 Vercel

1. 在 Vercel 新建 Project，连接当前仓库。
2. Root Directory 保持仓库根目录，让根目录 `vercel.json` 接管构建。
3. Vercel 会使用：
   - Install Command: `npm install`
   - Build Command: `npm run build -w packages/shared && npm run build -w apps/web`
   - Output Directory: `apps/web/dist`
4. 环境变量：
   - `VITE_SOCKET_URL`: 填 Render 后端公网地址，例如 `https://loafing-pond-server.onrender.com`。
5. 部署完成后，把 Vercel 生产域名回填到 Render 的 `CLIENT_ORIGIN` 或 `CORS_ORIGIN`。
6. 重新部署或重启 Render 后端，使 CORS 配置生效。

## 线上预览验证清单

拿到 Vercel 前端链接和 Render 后端链接后，按下面步骤验证 Day 4 - Day 6。

### 1 个窗口

1. 打开 Vercel 前端链接。
2. 页面应显示后端已连接。
3. 在线人数应为 1。
4. 鸭鸭数量应为 1。
5. 页面应提示“你现在独占泳池，叫同事来一起拼。”

### 2 个窗口

1. 再打开一个浏览器窗口或无痕窗口访问同一个 Vercel 链接。
2. 两个窗口在线人数都应变为 2。
3. 两个窗口应获得不同 viewport。
4. 鸭子只会显示在它当前 world 坐标所属的那个 viewport 窗口中。
5. 如果当前窗口没有鸭子，超过 3 秒应显示“鸭鸭现在漂在别人的屏幕里...”。

### 5 个窗口

1. 打开 5 个窗口访问同一个 Vercel 链接。
2. 在线人数应变为 5。
3. `/health` 中的 `world.columns` 应接近矩阵布局，例如 5 人时 columns 为 3、rows 为 2。
4. world 不应变成一条横向长泳池。
5. 等待鸭子漂移，观察鸭子是否只出现在所属 viewport 的窗口中。

### 后端 health 检查

打开：

```text
https://你的-render-service.onrender.com/health
```

应能看到：

- `onlineCount`
- `duckCount`
- `world.width`
- `world.height`
- `world.columns`
- `world.rows`
- `serverTime`

## 本地验证前后端连接

1. 先启动后端 `npm run dev:server`。
2. 再启动前端 `npm run dev:web`。
3. 打开 `http://localhost:5173`。
4. 页面右上角应显示 `后端已连接`。
5. 后端终端应打印 socket 连接日志。
6. 再打开一个浏览器窗口，在线人数应增加。

## Day 4 验证：后端鸭子 world 状态

1. 启动后端和前端。
2. 打开两个浏览器窗口。
3. 两个窗口应收到同一份后端 `server:pool_state`。
4. 刷新页面后，鸭子位置继续来自服务端广播，而不是前端随机生成。
5. 可访问 `http://localhost:4000/health` 查看 `onlineCount`、`duckCount` 和 `world`。

## Day 5 验证：矩阵 viewport

1. 打开 2 个浏览器窗口，在线人数应显示为 2。
2. 后端会按矩阵规则重新计算 world 和 viewport。
3. 每个窗口只显示自己 viewport 范围内的鸭子。
4. 打开 5 个窗口时，world 应接近矩阵布局，而不是横向长条。
5. 鸭子漂出当前 viewport 后，该窗口不再绘制该鸭子。

## Day 6 验证：人数、状态和提示

1. 页面顶部显示真实在线人数、鸭鸭数量和连接状态。
2. 只有 1 人在线时，页面提示“你现在独占泳池，叫同事来一起拼。”
3. 2 人及以上在线时，页面提示“大家的屏幕正在拼成同一个泳池。”
4. 当前 viewport 内没有鸭子超过 3 秒时，会显示“鸭鸭现在漂在别人的屏幕里...”。
5. 关闭窗口后，其他窗口在线人数应减少。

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

Day 7 - Day 8 建议继续做体验收尾：

- 优化鸭子不在当前区域时的提示出现/消失体验
- 优化多窗口手动验证说明
- 打磨移动端视觉
- 修复公网部署前暴露出来的连接和 resize 问题
- 准备可分享 Demo 文案
