import { defineConfig } from 'vitepress'
import { enSaltUiSidebar, saltUiRewrites, zhSaltUiSidebar } from './salt-ui.mts'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "不要糖醋放椒盐（椒盐音乐官网）",
  description: "Moriafly Official | 不要糖醋放椒盐 | 椒盐音乐 | Salt Player",
  base: '/',
  // Organize sources by topic while preserving published page URLs and anchors.
  rewrites: saltUiRewrites,
  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      themeConfig: {
        langMenuLabel: '切换语言',
        outline: { label: '本页目录' },
        docFooter: { prev: '上一篇', next: '下一篇' },
        sidebarMenuLabel: '菜单',
        returnToTopLabel: '返回顶部',
      },
    },
    en: {
      label: 'English',
      lang: 'en',
      link: '/en/program/salt-ui/',
      title: 'SaltUI',
      description: 'SaltUI documentation for Compose Multiplatform.',
      themeConfig: {
        nav: [{ text: 'SaltUI', link: '/en/program/salt-ui/' }],
        sidebar: enSaltUiSidebar,
      },
    },
  },
  themeConfig: {
    i18nRouting({ page, site }, hash, targetLocale) {
      const relativePath = page.value.relativePath.replace(/^en\//, '')
      const path = '/' + relativePath
        .replace(/(^|\/)index\.md$/, '$1')
        .replace(/\.md$/, site.value.cleanUrls ? '' : '.html')
      const prefix = targetLocale === 'en' ? '/en' : ''
      if (!path.startsWith('/program/salt-ui/')) {
        return prefix + '/program/salt-ui/'
      }

      return prefix + path + hash
    },
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: '首页', link: '/' },
      { text: '椒盐笔记', link: '/saltnote/' },
      { text: '椒盐音频分析', link: '/saltaudioanalyzer/' }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/Moriafly' },
    ],

    sidebar: {
      '/saltplayer/android/': [
        {
          text: 'Salt Player Android',
          items: [
            { text: '概述', link: '/saltplayer/android/' },
            { text: 'USB 独占模式', link: '/saltplayer/android/usb-exclusive' },
          ]
        }
      ],
      ...zhSaltUiSidebar,
      '/program/spw/': [
        {
          text: 'SPW',
          items: [
            // { text: '加入测试', link: '/program/spw/join-dev' },
            { text: '更新日志', link: '/program/spw/changelog' },
            {
              text: '文档',
              items: [
                {
                  text: '渠道',
                  items: [
                    { text: 'Microsoft Store', link: '/program/spw/doc/channel-ms' },
                    { text: 'Steam', link: '/program/spw/doc/channel-steam' },
                  ]
                },
                { text: '安装', link: '/program/spw/doc/install' },
                { text: '启动行为', link: '/program/spw/doc/launch-behavior' },
                { text: '音乐库', link: '/program/spw/doc/music-library' },
                {
                  text: '外观',
                  collapsed: true,
                  link: '/program/spw/doc/appearance',
                  items: [
                    { text: 'DXGI 兼容模式', link: '/program/spw/doc/dxgi-compat-mode' },
                  ]
                },
                { text: '音轨项', link: '/program/spw/doc/track-item' },
                { text: 'SPW 音频引擎', link: '/program/spw/doc/audio-engine' },
                { text: '音频格式支持', link: '/program/spw/doc/audio-format-support' },
                { text: '无间隙播放', link: '/program/spw/doc/gapless-playback' },
                { text: '创意工坊', link: '/program/spw/doc/workshop' },
                { text: '渲染', link: '/program/spw/doc/render' },
                {
                  text: '常见问题 FAQ',
                  items: [
                    { text: 'FAQ（多渠道通用）', link: '/program/spw/doc/faq-common' },
                    { text: 'FAQ（Microsoft Store）', link: '/program/spw/doc/faq-ms' },
                    { text: 'FAQ（Steam）', link: '/program/spw/doc/faq-steam' },
                    { text: 'FAQ（Legacy）', link: '/program/spw/doc/faq-legacy' },
                  ]
                },
                {
                  text: '第三方 App',
                  items: [
                    { text: '音乐标签', link: '/program/spw/doc/app-music-tag' },
                  ]
                },
                {
                  text: '法律信息',
                  link: '/program/spw/doc/legal-information',
                  items: [
                    { text: '隐私协议', link: '/program/spw/doc/privacy_policy' }
                  ]
                },
              ]
            },
          ]
        }
      ]
    },

    footer: {
      message: 'Google/Android 是 Google LLC 的注册商标，Salt Player 和糖醋音乐均是寻浔科技（上海）有限公司在中华人民共和国的注册商标',
      copyright: 'Copyright © 2020-2025 Moriafly. All Rights Reserved.'
    },

    darkModeSwitchLabel: '主题模式',
    returnToTopLabel: '返回顶部'
  },
  markdown: {
    container: {
      tipLabel: '提示',
      warningLabel: '警告',
      dangerLabel: '危险',
      infoLabel: '信息',
      detailsLabel: '详细信息'
    }
  }
})
