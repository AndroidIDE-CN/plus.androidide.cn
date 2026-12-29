/** 官网地址，本站部署在这里 */
export const SITE_URL = 'https://aide.eu.org/'

/** 应用使用统计的公开页面，由官网服务器上的 /totals 提供，不在本仓库 */
export const TOTALS_URL = `${SITE_URL}totals/`

/** GitHub Pages 上每 6 小时更新一次的数据快照目录，官网服务器上的快照过旧时用它补充 */
export const REMOTE_DATA_URL = 'https://androidide-cn.github.io/plus.androidide.cn/'

/** 社区入口 */
export interface CommunityLink {
    /** Material 图标名 */
    icon: string
    /** i18n 键，对应 about.community.* */
    nameKey: string
    /** 没有链接时只展示文字 */
    url?: string
    /** 补充展示的文本（例如群号），不需要翻译 */
    extra?: string
}

/** 相关仓库 */
export interface RepoLink {
    icon: string
    name: string
    /** 仓库名，位于 REPO_OWNER 下 */
    repo: string
    /** i18n 键，对应 about.repos.* */
    descKey: string
}

/** 成员分类，对应 about.roles.*，按此顺序展示 */
export type MemberRole = 'founder' | 'collaborator' | 'helper'

/** 项目成员 */
export interface Member {
    name: string
    url: string
    /** GitHub 用户名，用于头像；没有则显示首字 */
    github?: string
    roleKey: MemberRole
}

/** GitHub 下载线路 */
export interface DownloadMirror {
    /** 加在 GitHub 地址前面的前缀，以 / 结尾；空表示直连 */
    prefix: string
    /** 网页能否跨域读取，能读取的才可以测速 */
    testable: boolean
}

interface Config {
    /** 发布 APK 的仓库 */
    REPO_OWNER: string
    REPO_NAME: string
    /** 主题色：HEX 颜色，或 'mono' 表示默认的黑白配色 */
    CUSTOM_THEME_COLOR: string
    COMMUNITY: CommunityLink[]
    REPOS: RepoLink[]
    MEMBERS: Member[]
    DOWNLOAD_MIRRORS: DownloadMirror[]
    /** 运行时请求 GitHub API 的缓存时长（毫秒） */
    RELEASE_CACHE_TTL: number
}

// 第三方加速站，时常变动。2026-12-29 逐个下载过安装包：大小、开头和结尾与 GitHub 直连一致，并支持断点续传。
// 只收使用自有域名的站，不收免费二级域名上的临时站
/** 允许网页跨域读取的加速站 */
const TESTABLE_PROXIES = [
    'gh-proxy.com', 'cdn.gh-proxy.com', 'gh-proxy.org', 'hk.gh-proxy.org', 'cdn.gh-proxy.org',
    'edgeone.gh-proxy.org', 'v6.gh-proxy.org', 'ghproxy.imciel.com', 'ghm.078465.xyz', 'ghproxy.felicity.land',
    'git.yylx.win', 'gh.monlor.com', 'gh.acmsz.top', 'cdn.akaere.online', 'fastgit.cc',
    'ghproxy.monkeyray.net', 'proxy.gitwarp.com', 'cdn.crashmc.com'
]
/** 不允许跨域读取的加速站，只能手动选择 */
const OTHER_PROXIES = [
    'ghproxy.net', 'gh.noki.icu', 'gh.sixyin.com', 'ghproxy.053000.xyz', 'github.tbap.top',
    'ghproxy.vip', 'gh.nxnow.top', 'github.xxlab.tech', 'tvv.tw', 'github.chenc.dev',
    'g.blfrp.cn', 'wget.la', 'gh.dpik.top', 'git.669966.xyz'
]

const config: Config = {
    REPO_OWNER: 'AndroidIDE-CN',
    REPO_NAME: 'AIDE-Plus',
    CUSTOM_THEME_COLOR: localStorage.getItem('themeColor') || 'mono',
    COMMUNITY: [
        {icon: 'bug_report', nameKey: 'issues', url: 'https://github.com/AndroidIDE-CN/AIDE-Plus/issues'},
        {icon: 'forum', nameKey: 'discussions', url: 'https://github.com/AndroidIDE-CN/AIDE-Plus/discussions'},
        {icon: 'group', nameKey: 'qqGroup', url: 'https://qm.qq.com/q/W0WJq5qne2', extra: '487145957'},
        {icon: 'chat', nameKey: 'qqChannel', url: 'https://pd.qq.com/s/auq589py2'}
    ],
    REPOS: [
        {icon: 'android', name: 'AIDE-Plus', repo: 'AIDE-Plus', descKey: 'main'},
        {icon: 'extension', name: 'AIDE-Plus-Plugins', repo: 'AIDE-Plus-Plugins', descKey: 'plugins'},
        {icon: 'translate', name: 'AIDE-Plus-Translations', repo: 'AIDE-Plus-Translations', descKey: 'translations'},
        {icon: 'memory', name: 'AIDE-Plus-NDK', repo: 'AIDE-Plus-NDK', descKey: 'ndk'},
        {icon: 'build', name: 'AIDE-Plus-CMake', repo: 'AIDE-Plus-CMake', descKey: 'cmake'},
        {icon: 'inventory_2', name: 'AIDE-Plus-SDK', repo: 'AIDE-Plus-SDK', descKey: 'sdk'},
        {icon: 'code', name: 'AIDE-Plus-LLVM', repo: 'AIDE-Plus-LLVM', descKey: 'llvm'},
        {icon: 'handyman', name: 'AIDE-Plus-Tools', repo: 'AIDE-Plus-Tools', descKey: 'tools'},
        {icon: 'menu_book', name: 'plus.androidide.cn', repo: 'plus.androidide.cn', descKey: 'site'}
    ],
    // 与公开仓库 README 的“项目成员”保持一致
    MEMBERS: [
        {name: '墨凡尘轩', url: 'https://github.com/ZeroAicy', github: 'ZeroAicy', roleKey: 'founder'},
        {name: '烂泥扶上墙', url: 'https://github.com/eirv', github: 'eirv', roleKey: 'collaborator'},
        {name: '原罪', url: 'https://github.com/greglee0', github: 'greglee0', roleKey: 'collaborator'},
        {name: '0047ol', url: 'https://github.com/0047ol', github: '0047ol', roleKey: 'collaborator'},
        {name: '梔锿-雨桐', url: 'https://iyutong.cn', github: 'iyutong', roleKey: 'collaborator'},
        {name: 'hujiayucc', url: 'https://github.com/hujiayucc', github: 'hujiayucc', roleKey: 'collaborator'},
        {name: 'yzjdev', url: 'https://github.com/yzjdev', github: 'yzjdev', roleKey: 'collaborator'},
        {name: 'myfz-2002', url: 'https://github.com/myfz-2002', github: 'myfz-2002', roleKey: 'collaborator'},
        {name: '不知者来此', url: 'https://github.com/dev-bz', github: 'dev-bz', roleKey: 'helper'}
    ],
    DOWNLOAD_MIRRORS: [
        {prefix: '', testable: false},
        ...TESTABLE_PROXIES.map(host => ({prefix: `https://${host}/`, testable: true})),
        ...OTHER_PROXIES.map(host => ({prefix: `https://${host}/`, testable: false}))
    ],
    RELEASE_CACHE_TTL: 10 * 60 * 1000
}

export const {
    REPO_OWNER,
    REPO_NAME,
    CUSTOM_THEME_COLOR,
    COMMUNITY,
    REPOS,
    MEMBERS,
    DOWNLOAD_MIRRORS,
    RELEASE_CACHE_TTL
} = config

/** 仓库主页地址 */
export const REPO_URL = `https://github.com/${REPO_OWNER}/${REPO_NAME}`

/** 插件仓库地址 */
export const PLUGINS_REPO_URL = `https://github.com/${REPO_OWNER}/AIDE-Plus-Plugins`

/** 存放安装包的蓝奏云文件夹；换地址时 scripts/fetch-lanzou.mjs 与 deploy/lanzou.php 也要改 */
export const LANZOU_URL = 'https://greglee.lanzouu.com/b0dpj2ceb'

/** 站点 Logo 地址，带上部署子路径 */
export const LOGO_URL = `${import.meta.env.BASE_URL}favicon.svg`
