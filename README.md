# 项目管理与交付顾问 · 个人官方网站

面向大型企业、国央企、上市公司及系统集成商/工程服务商的个人项目交付顾问站点。
纯静态站点（HTML5 + CSS3 + 原生 JavaScript），部署于 GitHub Pages，绑定域名 `www.lds.net.cn`。

## 目录结构

```
website/
├── index.html                       # 中文首页（唯一主页面）
├── CNAME                            # GitHub Pages 自定义域名（www.lds.net.cn）
├── robots.txt                       # 允许抓取并指向 sitemap
├── sitemap.xml                      # 中英文两页站点地图（含 hreflang 互指）
├── en/
│   └── index.html                   # 英文版（与中文版同结构、同样式，可通过顶部「中文」切回）
├── assets/
│   ├── css/style.css                # 独立样式表
│   ├── js/main.js                   # 独立脚本：导航、折叠菜单、滚动动画、联系方式解码
│   └── img/
│       ├── favicon.ico              # 本人照片全幅正方形化的 16/32/48/64 多尺寸图标
│       ├── favicon-32.png           # 32px PNG 图标
│       ├── apple-touch-icon.png     # 180px 苹果主屏图标
│       ├── portrait/profile.webp    # 本人真实职业照
│       └── services/                # 服务能力辅助配图（AI 生成）
│           ├── bid.webp
│           ├── pm.webp
│           ├── delivery.webp
│           └── remote.webp
└── README.md
```

## 本地运行

站点为纯静态文件，任选其一：

```bash
# 方式一：Python 本地服务器（推荐）
cd website
python -m http.server 8765
# 浏览器打开 http://localhost:8765/

# 方式二：直接双击 index.html 用 Chrome 打开
```

## 页面结构

| 区块 | 锚点 | 内容 |
|---|---|---|
| 首屏 | `#top` | 左：主标题 / 副标题 / 20 年项目经验 / 两个按钮（原眉题已删，避免一屏三次重复身份）；右：本人职业照（完整上半身）+ 图注「李德森 · 独立项目交付顾问」 |
| 01 客户痛点 | `#challenges` | 项目没人牵头 / 现场推不动 / 异地不放心 / 缺少专业支撑（编号细线排版，非卡片堆叠） |
| 02 服务能力 | `#services` | 投标支撑 / 项目管理 / 现场交付 / 异地协作（图文交错分栏） |
| 03 专业实力 | `#strength` | 数字 20 年、12 项资质 + 9 项资质清单（+ 等 12 项）+ 职业轨迹时间轴（左右两栏等高、行高等分对齐） |
| 04 合作方式 | `#engagement` | 按需介入 / 本地 + 远程 / 直接对接 |
| 05 联系 | `#contact` | 微信/手机、邮箱（原有防爬解码机制） |
| 页脚 | — | © 2026 李德森 · 保留所有权利 · English 入口（英文页 © 2026 Desen Li. All rights reserved.） |

## 图片来源及授权说明

| 文件 | 来源 | 说明 |
|---|---|---|
| `assets/img/portrait/profile.webp` | 本人真实照片 `pfp.jpg` 转换 | 仅转 WebP 格式并压缩（1000×1094，约 44 KB）；未 AI 重绘、未替换人物、未修改五官，保留深蓝西装、浅蓝衬衫领带、交叉双臂与办公环境；仅做尺寸与编码转换 |
| `assets/img/services/bid.webp` | AI 生成（ImageGen）原创辅助配图 | 技术方案文件/图纸示意，非真实项目案例；比例 4:3，压缩为 WebP（1100×802） |
| `assets/img/services/pm.webp` | AI 生成（ImageGen）原创辅助配图 | 项目进度评审会议示意，非真实项目案例 |
| `assets/img/services/delivery.webp` | AI 生成（ImageGen）原创辅助配图 | 数据中心机房工程实施示意，非真实项目案例 |
| `assets/img/services/remote.webp` | AI 生成（ImageGen）原创辅助配图 | 远程视频会议协作示意，非真实项目案例 |
| `assets/img/favicon.ico`、`favicon-32.png`、`apple-touch-icon.png` | 由本人照片 `profile.webp` 生成 | 保留全幅不裁切：等比缩放到 1000×1000 内（914×1000），左右用象牙白 #F5F3EE 补足正方形，再生成 16/32/48/64 多尺寸 ICO（16/32 轻微锐化）与 180px 触控图标 |

所有配图无水印、无第三方版权素材，统一深蓝/暖调风格；图片均带 `alt` 描述，非首屏图片配置 `loading="lazy" decoding="async"`。

## 原网站功能保留说明

| 原功能 | 保留方式 |
|---|---|
| 微信 / 手机联系方式 | 沿用原 `data-b64` base64 编码 + 占位文本；`main.js` 用 `TextDecoder('utf-8')` 在浏览器端还原为 `+86 189-4500-5855（微信同号）`；爬虫/无 JS 环境只能看到占位文字 |
| 邮箱联系方式 | 同上机制，还原为 `101000101@qq.com` |
| English 入口 | 中文页导航 `EN` 与页脚 `English` 指向 `en/index.html`；英文页为完整翻译版，导航「中文」与页脚「中文」切回中文页 |
| 域名信息 | 根目录 `CNAME` 内容保持 `www.lds.net.cn`；页脚不再写域名，改为 `© 2026 李德森 · 保留所有权利`（英文页 `© 2026 Desen Li. All rights reserved.`） |

未虚构证书编号、客户、业绩或荣誉；资质清单与职业轨迹均基于原有真实资料整理。

## 技术说明

- HTML5 语义化标签（`header / nav / main / section / article / figure / ol / footer`）
- CSS 独立文件，自定义属性（`--navy #14263D / --ivory #F5F3EE / --copper #B99A6B / --mist #EDEFF1`）
- 原生 JS 独立文件：吸顶导航阴影、移动端折叠菜单（含 `aria-expanded` / Esc 关闭）、IntersectionObserver 滚动入场动画、联系方式解码
- `prefers-reduced-motion` 降级：关闭平滑滚动与入场动画
- 锚点平滑滚动（`scroll-behavior: smooth` + `scroll-padding-top`）
- 响应式断点：1024px / 900px / 560px；桌面端与移动端均单独排布
- 访问统计：中英文页 `</head>` 前并排两段 —— ① 51.la 同步安装代码（`sdk.51.la/js-sdk-pro.min.js`，id/ck `JxxkWY6Gd4h6P7Qh`），国内访客统计；② Cloudflare Web Analytics（token 65737ea3…），海外访客统计（其上报域名 cloudflareinsights.com 在大陆被阻断，故只作海外对照）
- SEO：`title / meta description / keywords / canonical / Open Graph`；`lang="zh-CN"`；
- 导航品牌：左上角 `独立项目交付顾问` / `PROJECT DELIVERY CONSULTANT`（英文页 `Project Delivery` / `CONSULTANT · 20 YEARS`），主标 19px 不换行；
- 标题口径：中文 `李德森 · 独立项目交付顾问｜二十年项目管理与交付一线经验`，英文 `Desen Li · Independent Project Delivery Consultant | 20 Years`；
- 姓名与结构化数据：首屏照片下方展示「李德森 · 独立项目交付顾问」（英文页 Desen Li · Independent Project Delivery Consultant），`title / description / og / 页脚` 同步带姓名；两页各含 `Person` JSON-LD（name / alternateName / jobTitle / url / image / address / alumniOf / knowsAbout），不含电话与邮箱；`robots.txt` + `sitemap.xml` 便于提交收录
- 无 React/Vue 等框架，无登录依赖外部服务

## 实际测试结果

测试环境：Windows + Chrome（headless 实际渲染 http://127.0.0.1:8765/，Python http.server）

| 测试项 | 结果 |
|---|---|
| 首页 HTTP 状态 | 200（13 KB HTML） |
| 所有本地资源（CSS / JS / 4 张 WebP / favicon / en 页） | 全部 200，无缺失引用 |
| 桌面端 1440px 首屏（1440×950 截图） | 正常：左文右图分栏、标题 3 行断行自然、照片带铜色细框、无遮挡 |
| 桌面端整页（1440×6600 截图） | 6 个区块正常，无横向溢出（scrollWidth = clientWidth = 1425，含滚动条） |
| 手机端 390px（iframe 390 宽实际渲染） | 无横向溢出（scrollWidth = clientWidth = 375）；汉堡按钮显示；标题 30px；照片在文字下方，脸部完整 |
| 手机端整页（390×7560 截图） | 所有区块单列排布正常 |
| 折叠菜单 | 点击后 `aria-expanded=true`、`class="nav open"`，6 个导航项 + 按钮全部展开（已截图确认） |
| 联系方式解码 | 渲染后 DOM 显示 `+86 189-4500-5855（微信同号）` 与 `101000101@qq.com` |
| 图片懒加载 | 服务配图 `loading="lazy"`，直接访问均 200 |
| 英文页 | `en/index.html` 200；1440px 与 390px 均无横向溢出（scrollWidth = clientWidth）；联系方式解码为 `+86 189-4500-5855 (WeChat)` / `101000101@qq.com` |
| 图标 | favicon.ico 20.8 KB（16/32/48/64 四尺寸，PNG 条目），favicon-32.png、apple-touch-icon.png 均 200 |
| 控制台 | 无 JS 报错（联系方式解码、菜单切换等脚本均正常执行） |

## 部署

GitHub Pages 仓库：`enterausernamecontinu/wwwldsnetcn`（自定义域名 `www.lds.net.cn`）。
仓库根目录的 `CNAME` 文件不要删改；同步时保持内容为单行 `www.lds.net.cn`。
