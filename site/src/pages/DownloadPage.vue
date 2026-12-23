<script setup lang="ts">
import { download, guide, repo, version } from '../content'

const files = [
  { file: 'bmeditor-windows-amd64-installer.exe', title: 'Windows installer', text: 'Installs for you, with no administrator rights, adds a Start menu entry and a bmeditor command, and sets up WebView2 if it is missing.', primary: true },
  { file: 'bmeditor-windows-amd64.exe', title: 'Windows, no install', text: 'The whole program on its own. Keep it wherever you like.' },
  { file: 'bmeditor-linux-amd64.tar.gz', title: 'Linux', text: 'The editor for 64 bit Linux, packed as an archive.' },
]
</script>

<template>
  <section class="page">
    <div class="wrap">
      <div class="page-head">
        <h1>Download</h1>
        <p>BMEditor {{ version }}. After you install it, it updates itself.</p>
      </div>
      <div class="split">
          <ul class="plain files">
            <li v-for="f in files" :key="f.file" class="file">
              <div>
                <h2>{{ f.title }}</h2>
                <p>{{ f.text }}</p>
                <code>{{ f.file }}</code>
              </div>
              <a class="btn" :class="{ 'btn-primary': f.primary }" :href="download(f.file)">Download</a>
            </li>
          </ul>
          <div class="side">
            <h2>Before you start</h2>
            <ul>
              <li>For Go work, have Go on your PATH, and git if you want to see changes. BMEditor offers to install the debugger the first time you debug.</li>
              <li>For a coding agent, have <code>claude</code>, <code>copilot</code> or <code>opencode</code> installed. On Windows it runs natively, or in WSL if that is where you have it.</li>
              <li>To check a download, compare it with <a :href="download('SHA256SUMS')">SHA256SUMS</a> from the same release.</li>
            </ul>
            <p><a :href="guide('getting-it-running')">Getting it running</a> in the guide, or <a :href="`${repo}/releases`">every release</a> with its notes.</p>
          </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.split { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr); gap: 40px; align-items: start; }
@media (max-width: 920px) { .split { grid-template-columns: minmax(0, 1fr); } }
.files { display: grid; gap: 12px; }
.file { display: flex; gap: 20px; align-items: center; justify-content: space-between; background: var(--panel); border: 1px solid var(--line); border-radius: 12px; padding: 18px 20px; }
.file > div { display: grid; gap: 6px; min-width: 0; }
.file h2 { font-size: 20px; letter-spacing: -0.01em; }
.file p { color: var(--muted); font-size: 15px; }
.file code { color: var(--blue); font-size: 12px; overflow-wrap: anywhere; }
@media (max-width: 560px) { .file { flex-direction: column; align-items: stretch; } }
.side { display: grid; gap: 12px; }
.side h2 { font-size: 22px; color: var(--gold); }
.side ul { margin: 0; padding-left: 20px; display: grid; gap: 8px; color: var(--muted); font-size: 15px; }
.side p { color: var(--muted); font-size: 15px; }
.side a { color: var(--cream); }
</style>
