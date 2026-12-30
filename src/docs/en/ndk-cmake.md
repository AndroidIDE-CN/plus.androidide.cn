# NDK and CMake

AIDE+ builds native code with CMake and ships an NDK / CMake toolchain manager.

## Installing toolchains

![Toolchain manager](/shots/toolchain.webp)

Open **Settings → Terminal and native code → Native code support → Toolchains** (also reachable from **Settings → About → Native and Kotlin toolchains**), pick a version and tap **Download and install**:

| Tool | Versions |
| --- | --- |
| NDK | r17 to r31, including OLLVM and versions marked Beta; available entries update from the online index |
| CMake | Available 3.x and 4.x versions, grouped by major version with their compatible NDK range |

- Downloads are verified with SHA-256 and can resume.
- Each version has its own directory, so several can be installed at once.
- After extraction, execution permissions for `cmake` and related tools are repaired. When app storage doesn’t allow execution, tools run through the Android linker. Refresh the online toolchain index without waiting for an app release; repositories that fail to load are listed separately.
- For classic ndk-build projects, also tap **Use for ndk-build** after installing. CMake projects use the version in the project config.
- Test builds such as NDK r31 Beta are marked in the version name. CMake 3.31 needs NDK r25 or later.
- Beta and side-by-side builds can turn on **Use the main app’s NDK / CMake** to share one install (same signature required).
- Installed versions can be uninstalled and the download cache cleared at the bottom of the page.

## Using it in a project

Declare the CMake script and NDK version in the module `build.gradle`:

```groovy
android {
    ndkVersion "27.1.12297006"
    externalNativeBuild {
        cmake {
            path "src/main/cpp/CMakeLists.txt"
            version "3.22.1"
        }
    }
}
```

`ndkVersion` can also be picked on the project properties page, which keeps the rest of your Gradle text untouched.

## Troubleshooting

- **NDK not found**: make sure the version matching `ndkVersion` is installed in the toolchain manager.
- **cmake can’t run**: reinstall that version in the toolchain manager; installation repairs the permissions again.
- See also [AIDE-Ndk-Install](https://github.com/ZeroAicy/AIDE-Ndk-Install).
