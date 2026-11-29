# 高明媛 · GAO MINGYUAN Portfolio

克莱因蓝 #002FA7 与白色视觉体系。本分支在 PR #15 内继续整合已批准的四个页面，使用真实纵向轨道与固定导航，不重设计页面内部内容。

## 预览

https://anaphy-portfolio-integrated-preview.alightowlet66.chatgpt.site/?v=gemini-13

使用当前 ChatGPT 账号访问；该独立预览不覆盖正式网站或旧原型。

本地在仓库根目录运行：

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

访问 http://127.0.0.1:8000/index.html 。日常预览无需 npm；部署时上传完整运行目录，不能只上传首页。

## 页面与操作

- index.html / works.html / about.html / contact.html：四个直接访问入口，共用同一个常驻轨道；浏览器地址、刷新和历史记录仍保留这些路径。
- chapters/：实际批准版内容文档，保留各自 CSS 和脚本作用域。
- project.html：作品详情内可循环切换上一部/下一部；关闭恢复最后浏览的作品。视频仅点击播放时加载，换片/关闭释放源。
- assets/css/site.css、assets/js/site.js：纵向位移、吸附、单一固定指示横杠、双语导航及页面桥接。

NEXT 使用双层白色小折角；左上角只保留品牌文字，不再有加号或重复菜单。桌面轮盘统一缩小至原视觉尺寸的 90%，手机尺寸不变。

顺序 HOME → WORKS → ABOUT → CONTACT → HOME。NEXT 和允许区域的鼠标滚轮播放约 1 秒整页位移；CONTACT 的按钮显示 BACK TO HOME / 返回首页，沿现有轨道约 1 秒向上回卷经过 ABOUT、WORKS 到 HOME；右侧导航直接定位目标，只有指示横杠平滑移动。向上滚轮可返回上一章。

WORKS 轮盘和 ABOUT 展开模块优先处理自己的滚轮；PROFILE 独立滚动。手机保留组件手势，使用 NEXT 或章节名称翻章，避免误触。支持减少动态效果。

[批准版来源、实施边界、实际测试与截图](INTEGRATION-GUIDE.md)

[最新详情性能诊断与测量](docs/integration/performance/PROJECT-7.md)

[作品数据与现有构建说明](WORKS-GUIDE.md)

作品使用用户提供的名称、封面与视频；职责、年份、简介和联系方式仍待补充，不增加虚构资料。保留已确认的页面布局和动画图形。运行层按需加载章节、隐藏时暂停，轮盘停稳后不再空转；软件 WebGL 单独降低绘制负载，正常硬件保持原画质与节奏。

气泡参考原始说明：https://tympanus.net/codrops/2026/10/06/yichen-xie-portfolio/

原轮盘第三方许可继续保留在 assets/js/works-LICENSES.txt 与 prototypes/3d-carousel/。不自动合并 main。

## 中英文视觉层级

中文承担主要信息传达，英文用于导航、分类和辅助视觉；重要中文优先保证字号、对比与可读性。本轮仅落实到WORKS详情：中文职责以28–36px为第一层级，作品名22–28px为第二层级，项目介绍使用16px正文；不改写项目内容、不补造英文职责或经历。其他已确认页面不进行全站重设计。

ABOUT模块展开及关闭途中隐藏、禁用NEXT；返回五圆环概览后平滑恢复。其他章节的底部导航不变。

详情双栏在最大1320px容器内以35/65和40px间距排布；桌面右侧预留160px、手机40px以避开固定导航完整热区。作品切换控件跟随内容容器，长文可正常滚动。

## 本轮真实视频接入状态

五部顺序为FUSION、湖南旅发大会、双子星、重视生物安全、黄湖雁鸭。普通WORKS入口默认FUSION，详情/返回仍保留选中状态。湖南旅发大会、双子星、重视生物安全已接入，FUSION和黄湖雁鸭等待网页播放版。双子星以最新的「22.12.12 双子星出走计划_1.mp4」为准，所有先前版本作废。五张原图封面继续用于轮盘和详情poster。

双子星33,331,700B原文件放在media-sources/gemini-revised.mp4，数据中使用固定Git提交的公开媒体URL，按需播放且支持HTTP字节范围；不将大媒体复制进Sites静态发布包。公开仓库媒体源属于预览依赖，后续可将video字符串换为正式媒体CDN地址，无需改播放器。文件没有重剪、转码或静音，原文件哈希与验收见INTEGRATION-GUIDE.md。

详情播放器以白色圆形按钮启动，视频下方不显示加载/自动播放说明；点击前只显示封面，播放后使用原生控制栏。
