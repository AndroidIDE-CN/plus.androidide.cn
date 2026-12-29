// 生成部署到官网 aide.eu.org 根目录的 dist：以 / 为根路径构建，并附上旧链接跳转用的 index.php 与解析蓝奏云的 lanzou.php。
import {execSync} from 'node:child_process'
import {copyFileSync} from 'node:fs'
import {dirname, resolve} from 'node:path'
import {fileURLToPath} from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
execSync('npm run build', {cwd: root, stdio: 'inherit', env: {...process.env, BASE_PATH: '', VITE_LANZOU_RESOLVER: '/lanzou.php'}})
for (const file of ['index.php', 'lanzou.php']) copyFileSync(resolve(root, 'deploy', file), resolve(root, 'dist', file))
console.log('[package-site] dist/ -> https://aide.eu.org/ (保留服务器上的 totals 目录)')
