const toolsDatabase = [
    {
        id: "python", name: "Python", category: "language",
        description: "流行的高级通用编程语言，广泛用于人工智能、数据分析与 Web 开发。",
        archiveUrl: "https://python.org",
        versions: [
            { ver: "3.13.0 (最新)", isLatest: true, links: { windows: "https://python.org", macos: "https://python.org", linux: "https://python.org" } },
            { ver: "3.8.10 (经典)", isLatest: false, links: { windows: "https://python.org", macos: "https://python.org", linux: "https://python.org" } }
        ]
    },
    {
        id: "java", name: "Java (Temurin JDK)", category: "language",
        description: "企业级应用与 Android 开发基石，采用开源免费的 Eclipse Temurin 发行版。",
        archiveUrl: "https://adoptium.net",
        versions: [
            { ver: "JDK 21 (LTS)", isLatest: true, links: { windows: "https://adoptium.net", macos: "https://adoptium.net", linux: "https://adoptium.net" } },
            { ver: "JDK 8 (经典)", isLatest: false, links: { windows: "https://adoptium.net", macos: "https://adoptium.net", linux: "https://adoptium.net" } }
        ]
    },
    {
        id: "nodejs", name: "JavaScript / Node.js", category: "language",
        description: "基于 Chrome V8 引擎的 JS 运行时，全栈前端与现代后端服务必备环境。",
        archiveUrl: "https://nodejs.org",
        versions: [
            { ver: "v22.11.0 (LTS)", isLatest: true, links: { windows: "https://nodejs.orgv22.11.0/node-v22.11.0-x64.msi", macos: "https://nodejs.orgv22.11.0/node-v22.11.0.pkg", linux: "https://nodejs.orgv22.11.0/node-v22.11.0-linux-x64.tar.xz" } },
            { ver: "v16.20.2 (旧版)", isLatest: false, links: { windows: "https://nodejs.orgv16.20.2/node-v16.20.2-x64.msi", macos: "https://nodejs.orgv16.20.2/node-v16.20.2.pkg", linux: "https://nodejs.orgv16.20.2/node-v16.20.2-linux-x64.tar.xz" } }
        ]
    },
    {
        id: "go", name: "Go (Golang)", category: "language",
        description: "Google 开发的静态强类型编译型语言，天生支持高并发，云原生开发首选。",
        archiveUrl: "https://go.dev",
        versions: [
            { ver: "go1.23.3", isLatest: true, links: { windows: "https://go.devgo1.23.3.windows-amd64.msi", macos: "https://go.devgo1.23.3.darwin-arm64.pkg", linux: "https://go.devgo1.23.3.linux-amd64.tar.gz" } }
        ]
    },
    {
        id: "rust", name: "Rust (Rustup)", category: "language",
        description: "兼顾极致性能与内存安全的系统级编程语言，连续多年获评最受喜爱语言。",
        archiveUrl: "https://rust-lang.org",
        versions: [
            { ver: "Rustup 最新版", isLatest: true, links: { windows: "https://rust-lang.org", macos: "https://rust-lang.org", linux: "https://rust-lang.org" } }
        ]
    },
    {
        id: "dotnet", name: "C# / .NET SDK", category: "language",
        description: "微软推出的跨平台开发框架，适用于桌面软件、Web API 与 Unity 游戏开发。",
        archiveUrl: "https://microsoft.com",
        versions: [
            { ver: ".NET 9.0", isLatest: true, links: { windows: "https://microsoft.com/9.0", macos: "https://microsoft.com/9.0", linux: "https://microsoft.com/9.0" } }
        ]
    },
    {
        id: "typescript", name: "TypeScript", category: "language",
        description: "JavaScript 的超集，添加了强大的静态类型系统，大型前端工程标准配置。",
        archiveUrl: "https://github.com",
        versions: [
            { ver: "v5.6.3", isLatest: true, links: { windows: "https://github.com/tag/v5.6.3", macos: "https://github.com/tag/v5.6.3", linux: "https://github.com/tag/v5.6.3" } }
        ]
    },
    {
        id: "php", name: "PHP", category: "language",
        description: "专为 Web 开发设计的服务器端脚本语言，驱动着全球大量网站与内容管理系统。",
        archiveUrl: "https://php.net",
        versions: [
            { ver: "PHP 8.3", isLatest: true, links: { windows: "https://php.net", macos: "https://brew.sh", linux: "https://php.net" } }
        ]
    },
    {
        id: "ruby", name: "Ruby", category: "language",
        description: "注重简洁与开发效率的动态面向对象语言，以 Ruby on Rails 框架闻名。",
        archiveUrl: "https://ruby-lang.org",
        versions: [
            { ver: "Ruby 3.3.6", isLatest: true, links: { windows: "https://rubyinstaller.org", macos: "https://brew.sh", linux: "https://ruby-lang.org" } }
        ]
    }
];
toolsDatabase.push(
    {
        id: "gcc", name: "C / C++ (GCC / MinGW-w64)", category: "compiler",
        description: "GNU 编译器套件，支持 C、C++、Objective-C 的行业标准开源核心编译器。",
        archiveUrl: "https://gnu.org",
        versions: [
            { ver: "GCC 14.2.0 (最新)", isLatest: true, links: { windows: "https://github.com", macos: "https://brew.sh", linux: "https://gnu.orggcc-14.2.0/gcc-14.2.0.tar.xz" } },
            { ver: "GCC 11.4.0 (经典)", isLatest: false, links: { windows: "https://github.com", macos: "https://brew.sh", linux: "https://gnu.orggcc-11.4.0/gcc-11.4.0.tar.xz" } }
        ]
    },
    {
        id: "llvm", name: "C / C++ (LLVM / Clang)", category: "compiler",
        description: "模块化现代编译器基础设施，macOS Xcode 默认底层编译器，编译极快、报错清晰。",
        archiveUrl: "https://github.com",
        versions: [
            { ver: "LLVM 19.1.3", isLatest: true, links: { windows: "https://github.com/tag/llvmorg-19.1.3", macos: "https://github.com/tag/llvmorg-19.1.3", linux: "https://github.com/tag/llvmorg-19.1.3" } }
        ]
    },
    {
        id: "cmake", name: "CMake (C/C++ 构建工具)", category: "compiler",
        description: "开源跨平台自动化构建系统，C/C++ 大型项目生成工程文件的必备工具。",
        archiveUrl: "https://cmake.org",
        versions: [
            { ver: "CMake 3.31.0", isLatest: true, links: { windows: "https://cmake.org", macos: "https://cmake.org", linux: "https://cmake.org" } }
        ]
    },
    {
        id: "zig", name: "Zig (语言与 C/C++ 交叉编译器)", category: "compiler",
        description: "新兴系统级语言，内置零依赖 C/C++ 交叉编译器（可直接替代 GCC/Clang）。",
        archiveUrl: "https://ziglang.org",
        versions: [
            { ver: "Zig 0.13.0", isLatest: true, links: { windows: "https://ziglang.org", macos: "https://ziglang.org", linux: "https://ziglang.org" } }
        ]
    },
    {
        id: "swift", name: "Swift", category: "language",
        description: "Apple 推出的现代编程语言，用于构建 iOS、macOS、watchOS 及服务端应用。",
        archiveUrl: "https://swift.org",
        versions: [
            { ver: "Swift 6.0.2", isLatest: true, links: { windows: "https://swift.org", macos: "https://swift.org", linux: "https://swift.org" } }
        ]
    },
    {
        id: "kotlin", name: "Kotlin 编译器", category: "language",
        description: "JetBrains 开发的现代静态语言，Google 官方指定的 Android 首选开发语言。",
        archiveUrl: "https://github.com",
        versions: [
            { ver: "v2.0.21", isLatest: true, links: { windows: "https://github.com/download/v2.0.21/kotlin-compiler-2.0.21.zip", macos: "https://github.com/download/v2.0.21/kotlin-compiler-2.0.21.zip", linux: "https://github.com/download/v2.0.21/kotlin-compiler-2.0.21.zip" } }
        ]
    },
    {
        id: "dart", name: "Dart SDK", category: "language",
        description: "Google 开发的客户端优化语言，跨平台 UI 框架 Flutter 的核心驱动语言。",
        archiveUrl: "https://dart.dev",
        versions: [
            { ver: "3.5.4", isLatest: true, links: { windows: "https://googleapis.com", macos: "https://googleapis.com", linux: "https://googleapis.com" } }
        ]
    },
    {
        id: "r-lang", name: "R 语言", category: "language",
        description: "专为统计计算、生物信息学与数据可视化打造的开源编程语言与环境。",
        archiveUrl: "https://r-project.org",
        versions: [
            { ver: "R 4.4.2", isLatest: true, links: { windows: "https://r-project.orgbin/windows/base/", macos: "https://r-project.orgbin/macosx/", linux: "https://r-project.orgbin/linux/" } }
        ]
    },
    {
        id: "lua", name: "Lua", category: "language",
        description: "轻量级、可嵌入的脚本语言，广泛用于游戏开发（如魔兽世界、Roblox）与嵌入式。",
        archiveUrl: "https://lua.org",
        versions: [
            { ver: "Lua 5.4.7", isLatest: true, links: { windows: "https://sourceforge.net", macos: "https://lua.orglua-5.4.7.tar.gz", linux: "https://lua.orglua-5.4.7.tar.gz" } }
        ]
    }
);
toolsDatabase.push(
    {
        id: "vscode", name: "Visual Studio Code (VS Code)", category: "ide",
        description: "微软出品的免费开源轻量级代码编辑器，插件生态极强，全语言通用首选。",
        archiveUrl: "https://visualstudio.com",
        versions: [
            { ver: "最新稳定版 (Stable)", isLatest: true, links: { windows: "https://visualstudio.com", macos: "https://visualstudio.com", linux: "https://visualstudio.com" } }
        ]
    },
    {
        id: "cursor", name: "Cursor (AI 代码编辑器)", category: "ide",
        description: "基于 VS Code 深度定制的原生 AI 编程编辑器，支持全自动代码生成与智能重构。",
        archiveUrl: "https://cursor.com",
        versions: [
            { ver: "最新版", isLatest: true, links: { windows: "https://cursor.com", macos: "https://cursor.com", linux: "https://cursor.com" } }
        ]
    },
    {
        id: "idea", name: "IntelliJ IDEA (Java / Kotlin IDE)", category: "ide",
        description: "JetBrains 旗舰级集成开发环境，Java 与后端开发公认的行业最强 IDE。",
        archiveUrl: "https://jetbrains.com",
        versions: [
            { ver: "2024.3 (Community 免费版)", isLatest: true, links: { windows: "https://jetbrains.com", macos: "https://jetbrains.com", linux: "https://jetbrains.com" } }
        ]
    },
    {
        id: "pycharm", name: "PyCharm (Python 专属 IDE)", category: "ide",
        description: "JetBrains 推出的专业 Python 开发环境，内置科学计算、调试与虚拟环境管理。",
        archiveUrl: "https://jetbrains.com",
        versions: [
            { ver: "2024.3 (Community 免费版)", isLatest: true, links: { windows: "https://jetbrains.com", macos: "https://jetbrains.com", linux: "https://jetbrains.com" } }
        ]
    },
    {
        id: "clion", name: "CLion / Dev-C++ (C/C++ IDE)", category: "ide",
        description: "专业 C/C++ 集成开发环境，提供智能代码补全、CMake 集成与可视化内存调试。",
        archiveUrl: "https://jetbrains.com",
        versions: [
            { ver: "CLion 2024.3", isLatest: true, links: { windows: "https://jetbrains.com", macos: "https://jetbrains.com", linux: "https://jetbrains.com" } }
        ]
    },
    {
        id: "android-studio", name: "Android Studio", category: "ide",
        description: "Google 官方 Android 应用开发集成开发环境，内置安卓模拟器与性能分析器。",
        archiveUrl: "https://android.com",
        versions: [
            { ver: "最新稳定版", isLatest: true, links: { windows: "https://android.com", macos: "https://android.com", linux: "https://android.com" } }
        ]
    }
);
// 为核心工具注入一键安装命令与安装示例
const extraMeta = {
    python: {
        commands: { windows: "winget install Python.Python.3.13", macos: "brew install python", linux: "sudo apt install python3" },
        guide: "1. 安装完成后打开终端验证版本：\n```python3 --version```\n2. 创建 hello.py 并运行第一个程序：\n```python3 -c \"print('Hello Python!')\"```"
    },
    nodejs: {
        commands: { windows: "winget install OpenJS.NodeJS.LTS", macos: "brew install node", linux: "sudo apt install nodejs npm" },
        guide: "1. 打开终端检查 Node 与 npm 版本：\n```node -v && npm -v```\n2. 一行命令测试运行：\n```node -e \"console.log('Hello Node!')\"```"
    },
    gcc: {
        commands: { windows: "winget install BrechtSanders.WinLibs.POSIX.UCRT", macos: "xcode-select --install", linux: "sudo apt install build-essential" },
        guide: "1. 验证 GCC / G++ 编译器：\n```g++ --version```\n2. 编译并运行 C++ 代码：\n```g++ main.cpp -o main && ./main```"
    },
    vscode: {
        commands: { windows: "winget install Microsoft.VisualStudioCode", macos: "brew install --cask visual-studio-code", linux: "sudo snap install code --classic" },
        guide: "1. 安装完成后，在任意项目文件夹终端输入：\n```code .```\n即可用 VS Code 直接打开当前目录。"
    }
};
toolsDatabase.forEach(t => { if (extraMeta[t.id]) Object.assign(t, extraMeta[t.id]); });

// 追加新语言（SQLite、Bash/Zsh、Scala）
toolsDatabase.push(
    {
        id: "sqlite", name: "SQL / SQLite", category: "language",
        description: "全球部署最广泛的轻量级关系型数据库引擎与 SQL 查询工具，零配置即用。",
        archiveUrl: "https://sqlite.org",
        commands: { windows: "winget install SQLite.SQLite", macos: "brew install sqlite", linux: "sudo apt install sqlite3" },
        guide: "1. 在终端启动内存数据库测试 SQL：\n```sqlite3 :memory: \"SELECT 'Hello SQL!';\"```",
        versions: [{ ver: "SQLite 3.47.0", isLatest: true, links: { windows: "https://sqlite.org", macos: "https://sqlite.org", linux: "https://sqlite.org" } }]
    },
    {
        id: "scala", name: "Scala", category: "language",
        description: "融合面向对象与函数式编程的 JVM 语言，大数据引擎 Apache Spark 核心语言。",
        archiveUrl: "https://scala-lang.org",
        commands: { windows: "winget install Scala.Scala", macos: "brew install scala", linux: "sudo apt install scala" },
        guide: "1. 启动 Scala 交互式终端（REPL）：\n```scala```\n2. 输入测试代码：\n```println(\"Hello Scala!\")```",
        versions: [{ ver: "Scala 3.5.2", isLatest: true, links: { windows: "https://scala-lang.org", macos: "https://scala-lang.org", linux: "https://scala-lang.org" } }]
    }
);
