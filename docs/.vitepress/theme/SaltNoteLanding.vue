<script setup>
import { ref } from 'vue'
import { withBase } from 'vitepress'

const project = 'https://github.com/Moriafly/SaltNoteSource'
const channel = 'https://qun.qq.com/qqweb/qunpro/share?_wv=3&_wwv=128&appChannel=share&inviteCode=F6XVB&businessType=9&from=246610&biz=ka'
const preview = ref(false)
</script>

<template>
  <div class="note">
    <header>
      <a class="brand" href="#overview">
        <img :src="withBase('/salt-note.png?v=g2')" width="36" height="36" alt="">
        Salt Note
      </a>
      <nav aria-label="椒盐笔记">
        <a href="#features">功能</a>
        <a :href="withBase('/program/salt-note.html')">更新记录</a>
        <a href="#download">下载</a>
      </nav>
    </header>

    <main>
      <section id="overview" class="cover" aria-labelledby="title">
        <div class="intro">
          <h1 id="title">椒盐笔记</h1>
          <p>随手记一条便签，或慢慢写完一本旅行日记。支持纯文本和 Markdown，离线也能写。</p>
          <a class="button" href="#download">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24">
              <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />
            </svg>
            下载 Android 版
          </a>
          <small>适用于 Android 7.0 及以上版本</small>
        </div>
        <div class="drawing" aria-hidden="true">
          <img :src="withBase('/saltnote/lake.svg')" width="600" height="410" alt="">
          <img class="pen" :src="withBase('/saltnote/pen.png')" width="1536" height="1536" alt="">
        </div>
      </section>

      <section id="features" class="writing" aria-labelledby="writing-title">
        <div>
          <h2 id="writing-title">用 Markdown 写作</h2>
          <p>用工具栏添加标题、加粗文字或插入引用。编辑时，语法高亮帮你看清文章结构，字数也会随输入更新。</p>
          <p>0.52.0 测试版支持一次插入多张照片，也可以从其他应用把文字、链接、图片或文本文件分享到新笔记，或追加到正在写的笔记末尾。</p>
          <p>切换到预览，查看图片、表格和代码块的排版。椒盐笔记 Pro 还支持 MathJax 数学公式和 Mermaid 图表。</p>
        </div>
        <figure>
          <figcaption>
            写作示例
            <div role="group" aria-label="示例显示方式">
              <button :aria-pressed="!preview" @click="preview = false">原文</button>
              <button :aria-pressed="preview" @click="preview = true">预览</button>
            </div>
          </figcaption>
          <div class="example" :class="{ source: !preview }">
            <h3><span v-show="!preview"># </span>湖边的清晨</h3>
            <p>六点，<span v-show="!preview">**</span><strong>第一班船</strong><span v-show="!preview">**</span>划开了薄雾。</p>
            <blockquote><span v-show="!preview">&gt; </span>明天再早一点，去看日出。</blockquote>
          </div>
        </figure>
      </section>

      <section class="tools" aria-label="文章管理与备份">
        <div>
          <svg aria-hidden="true" viewBox="0 0 32 32">
            <path class="accent" d="M3 13h26l-3 13H5z"/>
            <path d="M3 13V7q0-2 2-2h8l3 4h10v4M3 13h26l-3 13H5z"/>
          </svg>
          <h3>分文件夹整理</h3>
          <p>按年份和旅程建立多层文件夹。拖动文章调整顺序，也可以多选文章和文件夹，一次移到新位置。0.50.0 测试版还支持在宽屏上并排查看文档栏和正文。</p>
        </div>
        <div>
          <svg aria-hidden="true" viewBox="0 0 32 32">
            <path class="accent" d="M4 21a7 7 0 0 1 4-11 9 9 0 0 1 17 2 6 6 0 0 1-1 12H9z"/>
            <path d="M10 24H9a7 7 0 0 1-1-14 9 9 0 0 1 17 2 6 6 0 0 1-1 12h-2m-6 4V14m-5 5 5-5 5 5"/>
          </svg>
          <h3>自动保存与备份</h3>
          <p>编辑时自动保存到本机。0.52.0 测试版可分别开启本地和 WebDAV 自动备份，还能从备份中找回单篇笔记，另存为新笔记。</p>
        </div>
        <div>
          <svg aria-hidden="true" viewBox="0 0 32 32">
            <path class="accent" d="M4 12h16v16H4z"/>
            <path d="M21 19v9H4V11h8m10-7h6v6m0-6L14 18"/>
          </svg>
          <h3>导入和导出</h3>
          <p>可从小米笔记导入笔记和文件夹。除了导出 .txt 或 .md 文件，0.52.0 测试版还能把正文和已收存的图片打包成 ZIP 文件。Pro 支持导出长图、PDF 和打印。</p>
        </div>
      </section>

      <section id="download" class="download" aria-labelledby="download-title">
        <div>
          <h2 id="download-title">下载椒盐笔记</h2>
          <p>在 GitHub 发布页的 Assets 中下载 APK。各渠道的版本可能不同，请以安装包文件名中的版本号为准。</p>
          <div class="links">
            <a class="button" :href="project + '/releases/latest'">从 GitHub 下载 APK</a>
            <a href="https://foyou.lanzouq.com/ibVgt4dw96kf">蓝奏云下载 0.32.0</a>
          </div>
          <p class="notice">我们已不再管理旧版应用使用的域名。请直接在本站查看<a :href="withBase('/saltnote/terms/')">用户协议</a>和<a :href="withBase('/saltnote/privacy/')">隐私政策</a>。</p>
        </div>
        <div class="help">
          <h3>常见问题</h3>
          <details>
            <summary>怎样从小米笔记导入？</summary>
            <p>从 0.51.0 测试版起，打开「设置 → 导入 → 小米笔记」。如果还没有备份，按提示打开小米手机的本地备份，只勾选「笔记」。</p>
            <p>选择未加密的 ZIP 备份，无需解压。如果看到的是日期文件夹，打开后选择文件名中带有 com.miui.notes 的 BAK 文件。核对数量后确认导入，笔记会复制到新文件夹，不会覆盖已有内容。</p>
            <p>部分手写内容或附件可能无法还原，请保留小米原始备份。导入的附件默认只保存在本机。在 0.52.0 测试版中，打开导入的笔记，选择「Markdown 快捷 → 图片 → 收存本篇旧图片」，可以把仍能读取的本地图片保存到应用内，随笔记一起备份。</p>
          </details>
          <details>
            <summary>换手机时怎样迁移笔记和图片？</summary>
            <p>在 0.52.0 测试版中，打开「设置 → 备份和恢复」。换机前先做好完整备份。Android 10 及以上可选择「保存完整备份到下载目录」，还可选择「使用密码加密」。请单独保管密码，忘记后无法找回。</p>
            <p>将下载目录里的完整备份复制到新手机，在「恢复备份」右上角的菜单中点「选择备份文件」。使用本地自动备份时，请复制整个 SaltNote 文件夹，再点「打开备份文件夹」。使用网盘备份时，请登录原来的 WebDAV 账号。</p>
            <p>选中备份后可先点「检查备份」。只想找回一篇时，点「找回单篇笔记」，搜索后另存为新笔记。「替换全部笔记」会替换新手机上的现有内容，请先备份。</p>
          </details>
          <details>
            <summary>文字已备份，为什么图片还没上传？</summary>
            <p>在 0.52.0 测试版的「设置 → 备份和恢复」中，点「WebDAV 网盘」查看备份范围。「仅文字」不会上传图片。要备份图片，请使用 HTTPS 地址，并选择「文字和图片」。</p>
            <p>文字联网就会备份，图片默认等待 Wi-Fi 等不限流量的网络。也可开启「允许用移动数据备份图片」。如果提示失败，请按页面上的说明处理，或在「设置 → WebDAV 账号」中测试连接。</p>
          </details>
          <details>
            <summary>清理笔记图片会删除相册原图吗？</summary>
            <p>不会。在 0.52.0 测试版中，打开「设置 → 备份和恢复 → 图片空间」，可将未使用的图片副本移入待清理。彻底删除前可以撤销，清理不会影响相册原图和已有备份。</p>
          </details>
          <details>
            <summary>哪些功能需要椒盐笔记 Pro？</summary>
            <p>Pro 包含自定义壁纸与编辑器字体、MathJax 公式和 Mermaid 图表预览，以及图片导出、PDF 导出和打印。</p>
          </details>
          <details>
            <summary>在哪里获取更新或反馈问题？</summary>
            <p>关注 <a :href="channel">QQ 频道「不要糖醋放椒盐」</a>，或在 QQ 搜索群号 1138953305。也可以在 <a :href="project + '/issues'">GitHub Issues</a> 提交反馈，请附上版本号和复现步骤。</p>
          </details>
        </div>
      </section>
    </main>

    <footer>
      <a :href="withBase('/')">Moriafly 官网</a>
      <nav aria-label="相关链接">
        <a :href="project">SaltNoteSource</a>
        <a :href="withBase('/saltnote/terms/')">用户协议</a>
        <a :href="withBase('/saltnote/privacy/')">隐私政策</a>
      </nav>
    </footer>
  </div>
</template>

<style scoped src="./salt-note.css"></style>
