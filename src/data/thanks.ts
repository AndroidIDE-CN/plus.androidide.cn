/** 致谢的开源项目，与公开仓库 README 的“开源项目”保持一致；分组标题在 i18n 的 about.thanks.<id> */
export interface ThanksGroup {
    id: 'integrated' | 'plugins' | 'referenced'
    icon: string
    /** [名称, GitHub 仓库]，没有公开仓库的只写名称 */
    projects: [string, string?][]
}

export const THANKS: ThanksGroup[] = [
    {
        id: 'integrated', icon: 'layers', projects: [
            ['Termux', 'termux/termux-app'],
            ['uProot', 'wahyuzero/uproot'],
            ['PRoot', 'termux/proot'],
            ['Cortex', 'ssfuisu/cortex'],
            ['LayoutDesigner', 'kkaHeng/LayoutDesigner'],
            ['ARSCLib', 'REAndroid/ARSCLib'],
            ['dex2jar', 'pxb1988/dex2jar'],
            ['tree-sitter', 'tree-sitter/tree-sitter'],
            ['AboutLibraries', 'mikepenz/AboutLibraries']
        ]
    },
    {
        id: 'plugins', icon: 'extension', projects: [
            ['StringFog', 'MegatronKing/StringFog'],
            ['BlackObfuscator', 'CodingGay/BlackObfuscator'],
            ['nmmp', 'maoabc/nmmp'],
            ['dpt-shell', 'luoyesiqiu/dpt-shell'],
            ['Vineflower', 'Vineflower/vineflower'],
            ['radare2', 'radareorg/radare2']
        ]
    },
    {
        id: 'referenced', icon: 'lightbulb', projects: [
            ['AndroidIDE', 'AndroidIDEOfficial/AndroidIDE'],
            ['CodeAssist', 'tyron12233/CodeAssist'],
            ['AIDE Pro'],
            ['MaterialKolor', 'jordond/MaterialKolor'],
            ['multi-file-kotlin-converter-plugin', 'PandoraMedia/multi-file-kotlin-converter-plugin'],
            ['j2k-vscode', 'Kotlin/j2k-vscode'],
            ['r2droid', 'wsdx233/r2droid'],
            ['linuxdeploy', 'meefik/linuxdeploy'],
            ['Xed-Editor', 'Xed-Editor/Xed-Editor'],
            ['Android Code Studio', 'AndroidCSOfficial/android-code-studio']
        ]
    }
]
