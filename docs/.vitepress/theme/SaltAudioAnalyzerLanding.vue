<script setup>
import { withBase } from 'vitepress'

const project = 'https://github.com/Moriafly/SaltAudioAnalyzerSource'
const release = project + '/releases/latest'
const googlePlay = 'https://play.google.com/store/apps/details?id=com.xuncorp.saltaudioanalyzer'
const mark = withBase('/saltaudioanalyzer/icon.png')

const features = [
  {
    id: 'sound-microscope',
    heading: '声音显微镜',
    description: '在语谱图上框选要检查的时间和频率，听清某一段声音里的细节。',
    details: [
      '拖动选区边缘，分别调整时间与频率范围',
      '在原声、只听选区和降低选区之间切换',
      '导出选区，或保存处理后的整首音频'
    ],
    screenshot: {
      file: 'sound-microscope.webp',
      alt: '声音显微镜在语谱图上框选一段时间和频率，下方是全曲波形与播放控件'
    }
  },
  {
    id: 'audio-analysis',
    heading: '音频分析',
    description: '查看全曲和局部语谱图、波形及 1–8 声道的分析结果。',
    details: [
      '按 EBU R128 测量综合响度，查看响度随时间的变化',
      '查看采样峰值、估计真峰值和均方根电平（RMS）',
      '导出附带分析范围和参数的 PNG 分析报告'
    ],
    screenshot: {
      file: 'audio-analysis.webp',
      alt: '音频分析页显示电平和响度测量表、分析报告入口及响度变化曲线'
    }
  },
  {
    id: 'metadata-editor',
    heading: '专业元数据编辑',
    description: '编辑歌曲信息和内嵌封面，也能对曲库里的多首歌曲批量修改。',
    details: [
      '修改标题、艺术家、专辑和自定义字段',
      '编辑 FLAC 的 Vorbis 标签，或分别处理 MP3 的 ID3v2、APE 和 ID3v1 标签',
      '从文件名提取标签字段，或按标签重命名文件'
    ],
    screenshot: {
      file: 'metadata-editor.webp',
      alt: '元数据编辑页展示内嵌封面、Vorbis 标签和可编辑字段'
    }
  },
  {
    id: 'format-conversion',
    heading: '格式转换',
    description: '批量转换为 MP3、FLAC、WAV、M4A 等 14 种格式，也可从视频提取音轨。',
    details: [
      '调整采样率、码率和声道，保存为自定义预设',
      '可在转换时裁剪、变速和降噪',
      '转换队列可在后台同时处理最多 4 个任务'
    ],
    screenshot: {
      file: 'format-conversion.webp',
      alt: '格式转换页展开目标格式菜单，显示 MP3、M4A、FLAC 和 WAV 等选项'
    }
  },
  {
    id: 'library-check',
    heading: '曲库体检',
    description: '扫描整个曲库或指定目录，完成的结果会保留，方便稍后继续检查。',
    details: [
      '筛查可能削波、长时间静音，以及标签或封面缺失',
      '检查 FLAC 完整性，标记音频截断或解码未完成的文件',
      '筛选和排序体检结果，导出为 CSV'
    ],
    screenshot: {
      file: 'library-check.webp',
      alt: '曲库体检页显示待检查数量、范围选择、结果筛选与 CSV 导出入口'
    }
  },
  {
    id: 'recorder',
    heading: '录音机',
    description: '用麦克风录音，同时查看实时波形和频谱。',
    details: [
      '可暂停和继续录制，支持后台与锁屏录音',
      '录音保存为 32 位浮点 WAV，完成后可回听、分析或分享'
    ]
  },
  {
    id: 'audio-comparison',
    heading: '音频对比',
    description: '比较两个文件的电平、响度与平均功率谱，查看不同版本之间的差异。',
    details: [
      '对齐片段并匹配响度，切换试听原音或差异信号',
      '通过 ABX 盲测检验自己能否区分两个版本'
    ]
  }
]
</script>

<template>
  <div class="analyzer">
    <a class="skip-link" href="#overview">跳转到主要内容</a>
    <header class="site-header">
      <div class="shell header-inner">
        <a class="product" href="#overview">
          <img :src="mark" alt="" width="34" height="34">
          <span>Salt Audio Analyzer</span>
        </a>
        <nav class="site-nav" aria-label="产品导航">
          <a href="#features">功能</a>
          <a href="#technology">技术</a>
          <a class="nav-download" href="#download">下载</a>
        </nav>
      </div>
    </header>

    <main id="overview" tabindex="-1">
      <section class="hero" aria-labelledby="hero-title">
        <div class="shell hero-copy">
          <h1 id="hero-title">椒盐音频分析</h1>
          <p class="hero-description">免费的 Android 音频工作台，支持分析、编辑、转换、录制和对比音频。</p>
          <div class="actions">
            <a class="button button-primary" :href="googlePlay">
              从 Google Play 下载 <span class="arrow" aria-hidden="true"></span>
            </a>
            <a class="text-link" :href="release">从 GitHub 下载 APK <span class="arrow" aria-hidden="true"></span></a>
            <a class="text-link" href="#features">探索功能 <span class="arrow arrow-down" aria-hidden="true"></span></a>
          </div>
          <p class="platform">Android 7.0 及以上，64 位 ARM 设备</p>
        </div>
      </section>

      <div id="features">
        <section
          v-for="feature in features"
          :id="feature.id"
          :key="feature.id"
          class="feature-section"
          :aria-labelledby="feature.id + '-title'"
        >
          <div class="shell feature-inner" :class="{ 'feature-inner--illustrated': feature.screenshot }">
            <div class="feature-intro">
              <h2 :id="feature.id + '-title'">{{ feature.heading }}</h2>
              <p>{{ feature.description }}</p>
            </div>
            <ul class="feature-details">
              <li v-for="detail in feature.details" :key="detail">{{ detail }}</li>
            </ul>
            <img
              v-if="feature.screenshot"
              class="feature-screenshot"
              :src="withBase('/saltaudioanalyzer/screenshots/' + feature.screenshot.file)"
              :alt="feature.screenshot.alt"
              width="1288"
              height="2688"
              loading="lazy"
              decoding="async"
            >
          </div>
        </section>
      </div>

      <section id="technology" class="technology" aria-labelledby="technology-title">
        <div class="shell technology-inner">
          <div class="technology-intro">
            <h2 id="technology-title">从音频底层做起</h2>
            <p>我们自 2020 年起持续开发椒盐音乐，已服务超过百万用户。椒盐音频分析延续了我们在本地音频上的积累，把解码、测量和报告接成一条可追溯的处理链。</p>
            <a class="text-link" :href="withBase('/saltplayer/')">了解椒盐音乐 <span class="arrow" aria-hidden="true"></span></a>
          </div>
          <div class="engineering">
            <article>
              <h3>统一的测量基准</h3>
              <p>完整分析使用同一条解码流生成全曲频谱、波形与报告。放大局部时，按所选的时间范围重新计算频谱。</p>
            </article>
            <article>
              <h3>高精度音频转换</h3>
              <p>无需音效、重采样或声道适配时，转换使用双精度中间数据，保留 32 位整数和 64 位浮点 WAV 的样本精度。</p>
            </article>
            <article>
              <h3>可复核的分析报告</h3>
              <p>报告记录应用版本、分析参数和实际解码范围。遇到截断的 FLAC，保留已完成的测量结果，并标明覆盖范围。</p>
            </article>
          </div>
        </div>
      </section>

      <section id="download" class="download" aria-labelledby="download-title">
        <div class="shell download-inner">
          <div class="download-copy">
            <h2 id="download-title">下载椒盐音频分析</h2>
            <p>适用于 Android 7.0 及以上版本的 64 位 ARM 设备。也可在 GitHub 发布页的下载资源（Assets）中选择 APK。</p>
            <div class="actions">
              <a class="button button-primary" :href="googlePlay">
                从 Google Play 下载 <span class="arrow" aria-hidden="true"></span>
              </a>
              <a class="text-link" :href="release">从 GitHub 下载 APK <span class="arrow" aria-hidden="true"></span></a>
              <a class="text-link" :href="project + '/releases'">查看更新日志 <span class="arrow" aria-hidden="true"></span></a>
            </div>
          </div>

          <div class="questions">
            <h3>常见问题</h3>
            <details>
              <summary>需要联网才能分析吗？</summary>
              <p>本地音频分析、格式转换和报告导出在设备上完成。在线查找歌曲信息与封面时需要联网。</p>
            </details>
            <details>
              <summary>可以从视频导出音频吗？</summary>
              <p>可以。在格式转换中导入视频，选择 MP3、FLAC、WAV、M4A 等输出格式后开始处理。</p>
            </details>
            <details>
              <summary>怎样提交问题或建议？</summary>
              <p>请到 <a :href="project + '/issues'">GitHub Issues</a> 提交，并附上应用版本、设备型号和复现步骤。</p>
            </details>
          </div>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="shell footer-inner">
        <span>Salt Audio Analyzer by Moriafly</span>
        <nav aria-label="相关链接">
          <a :href="withBase('/')">Moriafly 官网</a>
          <a :href="project">开发者文档</a>
          <a :href="project + '/issues'">反馈</a>
          <a :href="withBase('/saltaudioanalyzer/privacy/')">隐私政策</a>
        </nav>
      </div>
    </footer>
  </div>
</template>

<style scoped src="./salt-audio-analyzer.css"></style>
