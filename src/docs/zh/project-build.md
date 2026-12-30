# 项目与构建

AIDE+ 重写了 AIDE 的构建服务，参考 Android Gradle Plugin（AGP）的行为处理资源、R 类和 DEX。

## 构建工具链

- **aapt2** 替代 aapt，处理资源编译与链接。
- **D8** 替代 dx，负责 DEX 转换，并可用于代码混淆。
- 参照 AGP 重写了 R 类生成与 DEX 分组合并，大项目不再内存不足。
- 支持 ViewBinding、DataBinding、注解处理器、核心库脱糖、`androidResources` 与完整的 `BuildConfig`。
- APK 资源对齐，签名支持 v1、v2、v3，v4 需在签名配置中开启。
- 可以生成 APK、AAR 和 JAR；安装 App Bundle 插件后可以生成 AAB。构建切到后台会继续，通知栏显示进度，下载管理可以暂停、继续和重试。

> AIDE+ 使用自己的构建流程，不执行 Gradle 插件；遇到跳过的插件会给出提示。需要完整的 Gradle 时，请使用下文的 Gradle 命令构建。

## Gradle 文件支持

AIDE+ 自带 Gradle 解析器，直接读取项目中的 `build.gradle`，不需要在设备上运行 Gradle：

```groovy
dependencies {
    implementation 'androidx.appcompat:appcompat:1.7.0'
    implementation platform('com.squareup.okhttp3:okhttp-bom:4.12.0')
    compileOnly 'org.projectlombok:lombok:1.18.34'
    runtimeOnly 'org.slf4j:slf4j-simple:2.0.13'
    implementation('com.example:library:1.0') {
        exclude group: 'com.example', module: 'unused'
    }
}
```

- 支持 `implementation`、`api`、`compileOnly`、`runtimeOnly`、`libgdxNatives` 以及 `exclude`。
- Maven 下载器支持 BOM，按 Maven 规则继承父 POM 的版本，不再拉取 optional / provided 依赖。
- 版本范围取满足条件的最高版本，支持带时间戳的 SNAPSHOT，下载后校验 sha1。
- 支持版本目录 `gradle/libs.versions.toml`，可以在应用内可视化编辑并检查更新。
- 多平台库会自动选择 Android 变体。
- 编辑 Gradle 脚本时会检查写错的属性、模块、插件和版本引用，补全依据项目实际使用的 Gradle 与插件；提供依赖树、依赖搜索和版本目录更新检查。

## 项目属性

在文件浏览器中打开项目属性对话框，点 **可视化编辑** 进入全屏的项目属性页。工程设置与各模块分开显示，模块内按分类逐层进入：

- Android 基础配置：`compileSdk`、`minSdk`、`ndkVersion`、`buildToolsVersion`、`testInstrumentationRunner`、`multiDexEnabled` 等。
- 构建类型、签名配置、依赖和保护插件。
- 保存时会保留脚本中未修改的原文，不会重写整个 Gradle 文件。

## 构建流程页

点运行后会显示独立的“构建”页，列出各模块的构建步骤、进度和输出，可以停止或复制。构建失败时也可以从错误列表打开它。

长按运行按钮可以看到本工程的默认构建配置。进入“构建配置”可以复制插件预设，或把代码生成、自定义命令、Gradle 任务和原生构建排成步骤，单次执行或设为默认。构建前任务每次运行都会执行；APK 打包后会做产物校验。

## 其它构建选项

下面的选项在 **设置** 里：

| 分组 | 选项 |
| --- | --- |
| 构建 → SDK 与依赖 | android.jar 文件、刷新 Maven 仓库、Maven 仓库目录 |
| 构建 → 编译与打包 | 启用 aapt2、官方清单合并器、Dex 优化、合并 DEX、在单独的进程中编译 |
| 构建 → 构建输出 | 重定义 APK 构建路径（工程/build/bin/）、构建流程显示详细信息、构建结束时通知 |
| 构建 → Java 工程 | 解除 Java 项目 API 限制、Java 项目 Dex 的 minSdk |
| 签名、安装与运行 → 安装方式 | 使用 Shizuku 安装、自定义安装器 |
| 签名、安装与运行 → 运行 | 静默安装（Root）、启用 adrt 日志注入 |
| 终端与原生代码 → 终端 | 终端环境 |

## Gradle 命令构建

如果需要运行真正的 Gradle（例如使用自定义插件），在 **设置 → 终端与原生代码 → Gradle 命令构建** 中开启。开启后运行按钮可以选择：

- 默认构建（AIDE+ 内置构建）
- 指定的 Gradle 任务
- 自定义 sh 命令

同一分组里还有三项：

- **构建容器**：命令在哪个环境中执行（Termux、Linux 发行版或系统 Shell），默认跟随终端。
- **环境变量**：每行一个 `KEY=VALUE`，例如 `JAVA_HOME=/usr/lib/jvm/java-17`。
- **自定义构建命令**：在运行按钮菜单中列出的 sh 命令，例如 `./gradlew assembleDebug`。

在终端里构建成功后，会弹出本次生成的 APK，可以直接安装，或用项目属性中已保存的签名配置重新签名后安装。终端环境页可以一键配置 JDK 17、Android SDK 与 aapt2，详见 [终端与 AI 助手](/docs/terminal)。
