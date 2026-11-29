"use strict";
// 顺序同时用于轮盘和详情切换。稳定 id 保留，视频仅主动播放时加载。
// 未提供的职责、年份、简介不推测；空 video 表示原附件尚未接入。
// 双子星仅使用用户最新的「双子星出走计划_片段1.mp4」；它尚超过32MiB读取上限，不得回退旧版。
window.PORTFOLIO_PROJECTS = [
  { id: 'placeholder-01', title: 'FUSION 选品会开场视频', year: '', type: '类型待填写', role: '职责待填写', description: '项目介绍待填写。', cover: 'assets/covers/fusion.png', video: '' },
  { id: 'placeholder-02', title: '湖南省旅发大会地铁大屏', year: '', type: '类型待填写', role: '职责待填写', description: '项目介绍待填写。', cover: 'assets/covers/hunan-tourism.png', video: 'assets/videos/hunan-tourism-screen.mp4' },
  { id: 'placeholder-03', title: '《双子星出走计划》', year: '', type: '类型待填写', role: '职责待填写', description: '项目介绍待填写。', cover: 'assets/covers/gemini.png', video: '' },
  { id: 'placeholder-04', title: '《重视生物安全》', year: '', type: '类型待填写', role: '职责待填写', description: '项目介绍待填写。', cover: 'assets/covers/biosafety.png', video: 'assets/videos/biosafety-excerpt.mp4' },
  { id: 'placeholder-05', title: '《黄湖雁鸭》', year: '', type: '类型待填写', role: '职责待填写', description: '项目介绍待填写。', cover: 'assets/covers/huanghu.png', video: '' }
];
