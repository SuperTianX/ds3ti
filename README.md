# DS3TI - Dark Souls 3 Temperament Index

<div align="center">

![Dark Souls 3](https://img.shields.io/badge/Dark%20Souls%203-Theme-orange)
![React](https://img.shields.io/badge/React-18.3-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue)
![Vite](https://img.shields.io/badge/Vite-6.0-purple)
![License](https://img.shields.io/badge/License-MIT-green)

**黑暗之魂3 性格指数测试问卷**

参照MBTI/SBTI模式，用黑暗之魂3的世界观和元素打造的性格测试

[开始测试](https://github.com/SuperTianX/ds3ti) · [报告问题](https://github.com/SuperTianX/ds3ti/issues)

</div>

---

## 🔥 项目简介

DS3TI (Dark Souls 3 Temperament Index) 是一个基于黑暗之魂3主题的性格测试问卷网站。通过40道精心设计的题目，分析你在4个维度上的性格倾向，最终得到16种可能的结果类型之一，每种类型都对应一个黑暗之魂3的经典角色。

## ✨ 特性

- 🎮 **4个维度系统**
  - ⚔️ 战斗风格：战士 ↔ 法师
  - 🗺️ 探索倾向：探索者 ↔ 朝圣者
  - ☀️ 信仰倾向：光明 ↔ 黑暗
  - 🤝 社交态度：合作 ↔ 独行

- 🎭 **16种性格类型** - 每种类型对应一个DS3经典角色
  - 灰烬薪王·灰烬人
  - 太阳战士·索拉尔
  - 深渊剑士·亚尔特留斯
  - 洋葱骑士
  - 深渊学者·结晶老者
  - 画家女孩
  - ...等等

- 🎨 **黑暗之魂风格UI**
  - 暗黑哥特风格设计
  - 火焰色调渐变
  - 灵魂粒子动画
  - 中世纪字体

- 📊 **详细分析结果**
  - 维度百分比分析
  - 性格特征标签
  - 优势与弱点
  - 兼容类型推荐

- 📱 **响应式设计** - 支持桌面和移动端

## 🚀 快速开始

### 前置要求

- Node.js 18+
- npm 或 pnpm

### 安装

```bash
# 克隆仓库
git clone https://github.com/SuperTianX/ds3ti.git
cd ds3ti

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

访问 `http://localhost:5173` 查看效果。

### 构建

```bash
# 生产构建
npm run build

# 预览生产版本
npm run preview
```

## 📁 项目结构

```
ds3ti/
├── src/
│   ├── components/           # UI组件
│   │   ├── layout/
│   │   │   └── SoulFrame.tsx         # 页面布局框架
│   │   ├── CharacterResultCard.tsx   # 角色结果卡片
│   │   ├── ProgressBar.tsx           # 进度条
│   │   ├── QuestionCard.tsx          # 题目卡片
│   │   ├── ScaleSelector.tsx         # 7点量表选择器
│   │   └── ...
│   ├── pages/                # 页面组件
│   │   ├── HomePage.tsx              # 首页
│   │   ├── QuizPage.tsx              # 问卷页
│   │   └── ResultPage.tsx            # 结果页
│   ├── data/                 # 数据文件
│   │   ├── questions.ts              # 40道题目
│   │   └── resultTypes.ts            # 16种结果类型
│   ├── hooks/                # 自定义Hooks
│   │   └── useQuizState.tsx          # 问卷状态管理
│   ├── utils/                # 工具函数
│   │   └── scoring.ts                # 评分算法
│   ├── types/                # TypeScript类型
│   └── styles/               # CSS样式
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 🎯 评分系统

### 4个维度

| 维度 | 左极 | 右极 | 含义 |
|------|------|------|------|
| 战斗风格 | 战士 (W) | 法师 (S) | 直接进攻 vs 策略远程 |
| 探索倾向 | 探索者 (E) | 朝圣者 (P) | 好奇探索 vs 目标专注 |
| 信仰倾向 | 光明 (L) | 黑暗 (D) | 理想希望 vs 现实接受 |
| 社交态度 | 合作 (J) | 独行 (O) | 团队协作 vs 独立自主 |

### 类型代码

4个维度的首字母组合成4位类型代码，例如：
- **WELJ** - 灰烬薪王（战士+探索者+光明+合作）
- **SEDO** - 深渊学者（法师+探索者+黑暗+独行）
- **WPLJ** - 太阳战士（战士+朝圣者+光明+合作）

## 🛠️ 技术栈

- **框架**: React 18 + TypeScript
- **构建工具**: Vite 6
- **路由**: React Router 6
- **状态管理**: React Context + useReducer
- **样式**: 纯CSS + CSS变量
- **动画**: CSS Keyframes

## 📸 预览

### 首页
黑暗之魂风格的欢迎页面，带有灵魂粒子动画和火焰色调背景。

### 问卷页
- 7点李克特量表（非常不同意 → 非常同意）
- 单题展示，平滑过渡动画
- 进度条自动保存
- 题目融入DS3场景和剧情

### 结果页
- 对应DS3角色的精美展示卡片
- 角色插画、经典语录、所在位置
- 维度分析进度条
- 性格特征标签
- 优势与弱点分析
- 兼容类型推荐

## 🤝 贡献

欢迎提交Issue和Pull Request！

1. Fork 本仓库
2. 创建你的特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交你的更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启一个 Pull Request

## 📝 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 🙏 致谢

- Dark Souls 3 - FromSoftware
- 16Personalities - 灵感来源
- React & Vite - 技术栈支持

---

<div align="center">

**🔥 赞美太阳！🔥**

Made with ❤️ by SuperTianX

</div>
