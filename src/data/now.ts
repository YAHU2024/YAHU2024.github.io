// ─────────────────────────────────────────────────────────────
// 「最近」页内容源（顶栏「最近」→ #recent 视图）
//
// 结构对应 sandev.cc/zh/notes 的两层内容：
//   1. 动态（timeline）—— 日期 + 一段话（双语 L），渲染成玻璃卡日期流
//   2. 计划（plans）—— 编号 + 代号 + 标题 + 描述 + 进度 + 状态标签
//
// 改内容只动这个文件（面向用户展示的文案字段为双语 L：zh/en 必须同时写）；
// 界面文案在 src/data/copy.ts 的 recentPage 段
// ─────────────────────────────────────────────────────────────

import type { L } from '@/hooks/useLocale'

export interface NowEntry {
  emoji: string
  text: L
}

export interface TimelineEntry {
  /** ISO 日期，如 '2026-09-04' */
  date: string
  text: L
}

export interface PlanEntry {
  /** 代号小标（专有名词，不翻译），如 'UNARCHIVE' */
  tag: string
  title: L
  desc?: L
  /** 进度 0-100，不填则不渲染进度条 */
  progress?: number
  /** 状态标签文字：持续 / 开发中 / 想做 */
  status: L
}

export const now = {
  /** 最后更新时间 */
  updatedAt: '2026-12-08',
  /** 最近动态（新→旧），「最近」页日期流数据源；固定三条，新增时覆盖最旧一条 */
  timeline: [
    {
      date: '2026-12-08',
      text: {
        zh: '重构 UNARCHIVE 笔记编辑器',
        en: 'Rebuilt the UNARCHIVE note editor',
      },
    },
    {
      date: '2026-10-06',
      text: {
        zh: '优化作品站移动端性能',
        en: 'Portfolio site: improved mobile performance',
      },
    },
    {
      date: '2026-10-04',
      text: {
        zh: '调研 UNARCHIVE 前端重构方案',
        en: 'Researching the frontend refactoring plan for UNARCHIVE',
      },
    },
  ] satisfies TimelineEntry[],
  /**
   * 计划清单（新→旧按优先级排），「最近」页编号计划卡数据源
   * 进度 / 状态语义与 projects.ts 对齐：progress 仅进行中有意义
   */
  plans: [
    {
      tag: 'YAHU.GITHUB.IO',
      title: { zh: '把作品站补完整', en: 'Complete the portfolio site' },
      desc: {
        zh: '继续补充真实项目资料、可用入口与展示状态。',
        en: 'Keep adding real project details, working links, and showcase status.',
      },
      status: { zh: '持续', en: 'Ongoing' },
    },
    {
      tag: 'UNARCHIVE',
      title: { zh: '推进笔记编辑器功能重构', en: 'Refactor the note editor' },
      desc: {
        zh: '完善 markdown 笔记编辑实时预览，新增插入分割线、图片、链接等功能。',
        en: 'Improve live preview for Markdown notes; add horizontal rule, image, and link insertion.',
      },
      progress: 80,
      status: { zh: '开发中', en: 'WIP' },
    },
    {
      tag: 'QUICKTRANSLATE',
      title: { zh: '修复一些BUG', en: 'Fix a batch of bugs' },
      desc: {
        zh: '重新编辑 Qn 时操作无法撤销、超长文本朗读失败...',
        en: 'Undo breaks when re-editing a question; read-aloud fails on very long text…',
      },
      progress: 1,
      status: { zh: '开发中', en: 'WIP' },
    },
  ] satisfies PlanEntry[],
}
