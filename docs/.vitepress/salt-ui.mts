import type { DefaultTheme } from 'vitepress'

const docsPath = 'program/salt-ui'

const sections = [
  {
    labels: ['开始使用', 'Get started'],
    pages: [
      ['', '概述', 'Overview'],
      ['getting-started/installation', '安装与接入', 'Installation'],
    ],
  },
  {
    labels: ['设计基础', 'Foundations'],
    pages: [
      ['foundations/theme', '主题', 'Theme'],
      ['foundations/material', '材质', 'Material'],
      ['foundations/glass', 'Glass 玻璃效果', 'Glass'],
    ],
  },
  {
    labels: ['组件', 'Components'],
    pages: [
      ['components/primitives', '基础组件', 'Primitives'],
      ['components/items', 'Item 元项', 'Items'],
      ['components/popup-menu', '弹出菜单', 'Popup menus'],
      ['components/overlays', '弹层与对话框', 'Overlays and dialogs'],
      ['sheet', 'Sheet', 'Sheet'],
    ],
  },
  {
    labels: ['使用指南', 'Guides'],
    pages: [
      ['screen', '构建页面', 'Build a screen'],
      ['navigation', '导航', 'Navigation'],
      ['guides/scrolling', '滚动与列表', 'Scrolling and lists'],
    ],
  },
  {
    labels: ['平台适配', 'Platforms'],
    pages: [
      ['platforms/android', 'Android', 'Android'],
      ['desktop', 'Desktop', 'Desktop'],
      ['adaptive-window', '自适应窗口', 'Adaptive windows'],
    ],
  },
  {
    labels: ['API 参考', 'API reference'],
    pages: [
      ['ui', 'UI 模块索引', 'UI module index'],
      ['reference/utilities', '修饰符与工具', 'Modifiers and utilities'],
      ['core', 'Core 模块', 'Core module'],
    ],
  },
] as const

const publishedPaths = {
  'guides/screen': 'screen',
  'guides/navigation': 'navigation',
  'components/sheet': 'sheet',
  'platforms/desktop': 'desktop',
  'platforms/adaptive-window': 'adaptive-window',
  'reference/core': 'core',
}

function sidebar(prefix: '' | 'en/', language: 0 | 1): DefaultTheme.Sidebar {
  const root = `/${prefix}${docsPath}/`
  return {
    [root]: sections.map(({ labels, pages }) => ({
      text: labels[language],
      items: pages.map(([path, chinese, english]) => ({
        text: language === 0 ? chinese : english,
        link: root + path,
      })),
    })),
  }
}

export const zhSaltUiSidebar = sidebar('', 0)
export const enSaltUiSidebar = sidebar('en/', 1)

export const saltUiRewrites = Object.fromEntries(
  ['', 'en/'].flatMap(prefix =>
    Object.entries(publishedPaths).map(([source, published]) => [
      `${prefix}${docsPath}/${source}.md`,
      `${prefix}${docsPath}/${published}.md`,
    ])
  )
)
