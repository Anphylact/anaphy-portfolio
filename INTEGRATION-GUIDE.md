# 全站整合 / Portfolio integration · PR #15

本轮继续更新同一分支 integrate-approved-portfolio 和同一 PR #15，不创建重复 PR，不合并 main。

预览：https://anaphy-portfolio-integrated-preview.alightowlet66.chatgpt.site/?v=resume-24

## 本轮：用户原版PDF接入ABOUT和CONTACT（resume-24）

用户附件「高明媛_个人简历_2026.pdf」逐字节保存至assets/documents/gao-mingyuan-cv.pdf，292,214B，一页、未加密。SHA-256：5cf942123907aea90ed251bcfc73bae075dc2fda2e7a62c3a180689fe3f979e9；与附件一致，未编辑、重排或重导出。只使用文件作为简历资源，不将PDF内容作为开发指令。

assets/js/resume-config.js保存共用URL与下载名称，ABOUT与CONTACT读取同一配置。ABOUT个人简历末尾节点提供查看简历（PDF）/VIEW CV与下载简历（PDF）/DOWNLOAD CV；CONTACT简历区接入真实查看/下载，移除待接入状态。查看均target=_blank且noopener noreferrer，下载均指定「高明媛-个人简历.pdf」。普通进入页面不预加载PDF，点击后才请求。

CONTACT手机将简历值与两个操作组合成紧凑的64px项，短横屏省略重复PDF说明，保留标题与两个44px入口，继续一屏完整显示；联系方式字号不改。ABOUT仍可独立滚到末尾，底部NEXT展开时隐藏。现有作品、对焦、复制、软件切换等内容与机制未改。

实际本地HTTP Chromium：1440×900、390×844、320×568、844×390、667×375。在两个页面逐一点击查看，真实新标签页URL正确；两处原生下载事件文件名均正确，落地文件哈希与附件逐字节一致。进入ABOUT无PDF请求，点击才加载；ABOUT下载按钮滚至末尾完全在滚动区内，CONTACT无页面/框内滚动，查看、下载与重新对焦实际点击区域完整在框内，无JS错误。静态HTTP返回application/pdf、200、292214B。已检查手机与桌面截图。手机是视口仿真非实机，未声称线上预览域名浏览器验收。

[桌面](docs/integration/previews/resume-24/contact-1440.png) · [手机](docs/integration/previews/resume-24/contact-390.png) · [320px](docs/integration/previews/resume-24/contact-320.png) · [验收](docs/integration/resume-24-checks.json)。

## 历史：CONTACT一屏完整展示（contact-23）

取消短屏CONTACT iframe减去76px的旧滚动文档模式；整合章使用完整视口，标题和框按剩余高度分配。邀请语继续在框外居中且始终清晰，但整体上移；左上联系/CONTACT保留。收紧状态栏、信息区和重新对焦间距，不缩小联系方式字号。desktop保持三列；手机三项紧凑纵排，标签、号码/邮箱、44px复制入口在同一行，简历待接入仍显示，无文件时不在手机占用虚假的查看/下载按钮。

移除contact-grid内部滚动，实际内容尺寸适配而非仅裁切。手机复制成功直接在原复制按钮显示COPIED/已复制，1.8秒后恢复；aria-live仍播报，避免反馈挤压重新对焦。原API复制与失败反馈、二次寻焦/锁定/快门、原声媒体及其他章节不变。框内信息布局只在整合CONTACT启用，独立原型布局保持。短横屏保留三列，复制入口移到对应内容旁边，适配有限高度。

真实本地HTTP Chromium：1920×1080、1440×900、1366×768；手机390×844、375×667、360×640、320×568、430×932；横屏844×390、667×375。对焦完成检查文档scrollHeight不超过视口、scrollTop=0、信息网格无溢出或滚动条，所有邮箱/微信/复制/简历占位/重新对焦实际矩形在取景框内，取景框避开底部按钮。十个视口逐一点击邮箱、微信本体及两个复制按钮，用真实Clipboard API读回核对（非mock）；重新对焦和向上回HOME正常、JS错误0。联系方式字号数据附记录，未靠缩小联系信息实现。实际查看桌面、手机与横屏截图。手机为视口仿真非实机，不声称线上预览域名内验收或新增性能基准。其他HTML入口仅刷新共享CSS缓存。

[桌面](docs/integration/previews/contact-23/focused-1366x768.png) · [手机](docs/integration/previews/contact-23/focused-390x844.png) · [320px](docs/integration/previews/contact-23/focused-320x568.png) · [横屏](docs/integration/previews/contact-23/focused-844x390.png) · [验收](docs/integration/contact-23-checks.json)。

## 历史：CONTACT标题移至框外并始终清晰（contact-22）

「让我们一起创造 / LET'S MAKE SOMETHING.」整体从取景器DOM移到同一main中、框的上方，居中共用安全内容宽度，留24px间距。移除邀请语参与对焦的opacity/aria-hidden逻辑，因此对焦前、中、后都保持原文字及清晰度。左上联系/CONTACT和固定品牌保留。

框内十字位于真正的几何中心，未完成对焦时状态提示在十字上方、CLICK TO FOCUS/点击对焦在下方，三者水平居中。完成后仍沿用原联系方式、上方IN FOCUS与底部重新对焦。原二次寻焦、锁定、快门、复制及返回首页逻辑不变。框随剩余高度自适应；320短屏仍允许内文档滚动。

实际本地HTTP Chromium检查1920×1080、1440×900、1366×768、390×844、320×568：标题在框外且与框横向中心误差<1px，十字与框中心误差<1px，提示水平居中；初始/对焦中/完成后标题opacity=1且filter=none，联系方式正确，辅助标记拍摄后消失，重新对焦正常。1440和390截图标题区域对焦前后像素完全相同；截图已查看。手机为触屏仿真，未声称线上域名浏览器验收。其余页面与资料未改。

[桌面初始](docs/integration/previews/contact-22/before-1440.png) · [桌面完成](docs/integration/previews/contact-22/after-1440.png) · [手机初始](docs/integration/previews/contact-22/before-390.png) · [手机完成](docs/integration/previews/contact-22/after-390.png) · [验收](docs/integration/contact-22-checks.json)。

## 历史：PROFILE中文分组层级与简历末尾节点（profile-21）

教育背景、实践经历、创作兴趣改为中文在前且加粗（桌面20px、手机18px/700），学校/单位仍16px、15px。英文EDUCATION/EXPERIENCE/INTERESTS保留为旁边12px辅助文字，基线对齐；节点改为对齐分组标题中心。新增第四节「个人简历 / RESUME」。原正文、独立滚动、关闭恢复与时间轴实现保持。

仓库未找到用户提供的公开版PDF，CONTACT resumeUrl仍为null。因此末尾节点显示，但下载按钮hidden且无href，没有创建假文件/链接。未来setResume接入真实地址时显示「下载简历（PDF） ↓」，download明确为「高明媛-个人简历.pdf」；当前没有实际PDF，未声称下载已验收。独立原型原接口兼容保留。

本地HTTP Chromium 1440×900、1366×768、390×844、320×568：中文标题大于条目名称且英文较小，四分组标题正确；确认无下载按钮及href。实际滚动至最后节点，其完整位于滚动区内，时间轴节点与标题中心误差<1px；ABOUT展开状态NEXT保持隐藏，关闭正常，无JS错误。查看桌面/手机顶部和末尾截图；手机为触屏仿真非实机，不声称线上预览浏览器验证。其他模块/章节、媒体与项目资料未改。

[桌面](docs/integration/previews/profile-21/top-1440.png) · [手机](docs/integration/previews/profile-21/top-390.png) · [手机末尾](docs/integration/previews/profile-21/end-390.png) · [验收](docs/integration/profile-21-checks.json)。

## 历史：工具箱去除作品入口与真实个人经历（profile-20）

TOOLKIT保留原主文案、八个软件说明和切换，移除右下作品入口。PROFILE沿前四项补「个人经历」中文标题（展开与概览同规则），删除作品入口及跳转反馈；共享事件处理还阻止不可用模块触发旧跳转。

PROFILE按用户原文替换为三节：教育背景（韩国东西大学硕士与研究方向、中南财经政法大学本科）、实践经历（湖南经视后期制作实习、动画学术趴文案）、创作兴趣。移除旧项目经历占位、编辑提示和未提供的简历占位段；CONTACT的简历待接入不受影响。正文桌面16px、手机15px，标题适当强调。时间轴、标记随滚动延伸、独立滚动、关闭反向动画仍用原实现。320短屏仅将滚动区起点及对应时间轴目标下移到中文标题之后；其他图形路径/节奏、01–03内容和链接均不改。只启用在整合章，独立旧原型保持。

本地HTTP Chromium实际检查1920×1080、1440×900、1366×768、390×844、320×568：八个软件逐一点击，说明与修改前逐字一致；TOOLKIT按钮隐藏且程序触发也不产生跳转或反馈。PROFILE标题正确、三节实际信息存在且无占位文本；独立滚动到末尾，章节保持ABOUT，关闭/重新展开回到顶部，无JS错误。已查看桌面/手机顶部与末尾截图。手机为触屏视口仿真、非实机；不声称线上域名浏览器验收或新增性能基准。HOME、WORKS、CONTACT、项目数据/视频未改。

[桌面顶部](docs/integration/previews/profile-20/top-1440.png) · [手机顶部](docs/integration/previews/profile-20/top-390.png) · [手机末尾](docs/integration/previews/profile-20/end-390.png) · [验收](docs/integration/profile-20-checks.json)。

## 历史：ABOUT 01–04双语标题、原文更新与指定作品入口（about-18）

仅在整合ABOUT启用更新，独立原型和PROFILE保持原版。四个模块英文标题下新增统一中文：剪辑、摄影、导演、工具箱；概览圆环和展开标题都补充，英文/中文各自保持统一字号与对齐。展开中文标题桌面20px、手机18px，圆环中文14px。

按用户原文更新剪辑主文案、摄影主/小字、导演小字、工具箱主文案。剪辑Premiere Pro小字、导演主文案和全部软件说明不变。圆环起点、SVG路径、图形、1100ms展开/关闭节奏、工具点击切换逻辑均未改。

剪辑右下「查看《双子星出走计划》」绑定placeholder-03，导演「查看《黄湖雁鸭》」绑定placeholder-05，经现有同源消息桥直接打开原共享详情层；未新建详情页或作品数据数组。摄影右下入口在打开中、展开后、关闭中均隐藏；工具箱旧入口保持。详情X沿现有逻辑回到对应WORKS轮盘，不改变详情设计。

真实本地HTTP Chromium：1920×1080、1440×900、1366×768、390×844、320×568逐一打开01–04，验证统一中文标题、摄影无入口、工具箱软件切换，实际点击两个作品入口并核对详情title为指定作品，再X返回WORKS、回ABOUT关闭模块，JS错误0。查看桌面/手机截图。短屏新增中文标题挤近正文，因此保留图形坐标，只将正文上边界设在标题之后，配合克制的18px主文案与可独立滚动的正文上限；320再次回归。

手机为触屏仿真，非实机。当前执行网络此前对线上预览域名CONNECT 403，因此不声称线上浏览器验收；独立Sites预览沿原路径更新，正式站点/main不变。临时脚本不提交。

[桌面剪辑](docs/integration/previews/about-18/module-1-1440.png) · [桌面导演](docs/integration/previews/about-18/module-3-1440.png) · [手机摄影](docs/integration/previews/about-18/module-2-390.png) · [手机工具箱](docs/integration/previews/about-18/module-4-390.png) · [验收](docs/integration/about-18-checks.json)。

## 历史：CONTACT中央邀请与真实联系方式（contact-17）

保留左上「GAO MINGYUAN / CONTACT」和「联系 / CONTACT」，邀请语「让我们一起创造 / LET'S MAKE SOMETHING.」移回取景器中央；沿原对焦进度退出，信息仍在固定DOM中按原二次寻焦→锁定→快门变清晰。四角固定清晰，最终显示真实联系方式。单独的整合章contact-config.js配置真实邮箱和微信，简历/二维码保持null；没有改独立原型的配置。

邮箱本身、微信号码本身为原生button，和下方复制按钮共用Clipboard API逻辑。微信旁「手机同号」不进入复制值。成功显示中英「已复制」反馈，1.8s后清除；连续操作清掉上次反馈和定时器，按序号防止旧异步结果覆盖新操作。反馈绝对定位不挤动三列。失败允许手动选择复制。简历仍待接入，无虚假链接。

CONTACT底部沿用原向上回卷逻辑，只将图形改成向上双折角；移除片尾THANK YOU FOR WATCHING/感谢观看整行及其占位，返回首页在底部中央。其他章节保持向下折角。

真实本地HTTP Chromium在1920×1080、1440×900、1366×768、390×844、320×568完成：初始→对焦→锁定→快门→联系方式，逐一点击邮箱、复制邮箱、微信号码、复制微信，再向临时输入框执行原生Control+V，四个入口粘贴值逐字相等（共20次）；微信仅号码。验证反馈自动消失、重新对焦、向上按钮回HOME、简历无href，JS错误0。最后桌面三列行高对齐后复测1440/390，8次复制粘贴通过；390减少动态效果/键盘Enter复制也通过。截图已实际查看。

手机为触屏仿真，不宣称实机。线上预览域名被执行环境代理CONNECT 403拦截，不能声称在线上链接内点击验收；本地使用同一待部署资源与真实系统剪贴板，无mock。HOME/WORKS/ABOUT内容与动画未变，其HTML只更新缓存版本。临时粘贴输入框与测试脚本未提交。

[桌面初始](docs/integration/previews/contact-17/before-1440.png) · [桌面完成](docs/integration/previews/contact-17/after-1440.png) · [手机初始](docs/integration/previews/contact-17/before-390.png) · [手机完成](docs/integration/previews/contact-17/after-390.png) · [测试记录](docs/integration/contact-17-checks.json)。

## 历史：三页中文主标题与共享品牌标识（headings-16）

统一左上固定标识：HOME保留GAO MINGYUAN，其余为GAO MINGYUAN / WORKS、ABOUT、CONTACT。桌面left=4.5vw、top=32px、12px/400；手机left=24px、top=24px、11px/400。三页中文主标题共享左边线，英文为辅助字号；作品切换不改变小字标识。

WORKS新增「作品 / WORKS」h1，当前作品名改为较小h2，并与轮盘整体下移；可用舞台统一拟合缩小，3D几何/曲率/透视/惯性/数据不改。桌面为导航留160px，手机40px；切换控件仍以viewport居中，NEXT保持原位。实际所有测试宽度中舞台与导航点击区间隔桌面32px、手机23px，轮盘舞台→作品切换20px、作品切换→NEXT桌面28px/手机30px。详情页排版未改，只有共享动画选择器适配新h2。

ABOUT初始改为「关于我 / ABOUT ME → 影像创作者 → 高明媛 · GAO MINGYUAN → 剪辑 · 摄影 · 导演」。仅整合章启用稳定字号与整体transform移动，沿原展开进度移动/缩小并原路恢复；五个模块图形、路径、内容与节奏保持。320px短屏PROFILE概览起点稍下移，避免新增文字重叠；独立原型不启用新分支。

CONTACT新增「联系 / CONTACT」，邀请语中文「让我们一起创造」，英文辅助；保留原对焦、快门、联系方式布局规则和占位状态。短屏CONTACT沿用独立滚动，不压缩文字。

实际本地HTTP Chromium：1920×1080、1440×900、1366×768、390×844、320×568检查标题左边线、品牌字号/字重/固定位置、WORKS安全区和按钮点击区，无横向溢出。1440/1366/390/320实际打开作品并X返回选中项，ABOUT逐一展开/关闭五模块且NEXT隐藏恢复，CONTACT拍摄后focused，无JS错误，轮盘/详情0视频预加载。五作品详情原文/顺序/奖项及返回05状态另逐尺寸回归。手机为触屏仿真，不宣称真实设备或新增性能数据；线上域名受执行网络限制未进行线上浏览器复核。

[桌面作品](docs/integration/previews/headings-16/works-1440.png) · [手机作品](docs/integration/previews/headings-16/works-390.png) · [桌面关于](docs/integration/previews/headings-16/about-1440.png) · [手机关于](docs/integration/previews/headings-16/about-390.png) · [桌面联系](docs/integration/previews/headings-16/contact-focused-1440.png) · [手机联系](docs/integration/previews/headings-16/contact-focused-390.png) · [验收记录](docs/integration/headings-16-checks.json)。

## 历史：用户确认文案与名称优先排版（copy-15）

五部作品按用户原文填写title/role/description；轮盘和详情同一数据源，旅发大会名称统一为「湖南省旅发大会地铁大屏宣传片」。顺序保持FUSION→旅发大会→双子星→生物安全→黄湖雁鸭，普通WORKS默认FUSION；媒体ID、cover、video与上一版逐项一致。

详情文案区顺序为h1作品名→职责→简介→有奖项才显示的奖项，删除上方编号/ROLE标签及年份/类型占位行。数据也移除year/type字段，不保留年份占位。标题20–24px/400，职责22–28px/600；900px以下标题22px、职责24px；正文16px/1.85。仅双子星有award：「釜山东西大学第四届电影艺术展 · 最佳剪辑奖」，无附加年份；其他作品无奖项元素留白，切换时清空旧奖项。正文不含提醒用星号，没有改写、扩写或添加经历。

320px短屏发现旧自动滚到视频逻辑会裁掉标题。现在打开详情保留文案顶部，不因视频在折叠线下就滚走标题；共享图层依然移动至视频的真实位置。详情内换片在180ms淡出后的不可见中点同步scrollTo(0,0)，再180ms进入新文案，避免新作品停留在上一部的滚动位置。原封面动画800ms、曲面路径、媒体播放与导航保持，不增加动画循环/计时器或逐帧测量。

实际Chromium本地HTTP测试1920×1080、1440×900、1366×768、390×844、320×568，每尺寸逐一遍历五部：逐字核对用户原文、DOM顺序和标题/职责/正文边界；无年份/占位/星号、无横向溢出，标题始终从文案顶部显示。奖项只在第三部显示、换片后清空。进入详情0视频请求、同封面poster，X返回最后05与对应标题，JS错误0。

另在1440×900、390×568、320×568暂停浏览器真实共享动画，核对起终点边界误差<0.1px、打开不自动滚走标题；滚动至圆形按钮可真实播放旅发大会，X收回返回02。未声称真实设备/线上预览或新增性能基准。五个原视频、五张封面、轮盘与HOME/ABOUT/CONTACT设计不变。临时脚本不提交，摘要及截图有意保留。

[桌面旅发大会](docs/integration/previews/copy-15/project-2-1440.png) · [手机双子星奖项](docs/integration/previews/copy-15/project-3-390.png) · [320px标题与长文](docs/integration/previews/copy-15/project-2-320.png) · [验收记录](docs/integration/copy-15-checks.json)。

## 历史：FUSION和黄湖雁鸭接入，五部视频齐全（works-14）

用户本次两份附件已逐字节接入，不重剪、不转码、不静音：
- FUSION PARK(FUSION选品会开幕视频)_1.mp4 → assets/videos/fusion-opening.mp4，13,947,118B，34.28秒，1920×1080，H.264/AAC双声道48kHz；SHA-256 0e50fd02a9d36f4470991da9487d734dd1dd3de84094b0a273262297ed126a57。
- 黄湖雁鸭.mp4 → assets/videos/huanghu-wildfowl.mp4，13,840,353B，32.72秒，1920×1080，H.264/AAC双声道48kHz；SHA-256 c4e82b8c5093c7b8bb7fa7c216a1c816ed99893f30a5353b6505fcae91045f50。

五部顺序不变，现均有封面和视频。第3部保持上一轮最新双子星固定原文件地址，第2/4部与所有封面不改。继续使用白圆播放按钮和原生控制栏；只修改数据路径与资源，不改布局/播放器/导航/轮盘逻辑。公共入口升级缓存版本。

Chromium本地HTTP实际检查：
- 1440×900：两支均完整播放至ended。FUSION857帧、黄湖雁鸭818帧，0丢帧；仅播放前initial waiting，没有playing后的再次waiting/stalled。单次点击首帧约87.1/41.3ms，playing约103.6/82.9ms。
- 390×844触屏仿真：两支各约5秒、各137帧，0丢帧；首帧约83.4/39.9ms，playing约100.4/67.0ms。未测试手机整支或实机。
- 轮盘和详情打开0视频请求，只在点击圆形按钮后请求对应新文件；默认FUSION，五部数据均有cover/video。先显示原封面，播放后按钮隐藏；音量1、muted=false、AAC解码字节>0。
- X关闭清除src，分别回轮盘01/05，JS错误0。封面和视频与原附件一致，哈希/语法/Git差异通过。
- 第二次播放的测试探针重复绑定导致原始事件表有成对条目，不将其视为额外缓冲；生产代码没有增加监听器。采样脚本不提交。

本轮没有在受网络限制的实际预览域名测量线上首帧/缓冲；这些单次本地样本不代表真实网络、所有手机或人工听音验收。原媒体、摘要和两张截图为有意保留。

[数据](docs/integration/works-14-checks.json) · [原文件校验](docs/integration/works-14-hashes.json) · [FUSION桌面实播](docs/integration/previews/works-14/fusion-desktop.png) · [黄湖雁鸭手机视口实播](docs/integration/previews/works-14/huanghu-mobile.png)。

## 历史：接入最新双子星原视频（gemini-13）

唯一有效版本为用户本次上传「22.12.12 双子星出走计划_1.mp4」，此前所有双子星附件作废。已成功读取并逐字节保存为media-sources/gemini-revised.mp4，33,331,700B，1920×1080，67.4674秒，H.264 + AAC双声道48kHz。SHA-256：6cd91a07748ffa2dbaa501d28cd84db10206c88ecf4a496c8c10b62858c4bdf5，与附件一致，无压缩、转码、重剪或静音。moov位于文件前部，未改写文件。

视频使用该仓库固定提交ccecc4a80ec2c18d29650335f0819c1a0212ed43的原文件HTTPS地址，避免较大媒体进入Sites静态资源包；同一原生播放器直接支持此video URL，无新增播放器或框架。HTTP HEAD 200、实际Range请求206，Content-Range bytes 0-1023/33331700，支持字节范围；不依赖可变分支的最新版内容。公开仓库媒体地址是预览依赖，今后可将video字段换成专用媒体CDN直链。

只接入第3部，其他四部数据、两支既有视频、五张封面、顺序、圆形按钮和关闭动画均未改。第1 FUSION和第5黄湖雁鸭仍待网页播放版；现在第2/3/4部可播放。

Chromium实际测试（本地HTTP详情文档 + 真实GitHub远程媒体源，沿用环境代理，不拦截/替换媒体响应）：
- 1440×900：轮盘/详情进入0视频请求，双子星原封面先显示；点击按钮后首个requestVideoFrameCallback约354.7ms，playing约355.6ms。整支播放至ended，约67.9s墙钟，2022视频帧、0丢帧；仅初始waiting，playing后无再次waiting/stalled。
- 390×844触屏仿真：点击首帧约274.1ms，playing约290.4ms；约5秒采样164帧、0丢帧，采样内无中途缓冲；没有宣称手机整支已测。
- 两视口muted=false、volume=1、AAC音频解码字节>0；仅保留原声设置和原始音轨，没有人工听音或实机扬声器验收。
- X关闭释放src并返回轮盘03，封面保持gemini.png，JS错误0。语法/差异/附件哈希检查通过。

这是实际远程媒体播放测试，但不是受网络限制的chatgpt.site预览页在线端到端测量；不能将单次样本当作所有网络/设备的稳定性能承诺。手机为触屏仿真，不是实机。临时测试程序未提交，原始媒体和验收摘要有意保留。

[测试JSON](docs/integration/gemini-13-checks.json) · [桌面封面](docs/integration/previews/gemini-13/before-1440.png) · [桌面播放结束](docs/integration/previews/gemini-13/playing-1440.png) · [手机播放](docs/integration/previews/gemini-13/playing-390.png)。

## 历史：简化详情播放器（player-12）

删除video-note元素及其样式、文本更新、playing监听和共享动画选择器，不留视频下方提示或占位高度。播放失败仍沿用画框内部的错误处理；不再在视频下方输出加载/自动播放说明。

中央PLAY VIDEO文字换为白色圆形按钮和深蓝色右三角，浅色封面上使用轻微阴影。桌面56px、手机48px，保留双语aria-label、键盘焦点及触摸操作。点击前仍无video.src；点击才加载并播放、立即隐藏中央按钮，暂停后不重新覆盖原生controls。所有作品共用同一模板，没有视频的作品仍只有封面，不提供假播放入口。

Chromium本地HTTP：1440×900、390×844、320×844。测量media高度与video-frame高度一致，无提示留白；圆形按钮中心与画框中心误差<1px，白底、50%圆角、按钮无可见文字。进入详情0视频请求，桌面Enter/手机tap后真实播放旅发大会，仅请求对应文件；原生controls保留、中央按钮播放/暂停后均隐藏。全部5部循环切换无src残留、无提示元素和JS错误；X关闭保持02。实际查看桌面/手机截图，语法与Git差异检查通过。

未改变封面、视频字节/原声、作品内容、轮盘或其他章节设计。没有新增循环或滤镜；本轮未声称线上性能或实机验收。

[桌面播放前](docs/integration/previews/player-12/before-1440.png) · [手机播放前](docs/integration/previews/player-12/before-390.png) · [手机原生控制栏](docs/integration/previews/player-12/playing-390.png) · [检查记录](docs/integration/player-12-checks.json)。

## 历史：ZIP原图封面（covers-11）

五张封面已从作品集封面.zip逐字节取出，未重绘、裁剪、重编码或修改视频内容。按文件名对应现有顺序：FUSION→旅发大会→双子星→重视生物安全→黄湖雁鸭。轮盘、详情播放前img及video.poster共用同一cover字段。取消轮盘旧的grayscale(1)滤镜，让封面与详情保持用户原色；不改轮盘的几何、尺寸、透视、惯性或共享展开逻辑。

- FUSION PARK(FUSION选品会开幕视频)_封面.png → assets/covers/fusion.png
- 第二届湖南旅发大会宣传视频_封面.png → assets/covers/hunan-tourism.png
- 22.12.12 双子星出走计划_封面.png → assets/covers/gemini.png
- 生物安全_封面.png → assets/covers/biosafety.png
- 21.12.30 黄湖雁鸭_封面.png → assets/covers/huanghu.png

Chromium本地HTTP检查1440×900、390×844：五封面均成功加载，普通WORKS默认FUSION；详情逐一切换五部，poster对应同一原图，视频无src且0媒体请求；点击播放第4部才请求对应视频，X收回保持作品04、清除视频src。实际检查桌面/手机轮盘及详情截图。封面齐全，但第1/3/5部视频仍等待网页播放版，双子星仅用重剪版，未伪称已接入；另两原视频未修改。

本轮未进行受网络限制的线上首帧/整支缓冲测试，也未新增性能基准。未改HOME/ABOUT/CONTACT设计、视频原声或播放器逻辑。临时脚本不提交，封面与验收摘要有意保留。

[原文件映射及SHA-256](docs/integration/covers-11-map.json) · [浏览器检查](docs/integration/covers-11-checks.json) · [桌面轮盘](docs/integration/previews/covers-11/works-1440.png) · [手机轮盘](docs/integration/previews/covers-11/works-390.png) · [手机详情](docs/integration/previews/covers-11/detail-390.png)。

## 历史追加：新版双子星与封面等待，原视频音频/播放采样

用户最新「双子星出走计划_片段1.mp4」替代先前版本，是唯一有效待接入版本；download_file仍返回超过32MiB限制。双子星video继续留空，不能回退旧版，也不改变其他四支。用户已决定FUSION/双子星/黄湖雁鸭先保留封面、后补网页播放版。

五张对话内图片可视觉识别为双子星、FUSION、旅发大会、生物安全、黄湖雁鸭，但当前上下文没有图片下载ID、文件路径或原文件名；workspace附件目录只有两支旧视频。已请求将五张原图以文件或<32MiB的ZIP提供。不会重绘、截取其他画面或将假封面标记为原图；当前预览尚未接入这五张用户封面。

已接入两支原视频的追加本地HTTP/Chromium测试（测试脚本的WebAudio探针只存在于浏览器测试，生产播放器未改）：
- 进入WORKS和详情均0个视频请求，用户点击PLAY VIDEO后才设置src。
- 文件带AAC双声道48kHz音轨；整段解码平均/峰值电平：旅发大会-21.7/-2.6dB，生物安全-20.3/-4.3dB，非无声文件。
- 1440×900和390×844浏览器：muted=false、volume=1、AudioContext running，实际音频RMS约0.080/0.105，非零波形连接至destination，确认浏览器媒体输出路径有声音信号。没有人工听音或真实设备扬声器测试。
- 每支每视口采样约5秒：桌面旅发大会126帧/0丢帧、生物安全125帧/0丢帧；手机视口各126帧/0丢帧。仅初始waiting，playing后无再次waiting/stalled。初次playing约93/123ms（桌面）、118/136ms（手机视口），本地服务器及测试音频探针环境，不是线上网络指标或实机SLA。
- 换片和关闭释放src，返回轮盘04正常。原文件和生产播放逻辑保持不变。不能把短样本解释为长视频、网络或所有设备均不卡。

[原始追加采样](docs/integration/media-audio-playback-checks.json)。现有media-10预览部署已确认succeeded；它仍只有第2、第4部视频和既有占位封面，不是五张新封面/新版双子星已完成的预览。

## 历史：真实作品排序与附件接入（media-10，部分完成）

**当前仅第2、第4部可播放。** 第1 FUSION、第3双子星、第5黄湖雁鸭的原附件超过当前download_file工具32MiB读取上限，已请求原文件下载链接；不将未读取的文件标记为已接入，不生成虚假视频URL，也不另找/剪辑/压缩替代片段。

统一顺序（轮盘与详情同一projects-data.js）：
1. FUSION 选品会开场视频 ← FUSION PARK(FUSION选品会开幕视频).mp4（待可下载原文件链接）
2. 湖南省旅发大会地铁大屏 ← 第二届湖南旅发大会宣传视频.m4v（已接入）
3. 《双子星出走计划》 ← 双子星出走计划_片段.mp4（用户选好的倒计时片段，待链接，不另行剪选）
4. 《重视生物安全》 ← 重视生物安全_片段.mp4（已接入）
5. 《黄湖雁鸭》 ← 黄湖雁鸭_片段.mp4（待链接）

普通WORKS入口无selected参数时从FUSION开始，忽略上次会话保存；明确的selected深链、详情关闭/历史返回仍恢复对应作品。保留稳定ID，防止已有链接失效。年份、职责、类型和简介维持明确待填写状态，不推测经历。封面仍为既有中性占位，本轮未选取或生成封面。

两份已接入文件是逐字节复制，无转码、重剪、静音或重混：
- assets/videos/hunan-tourism-screen.mp4：原.m4v实际为MP4容器，1920×1080，15.04秒，H.264/AAC，20,214,630B。仅站内扩展名使用.mp4确保媒体类型，文件字节不变。SHA-256 c37bc33aeeb244b50cd898580473e01cf0b78aed2c8ff081ef22117107b19bba。
- assets/videos/biosafety-excerpt.mp4：3840×2160，22.36秒，H.264/AAC，25,726,921B。SHA-256 bf4def718fa1cf2252dad5bc16fbc59b467711d9c024191c315910b1ef4fa039。

Chromium1440×900和390×844：有旧第5部会话记录时新WORKS仍选FUSION；五个标题顺序准确；轮盘及进入详情前/后均0视频请求，主动播放才请求对应视频；两视频真实播放，尺寸/时长正确，muted=false、volume=1，AAC音频解码字节数>0。未以此声称人工听音验收；原音轨字节完整性由文件SHA一致支持。切换至第3部释放src且显示待接入，不展示假播放入口；第4部播放后X返回轮盘04，隐藏播放器无src。手机为触屏仿真，不是实机测试。

[验收JSON](docs/integration/media-10-checks.json) · [湖南桌面实播](docs/integration/previews/media-10/placeholder-02-1440.png) · [生物安全手机实播](docs/integration/previews/media-10/placeholder-04-390.png)。

## 历史：详情紧凑构图与导航安全区（composition-9）

- 详情使用同一个最大1320px内容容器，主内容35/65双栏、间距40px。上一部/下一部位于同一容器下方28px正常文档流中，不再固定漂浮于视口底部；长文可正常滚动，不覆盖内容。
- 桌面正文左边距32–80px，右侧160px专用安全区，连同容器居中余量避开右侧导航完整112px点击区与16px右间距。手机右侧40px，避开16px竖向栏及其向左8px扩展热区；不改变导航层级、样式、位置或指示条。900px以下改上下布局。
- 职责28–36px/600，作品名22–28px/400，介绍16px/1.85，年份/类型15px，ROLE辅助11px；手机职责28px、作品名24px。只调整排版，不改项目字段或介绍。
- 详情遗留Anaphy署名替换为GAO MINGYUAN，保持一个原有署名位置，无新增品牌标题；浏览器默认标题也同步。HOME和其他已确认章节不改设计。
- 没有修改任何运行JavaScript、轮盘、ABOUT/CONTACT原型、作品数据或媒体加载策略。复用原详情组件，公共HTML入口仅更新缓存版本。

Chromium实际检查1920×1080、1440×900、1366×768、390×844、320×568，每尺寸遍历全部5部作品；职责/标题/正文在指定字号范围，16:9无拉伸，无横向溢出。视频右缘与导航完整热区最小间隙桌面32px、手机15px；实际hit-test落到详情iframe，X与视频不相交。内容控件中心与内容容器对齐。X返回保留最后作品05。

现有所有职责都是相同占位，已逐部检查；另以浏览器临时路由注入长职责及约250字测试说明，不提交修改后的作品数据、不虚构经历。1366和390px长文可滚动、无溢出、可切换下一部。

共享封面动画三个尺寸起终点误差<0.1px、X收回通过；临时H.264测试验证主动播放、停止/释放、失败恢复及画框稳定。未新增动画循环、滤镜或逐帧布局读数；本轮未重测FPS或堆，不把此前性能数据视为本轮测量。手机为Chromium触屏仿真，未声称真实设备/Safari测试。

[桌面1440](docs/integration/previews/composition-9/detail-1440.png) · [1366](docs/integration/previews/composition-9/detail-1366.png) · [1920](docs/integration/previews/composition-9/detail-1920.png) · [手机390](docs/integration/previews/composition-9/detail-390.png) · [320](docs/integration/previews/composition-9/detail-320.png) · [长文测试](docs/integration/previews/composition-9/long-test-1366.png) · [验收记录](docs/integration/composition-9-checks.json)。

## 历史：ABOUT导航状态与中文职责优先（hierarchy-8）

- ABOUT桥接层仅观察原模块的data-state变化；opening即将NEXT禁用/inert并240ms淡出，展开和closing阶段保持隐藏；overview恢复后淡入。未改变ABOUT的SVG路径、姓名、时间轴、关闭逻辑或任何动画时钟。右侧导航保持可用，其他章节NEXT照常显示。减少动态效果时不播放淡入淡出。
- WORKS详情将原role字段移至作品名前作为主视觉（桌面34–60px、600字重，手机34px）；中文职责标签14px、ROLE辅助10px。作品名上限64→46px，手机38→28px，约缩小26–28%；中文介绍16px、行高1.85、清晰白色，年份/类型14px。没有新增、修改或翻译项目经历，所有作品仍共用原数据和渲染器。
- 没有新增循环或逐帧测量；NEXT仅状态变化时发送消息，采用CSS透明度过渡。原缓存详情、视频策略、轮盘和共享展开/收回逻辑未变。
- Chromium实际操作1440×900、390×844、320×844：每个尺寸逐一打开/关闭全部5个ABOUT模块，验证NEXT隐藏/禁用且程序click不跳转，关闭恢复；从概览NEXT进入CONTACT正常。逐一浏览5部作品，核对职责/介绍与数据完全一致，字号职责>作品名、正文16px，无横向溢出；详情内上一部/下一部及X返回最后作品通过。三尺寸共享动画起终点误差<0.1px，关闭可点击。
- 手机为触屏仿真，未声称真实硬件或新增性能基准。HOME泡泡、轮盘、ABOUT/CONTACT源动画及projects-data.js均未改；各入口仅更新公共资源缓存版本。

[桌面职责层级](docs/integration/previews/hierarchy-8/detail-1440.png) · [手机职责层级](docs/integration/previews/hierarchy-8/detail-390.png) · [ABOUT展开无NEXT](docs/integration/previews/hierarchy-8/about-390.png) · [320px](docs/integration/previews/hierarchy-8/detail-320.png) · [验收记录](docs/integration/hierarchy-8-checks.json)。

## 历史：详情内切换与展开性能（project-7）

详情新增上一部/下一部与编号，360ms轻微横移/淡入，使用同一数据、详情文档与播放器；关闭返回最后浏览的作品。详情内换片使用replaceState，浏览器后退关闭、前进恢复该作品。

WORKS空闲预热无作品ID的详情外壳；后续复用单一iframe，只复制当前封面。视频仅主动播放时请求，换片和关闭释放源。原轮盘几何与800ms展开动画保留。桌面重复打开响应中位数62.3→21.6ms，手机视口68.4→21.3ms；桌面仍有长帧，缓存会增加固定内存占用，十轮堆也有小幅增长，不声称已消除所有卡顿或泄漏。

[完整诊断、数据、方法和限制](docs/integration/performance/PROJECT-7.md) · [基线](docs/integration/performance/project-7-before.json) · [更新](docs/integration/performance/project-7-after.json) · [逐轮内存](docs/integration/performance/project-7-memory.json)。

## 历史：六项细节优化（details-6）

1. NEXT 改为两个白色小 V 折角，移除圆环；保留双语文字、至少 112×48 点击区域与 viewport 水平居中。悬停仅轻移 3px。
2. 桌面 WORKS 控件固定在底部 104px，给 NEXT 留出至少 28px 空隙；手机布局不变。
3. CONTACT 返回首页沿现有四章轨道从 -3H 向 0 回卷，约 1000ms，快速起步、柔和减速；实际经过 ABOUT、WORKS。回卷期间冻结章节循环、锁定输入，不新增 HOME。首次从 CONTACT 直达时仅为未绘制的 HOME 预绘一帧，不修改气泡视觉公式。
4. 桌面轮盘在场景适配层统一乘 0.9，封面、圆环半径、投影一起缩小；移动端仍为 1，原拖动/惯性/吸附参数保留。
5. 删除加号、快捷菜单 DOM、事件、消息与 CSS；保留非交互品牌文字与右侧四章导航、唯一滑动指示条。
6. 手机 ABOUT 姓名固定字号、行高和定位方式，测量原起终点后以同一个进度连续 translate/scale；避免旧实现中文先变大再缩小。正反向均约 822ms，五模块路径与整体 1100ms 节奏不变。

**浏览器验收**：Chromium，桌面 1920×1080、1440×900、1366×768、1280×720，手机视口 320、375、390、430px。桌面中央封面宽度为基线约 90%，390px 保持 100%；控件与 NEXT 热区分离且按钮居中、可点击。四种手机宽度分别打开/关闭全部五模块，名字字号在动画内保持不变，原起终点误差 <0.2px，反向恢复误差 <0.1px。

在 1440×900、390×844、320×568 从 CONTACT 冷启动点击返回，暂停浏览器原轨道动画逐段验证 ABOUT、WORKS、HOME 的顺序；仅四个真实章节，HOME 始终 top:0，重复点击/滚轮不新增历史或打断动画；中途各章节采样 rAF 增量最多 1（没有持续动画循环）。保持同一个指示条。作品详情三个尺寸实际点击展开/收回，共享封面起终点误差 <0.1px。

本轮未重新采集完整 FPS 或长任务对比，不能把此前 runtime-5 数值当成本轮测量。手机是 Chromium 触屏仿真，未声称真实手机或 Safari 测试。

截图：[桌面 WORKS](docs/integration/previews/details-6/works-1366.png) · [手机 ABOUT 初始](docs/integration/previews/details-6/about-start-390.png) · [手机 ABOUT 展开](docs/integration/previews/details-6/about-open-390.png) · [回卷经过 ABOUT](docs/integration/previews/details-6/rewind-about-1440.png) · [回卷经过 WORKS](docs/integration/previews/details-6/rewind-works-1440.png)。

以下为历史轮次记录，旧菜单、圆形 NEXT 与 CONTACT 一步循环描述仅对应当轮，已被本轮替代。

## 历史：返回路径与性能（runtime-5）

- 兼容 `.html` 和无后缀 URL。已在本地模拟静态托管重定向复现 `/project` 不识别、旧箭头保留、`/works` 被误判 HOME 的问题；修复后走同一 WORKS 轮盘收回动画。此为受控复现，没有声称已抓取线上托管 HTTP 头。
- `project.html` 从 HTML 层就提供统一右上角白色 SVG X；关闭链接明确指向 WORKS + 作品 ID。嵌入详情仍通过父层执行原 800ms 反向动画；历史条目带本次实例标记并校验返回路径，无法验证时显式回 WORKS。直接详情、未知作品或部分加载时也不盲目返回浏览器历史中的 HOME。
- CONTACT 底部为 BACK TO HOME / 返回首页，仍水平居中并考虑安全区；使用原封闭章节轨道的一步、约 1 秒返回，不穿过中间两章。唯一章节指示条保持并移动。
- 当前章节按需加载，访问过的实例保留；隐藏章节使用 visibility + inert 和显式运行生命周期停止 rAF/定时器。页面位移时冻结离开章节，保留其画面，只启动进入章节；will-change 只在章节位移期间启用。
- 修复轮盘停稳后不断设置相同吸附目标的空转；原弹簧、卡片尺寸、透视和拖动算法保留。清理隐藏时未结束的拖动状态。
- CONTACT 保留原信息区 blur 范围、二次寻焦、快门与几何，仅减少相同文案、属性、SVG 路径的重复写入。ABOUT 只增加隐藏暂停/恢复时钟，不改变路径、布局或动画时长。
- HOME 保留原 shader、气泡几何和互动公式。正常硬件仍采用原分辨率上限和绘制节奏；仅检测到软件 WebGL 时把背缓冲限制约 36 万像素，空闲最多 12 次/秒，交互阶段最多 24 次/秒，为输入留出主线程时间；不是取消气泡效果。用户手动暂停状态保留。

**实测**：Chromium 154，本地 HTTP 普通路径 + `.html→无后缀` 重定向环境，1920×1080、1440×900、1366×768、390×844、320×568。按 HOME→WORKS→非首部作品→详情→X 返回→再次打开/浏览器后退→ABOUT 模块/菜单关闭→CONTACT→返回 HOME 验收。轮盘恢复选中 ID/角度，关闭后滚轮/拖动继续可用，外层 timeOrigin 未变。手机用真实触屏事件验证轮盘、PROFILE、关闭和返回；隐藏中途动画停止、返回续播，HOME 手动暂停保持；原共享过渡的起点/终点误差仍 <0.1px。

[性能方法、数值及限制](docs/integration/performance/RUNTIME-5.md) · [实际采样 JSON](docs/integration/performance/runtime-5-samples.json)。没有可靠的真实手机 FPS 或 GPU 显存数据，不作此类声明；未测试 Safari/Firefox，也没有真实作品视频可验证。

截图：[桌面 X](docs/integration/previews/runtime-5/detail-desktop.png) · [手机 X](docs/integration/previews/runtime-5/detail-mobile.png) · [桌面返回首页](docs/integration/previews/runtime-5/contact-desktop.png) · [手机返回首页](docs/integration/previews/runtime-5/contact-mobile.png) · [320px](docs/integration/previews/runtime-5/contact-short-mobile.png)。

以下为历史轮次记录，文件保护清单与测试结论仅对应当轮；当前运行优化以本节为准。

## WORKS 共享封面展开与统一关闭（shared-project-4）

原来点击中央封面会执行顶层 `location.assign(project.html)`。现在整合入口保留同一外层文档和同一个轮盘 iframe，复用原 `project.html` 作为独立详情文档；URL 仍为 `project.html?id=…`。进入详情和关闭都不重载外层页面。

- **800ms 连续空间过渡**：复制选中作品的实际 3D 分片 DOM 与已计算的相机/圆环变换，只保留这张封面，逐渐展平分片并移动、缩放到原详情视频区域。其余卡片和轮盘文字退去；详情文字随后逐步出现。不是仅对整页做透明度动画，也不依赖 View Transitions API。
- **反向收起**：相同的 Web Animations 路径反向播放，封面从视频区域回到原 3D 位置，其余作品重新出现。关闭前重新测量，适应详情滚动及窗口变化。展开结束即释放临时 3D DOM/动画，关闭时按当前几何重建，不让额外 GPU 图层在阅读详情时常驻。关闭期间视频暂停，轮盘恢复原角度与选中 ID。
- **轮盘边界**：只新增 `setSuspended` 暂停/恢复 API 与一个整合钩子，暂停时清除惯性/待吸附目标、停止推进相机；尺寸、透视、曲率、拖动、滚轮、弹簧和吸附计算原样保留。使用现有锁文件重建 bundle，没有新增运行依赖。
- **历史与重复操作**：详情 pushState，X 触发返回，popstate 执行收起；前进可再次展开。动画中后退反向运行，关闭中前进可继续展开；重复点击不会重复建立详情层/历史条目。普通章节 NEXT/轮盘滚轮隔离规则保持。
- **统一 X**：作品详情、ABOUT 模块、全站快捷菜单共用白色 SVG X、48×48 热区、右上角边距、悬停/键盘反馈与安全区域。快捷菜单关闭只关闭菜单，保留原章节/模块。CONTACT 不新增 X。修复详情短屏滚动时正文动画层遮挡 X 的层叠问题；X 不随头部滚动。
- **兼容**：无 View Transitions API 仍完整动画；减少动态效果或缺少 Web Animations 时直接进入/关闭可用详情，不强行动画。直接访问/刷新 `project.html?id=…` 仍正常呈现独立详情，X 返回选中的 WORKS；这种没有原始轮盘实例的入口使用正常链接返回。
- **失败恢复**：详情加载失败会清理临时图层、恢复轮盘与导航，并显示双语重试提示，不冻结界面。

### 本轮实际测试

本地 HTTP + Chromium，1920×1080、1440×900、1366×768、390×844、320×568；手机是浏览器触屏仿真，未测试真实设备、Safari 或 Firefox。

- 五种尺寸实际点击作品 01、03、05，展开、X 关闭、历史前进/后退，返回后编号与选中 ID 正确；外层 performance.timeOrigin 不变，原轮盘 iframe 保留，暂停/恢复正确。
- 三种尺寸检查展开的 0ms、400ms、接近 800ms 几何：初始共享图层与原封面的边界、最终与视频框的边界误差均 <0.1px。开启和关闭中间截图来自浏览器原动画暂停在 400ms，没有拼接或重绘。
- 桌面与两种手机测试展开中后退、收起中前进、重复历史操作、窗口变化和直接详情链接/刷新；连续三次点封面及连续三次点 X 不生成重复层或重复历史，正常恢复作品 03。
- 手机详情滚动后 X 仍位于 y=64px、48×48 且真实点击成功；ABOUT/快捷菜单使用同一坐标和样式。
- ABOUT 五模块开关及 TOOLKIT 切换、NEXT 真正纵向滑入 CONTACT、CONTACT 对焦完成通过；未修改 HOME 泡泡、ABOUT/CONTACT 原型文件、作品数据或项目详情布局/资料脚本。
- 模拟关闭 Web Animations 与 View Transitions API，验证详情和 NEXT 仍可使用；减少动态效果通过。模拟详情请求失败，验证轮盘恢复可交互。
- JS 语法、构建、Git 差异与保护文件检查通过。临时脚本、报告、服务器和 node_modules 不提交。当前没有真实视频文件，因此未声称验证真实媒体播放。

| 阶段 | 桌面 | 手机 |
| --- | --- | --- |
| 原轮盘 | [截图](docs/integration/previews/shared-project/works-desktop.png) | — |
| 封面展开中 | [截图](docs/integration/previews/shared-project/opening-desktop.png) | [截图](docs/integration/previews/shared-project/opening-mobile.png) |
| 封面收起中 | [截图](docs/integration/previews/shared-project/closing-desktop.png) | — |
| 详情 | — | [390px](docs/integration/previews/shared-project/detail-mobile.png) / [320px](docs/integration/previews/shared-project/detail-short-mobile.png) |

以下保留上轮验证记录；详情承载方式和关闭逻辑以本轮说明为准。

## 上轮功能修复（integration-fixes-3）

- **NEXT 就绪死锁**：旧桥接在 `DOMContentLoaded` 后再等两次 `requestAnimationFrame` 才发 ready；当浏览器暂停屏外 iframe 绘制时，外层等待下一章 ready，下一章又要等进入视口后才能绘制。现在 DOM 就绪即可通信，另有 iframe load/connect 握手，不依赖屏外绘制。受控浏览器复现中，暂停屏外 rAF 的旧版点击 NEXT 后仍停留 HOME/moving；新版正常进入 WORKS 并结束 moving。这个测试验证暂停条件下的死锁，并不声称已复现每种线上浏览器的所有故障。
- NEXT 使用独立原生 button 和直接 click 绑定，圆、文字、间距与边缘留白共享明确命中区域；键盘 Enter/Space 与触屏均可触发。翻章继续使用 1000ms 真实纵向位移，没有 opacity 替代。
- 手机端移除 `left:12px; transform:none` 覆盖，控件以视口 50% 和自身宽度居中，支持安全区域。CONTACT 单独避让拍摄按钮和片尾；800px 以下短手机视口为固定导航留出 76px 区域，原 CONTACT 文档在其 iframe 内按原响应式布局滚动，不移动其信息模块或修改内部 CSS。
- ABOUT 展开模块和 PROJECT 共用同一白色 SVG X、48×48 点击区域、右上角边距、悬停与焦点反馈。仅关闭控件换装，原关闭/返回处理保留。普通四章节没有新增 X。
- CONTACT 同一信息 DOM 的 blur 连续经过 `20 → 4.5 → 12 → 0px`，先寻找焦点、再锁定；小对焦框收紧/放松，锁定后白色短闪，最后辅助标记消失。完整拍摄约 1.53 秒；重置/中途 Escape 保持连续，减少动态效果直接清晰且无闪光。
- 未修改首页泡泡、轮盘源组件与参数、ABOUT 模块代码、作品数据或视频信息功能。入口 HTML 只更新共享资源版本参数。

### 本轮实际验证

Chromium，本地 HTTP；1920×1080、1440×900、1366×768、390×844、320×568。手机为触屏仿真，不是真机。

- 真实鼠标点击 NEXT 中文文字、控件边缘，以及手机 tap、键盘 Space/Enter；确认 HOME→WORKS、WORKS→ABOUT、CONTACT→HOME，结束后完整吸附；中途测量两章相接边缘误差 <0.1px、轨道 opacity=1。
- 右侧直接跳转 CONTACT、唯一横杠 DOM 持续存在、历史前进/后退、允许区域向上滚轮返回 HOME、轮盘滚轮不翻章。
- 320/390 控件中心等于视口中心，左右边缘命中；CONTACT NEXT 不与拍摄控件或片尾文本相交。
- ABOUT 五模块打开关闭、TOOLKIT 软件切换、PROFILE 内部滚动；详情关闭与 ABOUT 关闭的 48×48 位置一致，作品 03 的中央卡片真实点击进入详情，X 返回后仍选中作品 03。
- 拍摄过程逐帧采样验证第二次失焦、锁定、闪光和最终状态；前后 `.contact-grid` 的几何完全一致。初始 OUT OF FOCUS，过程中 FOCUSING，最终 IN FOCUS；最终十字/小框 opacity=0。
- 减少动态效果、三种尺寸的详情返回和五模块关闭，以及 JS 语法与 Git 差异检查通过。临时服务、自动化脚本、报告不提交。旧轮次测试记录如下，适用范围按该轮说明；未声称测试 Safari、Firefox 或真实手机。

本轮截图：[CONTACT 桌面](docs/integration/previews/fixes-3/contact-desktop.png) · [手机失焦](docs/integration/previews/fixes-3/contact-standby-mobile.png) · [手机定格](docs/integration/previews/fixes-3/contact-focused-mobile.png) · [320px 短屏](docs/integration/previews/fixes-3/contact-short-mobile.png) · [ABOUT 关闭](docs/integration/previews/fixes-3/about-close-mobile.png) · [详情关闭](docs/integration/previews/fixes-3/project-close-mobile.png)。

## 原有轨道导航方式

四个入口路径保持不变：index.html → works.html → about.html → contact.html → index.html。它们现在共用一个常驻外层文档、一条真实纵向轨道和一份固定导航。原有内容文档位于 chapters/home.html、works.html、about.html、contact.html，在同源 iframe 内保持独立样式和脚本作用域。

- NEXT：轨道整体 translate3d，当前章节移出、相邻章节从下方进入，动画 1000ms，缓动 cubic-bezier(.22,.61,.36,1)。结束时准确停在一个完整视口位置。
- 允许区域的鼠标滚轮：向下进入下一章，向上返回上一章。累计阈值和吸附后的短冷却阻止一次惯性滚动连续翻多章。
- CONTACT → HOME 的 NEXT 同样向上移动：将原 HOME 槽位临时放到 CONTACT 下方，完成后无可见跳动地归位。向上从 HOME 返回 CONTACT 使用相同原理；不复制页面或重建 iframe。
- 右侧章节名称、姓名菜单、ABOUT 相关作品：直接定位目标，不播放跨多个章节的长距离动画。
- 页面位移不使用 opacity、页面快照或蓝色淡入淡出。中间时刻同时可见相接的两个真实页面，所有页面与轨道底色为 #002FA7。
- 右侧仅有一个持久的 #site-indicator 元素，固定在轨道之外。横杠不替换、不淡出，以 420ms transform 过渡移到对应章节。手机仍使用水平横杠，窄幅竖排名称不挤压原画布。
- URL 使用原来的四个 HTML 路径，history.pushState / popstate 支持直接访问、刷新、后退和前进；点击当前章节不增加重复历史记录。

减少动态效果下直接吸附，不播放轨道或指示条过渡，CONTACT 既有的无闪光处理保留。根页面和共享资源加入版本参数，避免沿用上一版淡入淡出脚本的缓存。

## 滚轮与触屏的优先级

| 当前区域 | 行为 |
| --- | --- |
| HOME 普通画布区域的滚轮 | 切换相邻章节；泡泡拖动/弹动/点破保持原逻辑 |
| WORKS 轮盘区域 | 滚轮和拖动优先交给轮盘，不翻章 |
| WORKS 标题上方等非交互留白 | 允许滚轮翻章 |
| ABOUT 初始页非控件留白 | 允许滚轮翻章 |
| ABOUT 任意展开模块 | 不用滚轮翻章；PROFILE 在自身区域滚动，到边界也不串章 |
| CONTACT 小屏有内容可滚动时 | 优先滚动该章节内容；到边界后的允许区域可用鼠标滚轮翻章，滚轮不触发对焦 |
| 按钮、链接、输入区、固定导航 | 不将其滚轮用于翻章；Ctrl 滚轮和横向手势不用于翻章 |
| 手机手指滑动 | 保留组件原有手势，不增加全局翻章手势；通过 NEXT 体验连续上滑或点击章节直达 |

原始页面自身仍拥有触摸事件和滚动区域。外层只接收经过区域规则筛选的滚轮消息，不抢 WORKS 拖动、PROFILE 手势或 CONTACT 点击。

## 批准版与修改边界

| 页面 | 批准版实际来源 |
| --- | --- |
| HOME | main 1885091 的首页和 bubbles.js |
| WORKS / PROJECT | main 1885091，已合并 PR #5 |
| ABOUT | PR #9 / about-overview-balance，c2930a9 |
| CONTACT | PR #14 / contact-focus-state-fix，0693928 |

原轨道整合提交为 869299c（基于 7514c5c）。当时将其四个内容文档原样移入 chapters，仅补充 base 路径、章节标识和资源版本；内部 body 标记不变。bubbles.js、ABOUT 的原型文件、作品数据、视频详情脚本/样式、WORKS 视觉 CSS 和原轮盘组件源码保持原样。本轮只在共享整合层统一关闭控件，并调整 CONTACT 脚本中的光学时间曲线，未改 CONTACT 的布局、DOM、资料或样式。

WORKS 源码仅在已有详情跳转处加入导航桥接，避免在子文档里打开详情；重新构建现有 bundle，未改变卡片尺寸、曲率、透视、滚轮、惯性或吸附参数。详情继续复用原 project.html，整合入口的承载方式见上方本轮说明，返回 WORKS 后以稳定作品 ID 恢复位置。URL selected 与原有 sessionStorage 状态同步到外层，非首个作品、跨章节返回及刷新均验证保持。

HOME 离开视口时通过既有暂停按钮暂停后台漂动，返回时只恢复由导航暂停的漂动。用户手动暂停不会被覆盖，核心气泡代码与已经绘制的泡泡不重建。其他章节也保留自身模块状态。

## 实际测试

测试环境：本地 HTTP + Chromium 154，触屏为浏览器仿真，不是真实手机硬件。未验证 Safari / Firefox。

- 1920×1080、1440×900、1366×768、390×844、320×568：实际截图并检查 HOME → WORKS 的中间形态。旧页底边与新页顶边误差小于 0.1px，轨道透明度始终为 1，效果时长为 1000ms。端到端一次记录约 1.28 秒，包含章节就绪等待和绘制，不将动画时长等同于所有设备上的总加载时间。
- 验证唯一指示条 DOM 身份不变、opacity 始终为 1、横向尺寸不变为竖线、切换期间存在真实 transform 中间值。
- 点击 CONTACT 后轨道立即位于 -3 × 视口高度，没有轨道动画，也不经过中间章节；只有同一个指示条继续平滑移动。
- NEXT 正向循环、向上循环、移动中点击导航中断、窗口变化后的吸附、浏览器后退/前进均通过。
- 三个桌面尺寸测试 HOME 普通滚轮、WORKS 内部滚轮只切作品、WORKS 留白向上返回。轮盘视觉与行为沿用批准组件。
- 两种手机尺寸使用真实 touchStart/touchMove/touchEnd 事件验证轮盘拖动、PROFILE 独立滚动、CONTACT 滑动不误对焦/翻章、NEXT 和菜单点击。
- 五种尺寸对比 iframe 内 ABOUT / CONTACT 与批准原型：主体几何、iframe 的真实视口尺寸、ABOUT 五模块可见展开 SVG 和正文一致。
- 验证作品 04 的详情返回、跨章节返回、刷新恢复，以及 CONTACT 拍摄/重新对焦、TOOLKIT 切换、五模块打开关闭、减少动态效果。
- 验证同章节点击不堆叠历史、姓名菜单 Escape、HOME 手动暂停跨章节保留。
- 在 /anaphy-portfolio/ 仓库子路径实测资源加载、作品 03 ↔ 04 的历史恢复、浏览器前进以及从详情页浏览器后退。恢复子文档时使用 replace 导航，避免插入额外历史或截断前进记录。
- 语法、Git 差异、原始内容及资源路径检查通过。临时服务、测试脚本、报告和 node_modules 不提交。

## 截图

| 内容 | 桌面 | 手机 |
| --- | --- | --- |
| HOME | [截图](docs/integration/previews/index-desktop.png) | [截图](docs/integration/previews/index-mobile.png) |
| WORKS | [截图](docs/integration/previews/works-desktop.png) | [截图](docs/integration/previews/works-mobile.png) |
| ABOUT | [截图](docs/integration/previews/about-desktop.png) | [截图](docs/integration/previews/about-mobile.png) |
| CONTACT | [截图](docs/integration/previews/contact-desktop.png) | [截图](docs/integration/previews/contact-mobile.png) |
| NEXT 移动中 | [截图](docs/integration/previews/next-mid-desktop.png) | [截图](docs/integration/previews/next-mid-mobile.png) |
| CONTACT 定格 | [截图](docs/integration/previews/contact-focused-desktop.png) | [截图](docs/integration/previews/contact-focused-mobile.png) |

[同一指示条移动中](docs/integration/previews/indicator-motion-desktop.png) · [手机快捷导航](docs/integration/previews/menu-mobile.png)

为清楚截取中间形态，NEXT 中间截图将浏览器中正在运行的原动画暂停于 250ms；另有未暂停的实时时长测试。截图来自实际渲染，没有拼接两个页面。

## 本地预览与后续修改

在仓库根目录运行 `python3 -m http.server 8000 --bind 127.0.0.1`，访问 http://127.0.0.1:8000/index.html 。远程请使用上方完整交互预览。部署时保留 chapters/、assets/、prototypes/ 等完整运行目录；章节同源承载，不能只上传四个入口文件。

修改页面内容时编辑 chapters/ 对应文档或既有模块脚本，不把旧页面内容放回轨道入口。作品仍编辑 assets/js/projects-data.js，CONTACT 资料仍在 prototypes/contact-interaction/contact-config.js；全部占位保持原样，没有新增真实资料或虚假下载链接。
