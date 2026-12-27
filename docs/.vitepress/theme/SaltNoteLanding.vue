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
          <p>切换到预览，看看图片、表格和代码块排版后的样子。椒盐笔记 Pro 还支持 MathJax 数学公式和 Mermaid 图表。</p>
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
          <p>编辑时自动保存到本机。误删的文章可以从回收站找回，还能设置自动备份到本地文件夹或 WebDAV。</p>
        </div>
        <div>
          <svg aria-hidden="true" viewBox="0 0 32 32">
            <path class="accent" d="M4 12h16v16H4z"/>
            <path d="M21 19v9H4V11h8m10-7h6v6m0-6L14 18"/>
          </svg>
          <h3>导入和导出</h3>
          <p>0.51.0 测试版支持从小米笔记导入笔记和文件夹。文章可导出为 .txt 或 .md 文件。使用 Pro 还可以将文章存为图片、导出 PDF 或直接打印。</p>
        </div>
      </section>

      <section id="download" class="download" aria-labelledby="download-title">
        <div>
          <h2 id="download-title">下载椒盐笔记</h2>
          <p>前往 GitHub 发布页，在 Assets 中选择 APK 安装包。</p>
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
            <p>在椒盐笔记 0.51.0 测试版中，打开「设置 → 导入 → 小米笔记」。如果还没有备份，按提示打开小米手机的本地备份，只勾选「笔记」。</p>
            <p>选择未加密的 ZIP 备份，无需解压。如果看到的是日期文件夹，打开后选择文件名中带有 com.miui.notes 的 BAK 文件。核对数量后确认导入，笔记会复制到新文件夹，不会覆盖已有内容。</p>
            <p>部分手写内容或附件可能无法还原。导入的附件只保存在本机，不随椒盐笔记一起备份，请保留小米原始备份。</p>
          </details>
          <details>
            <summary>换手机时怎样迁移笔记？</summary>
            <p>在原设备的「备份和恢复」中备份到本地或 WebDAV。恢复会替换新设备上的全部笔记，请先备份新设备上已有的内容。</p>
            <p>使用本地备份时，把整个备份目录复制到新设备，将包含 Backups 的目录设为「椒盐笔记文件夹」。使用云备份时，登录原来的 WebDAV 账户。然后打开「恢复备份」，选择要恢复的文件。</p>
          </details>
          <details>
            <summary>WebDAV 备份没上传怎么办？</summary>
            <p>在 0.50.0 测试版中，开启「自动备份到 WebDAV」后，离线时生成的备份会在联网后自动上传。打开「备份和恢复」可查看待上传的数量。</p>
            <p>如果提示上传已暂停，请检查 WebDAV 登录状态、写入权限和剩余空间，再点按「待上传的 WebDAV 备份」重试。</p>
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
