import type { PillarArticle } from '../pillars-part1';

export const BATCH_13_ARTICLES: PillarArticle[] = [
  {
    id: 'ART-189',
    slug: 'go-mod-goproxy-direct-private-git',
    title: 'Go 语言开发兼顾 `GOPROXY` 国内加速与 `GOPRIVATE` 私有海外 Git 仓库代理分流',
    summary: '很多 Go 程序员在终端配了国内加速源 `goproxy.cn` 后就顺手关了代理变量，结果一拉公司海外私有 GitHub 依赖或者需要校验最新模块总和时卡死！讲清 `GOPROXY` 逗号降级链（`goproxy.cn,direct`）、`GOPRIVATE` 私有域绕过以及与 `HTTPS_PROXY` 协同配置的标准规范。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C6',
    hubPath: '/ai/',
    diagramId: 'DIAG-28',
    primaryKeyword: 'GOPROXY GOPRIVATE 代理',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '理解 Go Module 拉取的双通道逻辑：`GOPROXY` 公共池 vs `direct` 源站直拉',
        paragraphs: [
          'Go 的包管理器直接内置于语言工具链（`go get` / `go mod tidy`）。面对百万开源库，Go 原生允许配置多站级联 **`GOPROXY="https://goproxy.cn,direct"`**：平时拉公开社区库先高速命中干净的国内镜像（不花自己半字节机场包月流量），只有当镜像站里找不到刚刚推送的新库或私有企业仓库（匹配 **`GOPRIVATE`**）时，才会沿逗号退回 `direct` 直接用 Git 协议连源仓库拉取！',
          '然而当那个私有或刚出炉的模块恰好托管在境外私有 GitHub Organization、或者是被强制绕过 `sum.golang.org` 校验的海外私有库时，很多开发者发现即使挂了系统代理，`go get` 仍会撞在源站认证或 `git` 协议超时上。这要求把 **Go 自身的环境变量、终端代理 `HTTPS_PROXY` 以及本地 `git config` 的 SSH/HTTPS 代理映射**三处协调到位。',
        ],
        bullets: [
          '防绕路与防卡死配合：`GOPROXY="https://goproxy.cn,direct"` 搭配 `NO_PROXY` 或代理规则中把 `goproxy.cn` 设 `DIRECT`（不绕海外！）；同时为终端保留 `HTTPS_PROXY=http://127.0.0.1:7897` 让退回 `direct` 连 `github.com` / `proxy.golang.org` 时无缝走专线。',
          '`GOPRIVATE` 防泄密铁律：绝不允许公司私有代码仓库域名去询问公开 `goproxy.cn` 或公开 `sum.golang.org` 校验和数据库——凡属公司或私密组织域名（例如 `git.corp.internal,github.com/my-private-org/*`）必须写进 **`GOPRIVATE`**！',
        ],
      },
      {
        heading: '现代 Go 研发工作站标准 `go env -w` 持久化与隔离示范（Bash）',
        paragraphs: [
          '使用官方持久命令 `go env -w` 设置这几项核心参数之后，无论在哪打开 IDE、终端或 CI，都会按统一严谨的逻辑自动分流拉包。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '配置 go env 实现公共包国内极速省流、私有与海外包走安全直连/专线通道（Bash）',
          code: `# 1. 公共开源包优先走国内高速镜像免机场消耗，找不到时退回源站 direct
go env -w GOPROXY="https://goproxy.cn,direct"

# 2. 声明私有仓库路径通配符（同时自动等效设置 GONOPROXY 与 GONOSUMDB！）
go env -w GOPRIVATE="git.corp.internal,github.com/your-private-org/*"

# 3. 提示：若企业私库本身就在海外且在触发 direct 拉取时不走系统代理，需配合对 git 指定代理：
# git config --global http.https://github.com.proxy http://127.0.0.1:7897
# 若完全放弃国内镜像、全量依靠专线拉最纯净官方原生，只需一行：
# go env -w GOPROXY="https://proxy.golang.org,direct"`,
        },
      },
      {
        heading: '拉取 `ssh://git@github.com` 私有 Go 依赖报权限/超时错修复要点',
        paragraphs: [
          '国内 Go 工程师高频踩的最后一关，往往是公司在 Go 私有依赖里用了 `git@github.com:` 走 SSH 而 `go get` 默认强切成 HTTPS 报错。',
        ],
        bullets: [
          '强制 GitHub 改走本地安全 SSH 代理或带 Token 的 HTTPS：`git config --global url."ssh://git@github.com/".insteadOf "https://github.com/"` 并且已在 `~/.ssh/config` 给 `github.com` 配好 `ProxyCommand`（或 `ssh.github.com:443` 穿透），再配合 `GOPRIVATE` 一键秒过！',
          '切勿忽略把 `goproxy.cn` 加进代理规则直连白名单（若当前全局开了 `HTTPS_PROXY` 且代理规则忘了放行 `goproxy.cn`，流量还是跑机场一圈！务必保持客户端 `cn.mrs` 常新或明写 `DOMAIN,goproxy.cn,DIRECT`）。',
        ],
      },
    ],
    references: [
      { title: 'Go Official Documentation: Modules, GOPROXY & GOPRIVATE', url: 'https://go.dev/ref/mod#private-modules' },
      { title: 'Go Wiki: Environment Variables Reference', url: 'https://pkg.go.dev/cmd/go#hdr-Environment_variables' },
    ],
    internalLinks: [
      { label: 'SSH 通过 ProxyCommand 走本地代理连接 GitHub/海外机', href: '/articles/linux-ssh-proxycommand-nc-socat/' },
      { label: 'Rust Cargo 稀疏索引镜像 vs 原生代理选型参照', href: '/articles/rust-cargo-crates-sparse-vs-proxy/' },
      { label: 'Go / Python / Rust 现代开发链专线适配指南', href: '/ai/' },
    ],
    faqs: [
      { q: '为什么我在 `go env -w` 设了 `GOPRIVATE="github.com/my-org/*"` 之后，`go mod tidy` 还是显示连向 `sum.golang.org` 超时？', a: '注意看你的 `go.mod` 文件是不是还有其他直接引用的公开包或者你写错了匹配前缀层级（例如包在子组内或存在重命名）；另外 **`GOPRIVATE` 在 Go 1.13+ 会自动同步作用于 `GONOPROXY` 与 `GONOSUMDB`**——但如果你之前曾经手动用 `go env -w GONOSUMDB=""` 写死覆写过 `GONOSUMDB`，那么单独写死的那行会覆盖 `GOPRIVATE` 带来的自动继承！执行 `go env -u GONOSUMDB GONOPROXY` 清理孤立覆写让 `GOPRIVATE` 重新统领生效即可解决！' },
      { q: '如果公司开着高质量不限量桌面 TUN，我直接全走官方 `https://proxy.golang.org,direct` 会比 `goproxy.cn` 更好吗？', a: '是的！如手里宽裕流量套餐足够（如 #1 环球梯 120GB / #11 闪跃 150GB+），直连官方 `proxy.golang.org` 完全零同步滞后——哪怕开源作者一分钟前刚刚发布的最新版热修复补丁也能一秒拿到！只是如果平时只买了一张 ¥9.9 60GB 小包且每天频繁重跑未缓存大型容器编译，配 `goproxy.cn` 直连能省下极多宝贵配额。' },
    ],
  },
  {
    id: 'ART-190',
    slug: 'python-uv-poetry-pip-venv-proxy',
    title: 'Python 现代包管理 `uv`、`poetry` 与 `pip` 走代理下载 PyPI 与 GitHub 源码依赖',
    summary: '面向 2027 年已全面主流化的超高速 Python 工具 **`uv`**、经典 **`poetry`** 以及自带 **`pip`**，拆解它们在面对 PyPI 官方源与 GitHub 源码 (`git+https://...`) 依赖时对环境代理、SOCKS5 兼容性与本地缓存的不同处理细节。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C6',
    hubPath: '/ai/',
    diagramId: 'DIAG-28',
    primaryKeyword: 'uv poetry pip 代理设置',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'feiv'],
    sections: [
      {
        heading: '新一代 Rust 驱动 `uv` vs 老牌 `pip` / `poetry` 的代理行为差别',
        paragraphs: [
          '在 2025–2027 年 Python 开发和 AI 环境构建一线，Astral 推出的 Rust 编写神器 **`uv`** 凭借比传统 `pip` 快 10–100 倍的惊人速度，迅速统一了虚拟环境管理与 `pip` / `poetry` 替代工作流。虽然 `uv`、`poetry` 与 `pip` 三者都能开箱读取标准的 `HTTP_PROXY` / `HTTPS_PROXY` / `NO_PROXY` 环境变量，实际遇到加密代理与混合源码拉取时仍有显着区别：',
          '第一，**`pip` 遇到 `ALL_PROXY=socks5://...` 或 `HTTPS_PROXY=socks5h://...` 时要求环境内额外安装过 `PySocks`**，否则一启动即报 Missing dependencies for SOCKS support；而用 **`uv`（基于 Rust reqwest/hyper 生态）直接原生无须任何额外依赖即可开箱顺畅并发吃透标准 HTTP 代理（及现代版本 SOCKS5）**！第二，在很多内网或高校环境中，许多开发者同时在全局配置中残留了旧年配过的国内镜像（如 `pip.conf` 里的 `index-url`），接着开了全局海外代理却忘了删掉或配对规则，造成绕路甚至报错校验差异！',
        ],
        bullets: [
          '绝对最省心统一写法：三个工具全部优先喂给混合端口的 **`http://127.0.0.1:7897`** 格式（赋给 `HTTPS_PROXY` / `HTTP_PROXY`），彻底消灭缺 `PySocks` 或 `socksio` 依赖导致的报错！',
          '防重复下载耗尽机场流量（AI 包大如牛！）：一个带全套 CUDA 的 **`torch` 套件重达 2.5GB–3.5GB**！使用 **`uv`** 强大的**全局跨项目硬链接缓存池（`~/.cache/uv`）**，拉取过一遍 PyTorch 2.x 之后，新开十个虚拟环境装它全都是秒级硬链接拷贝、`0` 字节外网重下！',
        ],
      },
      {
        heading: '在 `uv`、`pip` 与 `poetry` 中显式无污染走代理安装的正确指令集',
        paragraphs: [
          '当不想污染整台机器系统设置，只在拉取海外 `PyPI`、`huggingface` 或 `git+https://github.com/...` 源码包时借道代理，采用以下显式传递方式最干净清晰。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'uv / pip / poetry 终端安全走标准 HTTP 代理并利用全局跨环境缓存（Bash）',
          code: `# 1. 现代化主力推荐：使用 uv 配合标准 HTTP_PROXY/HTTPS_PROXY（无需 PySocks，极速硬链接省流量！）
HTTPS_PROXY="http://127.0.0.1:7897" HTTP_PROXY="http://127.0.0.1:7897" \\
  uv pip install torch torchvision --index-url https://download.pytorch.org/whl/cu124

# 2. 如果仍在使用传统 pip 且不想改动全局环境变量，可使用官方原生 --proxy 参数：
pip install --proxy="http://127.0.0.1:7897" langchain langgraph

# 3. 提醒 Poetry / uv 拉取 requirements.txt 里包含 git+https://github.com/... 依赖时：
#    底层会起本地系统 git，需一并确认 git 也能读到 HTTPS_PROXY 或已配好 http.https://github.com.proxy！`,
        },
      },
      {
        heading: '排查 Python 工具链中“Certificate Verify Failed”的真实元凶',
        paragraphs: [
          'Python 工具拉包最常报 SSL 握手错误的原因绝大多数并非外部代理节点证书坏了，而是本地填写习惯惹的祸。',
        ],
        bullets: [
          '核对代理前缀千万别写成 `https://127.0.0.1:7897`：本地客户端（Clash Verge / Mihomo Party / sing-box）监听的混合端口绝大多数本身是未加密的本机明文 **`http://`** 接口，写错 `https://` 让工具强行用 TLS 连本地环回端口必定直接报 `SSLError`！',
          '企业内网防火墙干扰下 `uv` 证书校验：在极少数存在公司透明网关换签的企业内网跑 `uv` 时，官方提供了极友好的 `--native-tls` 参数（或 `UV_NATIVE_TLS=true`），允许 `uv` 读取操作系统信任根库，完全无需使用极其危险的关闭证书验证做法！',
        ],
      },
    ],
    references: [
      { title: 'Astral uv Official Documentation: HTTP Proxy & Native TLS Configuration', url: 'https://docs.astral.sh/uv/reference/settings/#network' },
      { title: 'pip User Guide: Using pip behind a Proxy (--proxy)', url: 'https://pip.pypa.io/en/stable/user_guide/#using-a-proxy-server' },
    ],
    internalLinks: [
      { label: '配合了解 Conda / Mamba 配置 .condarc 安装 CUDA/PyTorch 套件', href: '/articles/conda-mamba-pytorch-wheels-proxy/' },
      { label: 'AI 框架 LangChain 与 httpx.AsyncClient 代理模板', href: '/articles/langchain-langgraph-httpx-async-proxy/' },
      { label: 'Rust Cargo 依赖镜像与代理取舍对比', href: '/articles/rust-cargo-crates-sparse-vs-proxy/' },
    ],
    faqs: [
      { q: '为什么我在 Windows 11 上给 `pip` 配了官方镜像后依然拉不动包，反而提示 ProxyError？', a: '最常见的情形是你电脑上装过某个代理软件且此时已关掉退出，但不知何故系统「Internet 选项」注册表里还留着 `127.0.0.1:7890` 未清零！`pip` 极其乖巧地去读取了 Windows 注册表里的僵尸系统代理然后撞墙报 `ProxyError: Unable to connect to proxy`。解决方法：要么重新打开对应客户端端口，要么进入 Windows 系统代理开关确认归零关闭！' },
      { q: '用了 `uv` 搭配本地缓存，每天频繁测试安装几十个开源 AI 工程包会迅速吃光 60GB 小机场流量吗？', a: '相比传统每次重建 `venv` 都得从零再拉一遍 `numpy` / `pydantic` / `scipy` 的老式工具，`uv` 会自动利用全机统一的全局中心缓存硬链接直接拼装虚拟环境，常用库 0 流量秒复原；不过如果工作涉及拉取动辄 3GB–6GB 的大型深度学习带 CUDA PyTorch Wheel 二进制包或者 HuggingFace 权重，仍然建议直接升级选购如 #1 环球梯 (120GB) 或 #3 云界线 / #11 闪跃 (150GB) 避免月底手忙脚乱！' },
    ],
  },
  {
    id: 'ART-191',
    slug: 'android-studio-gradle-maven-proxy',
    title: 'Android Studio Gradle 同步卡在下载依赖？`gradle.properties` 系统代理与白名单',
    summary: '安卓工程师最懂的痛：开好系统代理、连上专线，结果打开 **Android Studio** 一点 Gradle Sync 就死在下载 `services.gradle.org` Wrapper 与 `dl.google.com` 库上纹丝不动，甚至和国内阿里云 Maven 镜像打架报错！一文讲透三层 Gradle 代理参数写法与正确分流。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C6',
    hubPath: '/ai/',
    diagramId: 'DIAG-28',
    primaryKeyword: 'Gradle Android Studio 代理',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '为什么配了 Android Studio 界面里的「HTTP Proxy」还不够，命令行跑 `./gradlew` 照样卡死',
        paragraphs: [
          '在 Android Studio 的图形菜单 `Settings -> Appearance & Behavior -> System Settings -> HTTP Proxy` 里填入本地端口后，它**虽然会主动向全局 `~/.gradle/gradle.properties` 写入对应 JVM 代理参数，却经常出现两套不同步或者和项目里自带的国内镜像源配置撞车失效**的情况！',
          '更根本的原理在于：**Gradle 是运行在独立后台常驻进程（Gradle Daemon JVM）里的！** 一方面，JVM 仅认专门传递给它的 `-Dhttp.proxyHost` / `-Dhttps.proxyHost` 属性（也就是固定存在用户主目录 `~/.gradle/gradle.properties` 里的键值对），而不是简单读取 Shell 里的 `HTTP_PROXY`！另一方面，一旦你把旧的“阿里云国内 Maven 代理镜像”写进工程的 `settings.gradle`，同时又强行把全局 `gradle.properties` 代理指往海外机场节点——请求先跑到海外机场再绕回国内阿里机房下载或者被内部校验拒签，速度直接跌至冰点且频繁报超时！',
        ],
        bullets: [
          '二选一洁净方案：**如已购买稳妥专线机场，强烈建议从 `settings.gradle` 删去各种同步残缺的第三方民间镜像，让 Gradle 直接原汁原味通过本地专线连接官方 `dl.google.com`、`repo.maven.apache.org` 与 `services.gradle.org`，所有最新版 Jetpack Compose、NDK 与 KMP 依赖一秒直取无任何版本滞后报错！**',
          '必备 `nonProxyHosts` 写法规范：注意 JVM 参数中 `nonProxyHosts` 用竖线 **`|`** 分隔而不是常规逗号！写成逗号会导致全部白名单失效甚至连本地构建缓存服务也兜去外网！',
        ],
      },
      {
        heading: '全局用户级 `~/.gradle/gradle.properties` 标准代理配置示范',
        paragraphs: [
          '将下面四行稳妥写入自己电脑主目录下的 `~/.gradle/gradle.properties`（Windows 在 `C:\\Users\\<用户名>\\.gradle\\gradle.properties`）即可令图形 IDE 点 Sync 与终端直接执行 `./gradlew assembleDebug` 同步百分百走通本地代理口（注意千万别把个人本地代理端口写死提交到团队共同仓库的项目根目录 `gradle.properties` 里去！）。',
        ],
        codeBlock: {
          lang: 'ini',
          title: '~/.gradle/gradle.properties — 全局独立配置（不污染公司 Git 团队代码库！）',
          code: `# 注意：JVM Java 网络属性对代理协议要求拆成 host + port 两个独立字段，不可带 http:// 前缀！
systemProp.http.proxyHost=127.0.0.1
systemProp.http.proxyPort=7897
systemProp.https.proxyHost=127.0.0.1
systemProp.https.proxyPort=7897

# 极其重要：JVM 风格通配符使用竖线 "|" 分隔！保护本地 Nexus 私服及 localhost 免走代理
systemProp.http.nonProxyHosts=localhost|127.0.0.1|192.168.*|*.corp.internal
systemProp.https.nonProxyHosts=localhost|127.0.0.1|192.168.*|*.corp.internal`,
        },
      },
      {
        heading: '修改后 Gradle 死活不生效（还在用老 Daemon 缓存）的重置命令',
        paragraphs: [
          'Java 生态最烦人的小特性就是 Gradle Daemon 守护进程常驻后台保持着启动瞬间的参数状态。',
        ],
        bullets: [
          '改完配置后第一件事：**立刻运行 `./gradlew --stop` 彻底杀死正在后台偷懒保留旧设置的 Gradle Daemon**，然后再重新触发 Sync，这样新注入的代理才会立刻接管。',
          '同样注意第一次拉取 `gradle-8.x-bin.zip` (Wrapper) 时如果在离线/错误网络状态下损坏了缓存半截包，需要去 `~/.gradle/wrapper/dists/` 删除那一个下载到一半失败的文件夹目录再重跑。',
        ],
      },
    ],
    references: [
      { title: 'Gradle Official User Manual: Accessing the Web via a Proxy', url: 'https://docs.gradle.org/current/userguide/build_environment.html#sec:accessing_the_web_via_a_proxy' },
      { title: 'Android Developers: Configure Android Studio Proxy Settings', url: 'https://developer.android.com/studio/intro/studio-config#proxy' },
    ],
    internalLinks: [
      { label: '配合真机测试使用 adb reverse 让手机免配置 App 走电脑代理', href: '/articles/android-adb-reverse-usb-proxy-debug/' },
      { label: 'JetBrains Gateway 与全家桶多证书代理设置详情', href: '/articles/jetbrains-gateway-copilot-proxy-sync/' },
      { label: '2027 AI 开发栈全链路网络配置专题', href: '/ai/' },
    ],
    faqs: [
      { q: '我在上面填了 `127.0.0.1` 和 `7897`，那为什么我用同样思路给 `systemProp.socksProxyHost` 设成 SOCKS5 代理端口拉取包时，偶尔报错 `Authentication` 或奇怪失败？', a: '因为 Java 旧版底层标准 SOCKS5 Socket 代理实现机制与 HTTP CONNECT 代理交互并不一样，部分依赖库或者遇到 DNS 解析时机处理不一致时反而比不上老老实实走混合口的标准 `http.proxyHost` / `https.proxyHost` 稳定！强烈建议所有 JVM 系列工具（Gradle / Maven / IntelliJ IDEA）一律填标准 HTTP 代理端口（即客户端混跑端口上的 HTTP 连接）。' },
      { q: '电脑同时开着桌面客户端的 TUN 虚拟网卡，还需要手动维护 `~/.gradle/gradle.properties` 吗？', a: '如果已经全开稳妥的 TUN 三层代理，Gradle Daemon 发出的流量在操作系统最底端就会透明拦截、且正常按照主规则将国内源直连、海外谷歌库送进专线，此时可以完全清空 `gradle.properties` 里写死的本地端口（防止哪天没开代理软件导致本地端口拒连 `Connection Refused`）；相反，如果平时不开全局 TUN 只用系统局部端口，那么配好用户主目录下的 `gradle.properties` 与带 `|` 分隔的 `nonProxyHosts` 才是黄金搭配。' },
    ],
  },
  {
    id: 'ART-192',
    slug: 'conda-mamba-pytorch-wheels-proxy',
    title: '深度学习环境 `conda` / `mamba` 配合 `.condarc` 代理参数安装 PyTorch/CUDA 套件',
    summary: '在远程无图形化界面实验室服务器或工作站配深度学习环境时，如何为 `conda`、`mamba`（`micromamba`）正确设定专属 `.condarc` `proxy_servers` 并避开配置中同时混用国内外镜像通道引发冲突慢卡的经典排坑指南。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C6',
    hubPath: '/ai/',
    diagramId: 'DIAG-28',
    primaryKeyword: 'Conda .condarc 代理设置',
    relatedBrandIds: ['feiv', 'shanyue', 'huanqiuti'],
    sections: [
      {
        heading: 'Conda/Mamba 依赖体积庞大：走代理装原版 vs 走国内镜像直连的清醒对比',
        paragraphs: [
          '给多卡 GPU 工作站新建一套完整包含 `pytorch-cuda`、`cudnn` 与 `transformers` 的环境，单一次下载总量往往落在 **`3.5GB–6GB`** 区间。虽然绝大部分常规 `conda-forge` 与 `pytorch` 包早已被清华、中科大镜像站实时搬运国内直连跑满百兆且零流量消耗；但依然经常遇到两类强制需要走代理的场景：**一是在某些最新前沿框架发布初期（比如刚更新 CUDA 12.6+ 每日预编译 Nightly 构建版本或最新小众渠道）国内镜像尚未同步完；二是安装完毕后同一环境中需要连外网跑 `pip install -e .` 或从 GitHub/HuggingFace 拉权重！**',
          'Conda 生态与 `micromamba` 对待网络代理有一处贴心却易弄错的机制：除读取常规终端环境变量外，官方推荐在用户主目录的 **`~/.condarc`** 声明明确结构化的 `proxy_servers:` 字典（**注意：即使是在 HTTPS 下，对应字典值也写代理自身监听的 `http://127.0.0.1:7897`！**），而且如果配代理走官方源就一定要**清理删掉旧文件里混着写的国内高校镜像 `channels` 地址**，避免“用海外代理节点反而跑去连清华大学内网下载”的荒谬双向绕路！',
        ],
        bullets: [
          '清晰择优准则：如果实验室网速足、国内直连高校镜像顺畅，保持直连高校源并把相应域名写进规则 `DIRECT`（零耗机场流量！）；若必须通过代理连接官方原版 `conda-forge`/`nvidia` 源，使用 `.condarc` 清晰定义并确保包月额度充足（推荐配大包如 #10 飞V 380GB / #11 闪跃 150GB+）。',
          'Mamba/Micromamba 兼顾性：现代 `libmamba` 底层复用原生 `libcurl`，完美兼顾 `.condarc` 的 `proxy_servers` 及系统级标准 `HTTPS_PROXY`。',
        ],
      },
      {
        heading: '正确编写 `~/.condarc` 代理设置同时验证 TLS 握手无误示范（YAML）',
        paragraphs: [
          '注意避免老掉牙网上文章推荐把 `ssl_verify: false` 全局关闭的恶劣安全习惯——保持正常的证书校验（`ssl_verify: true`），只把代理协议端写对成本地 `http://` 端口即可百分百丝滑通过！',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '~/.condarc 安全规范写入官方频道及独立本地代理转发示范（YAML）',
          code: `channels:
  - conda-forge
  - nvidia
  - pytorch
# 保持严格 TLS 安全校验，绝对不随便改成 false！
ssl_verify: true

# 注意：无论是 http 还是 https 请求，经过本地混合端口均只写本地标准 http:// 地址！
proxy_servers:
  http: http://127.0.0.1:7897
  https: http://127.0.0.1:7897`,
        },
      },
      {
        heading: '遭遇老旧 `conda` 报 `ProxyError` 或混合安装速度过慢的急救做法',
        paragraphs: [
          '如果在跑较老版本 Anaconda 遇到解析半小时不动或者中途断开，以下两条换代做法瞬间救场。',
        ],
        bullets: [
          '启用现代化高速求解器：确保使用内置 `libmamba` 求解器的最新 Miniforge / Mamba 或直接迁移到支持管理 Python 版本与超快并发安装 Wheel 包的 **`uv`** 管理纯 Python + PyTorch 栈（PyTorch Wheel 早已官方独立托管完备 CUDA 库，大多场合甚至无需整套笨重 Conda！）。',
          '清缓存与无代理快速复位命令：`conda config --remove-key proxy_servers` 可一键清理所有写进 `.condarc` 里的持久代理项恢复原生直连。',
        ],
      },
    ],
    references: [
      { title: 'Conda Official Docs: Configuring Conda for Use Behind a Proxy Server (.condarc)', url: 'https://docs.conda.io/projects/conda/en/latest/user-guide/configuration/settings.html#proxy-servers-configure-conda-for-use-behind-a-proxy-server' },
      { title: 'Miniforge / Conda-Forge Official Documentation', url: 'https://conda-forge.org/docs/' },
    ],
    internalLinks: [
      { label: '现代化 Python 极速引擎 uv / poetry / pip 走代理教程', href: '/articles/python-uv-poetry-pip-venv-proxy/' },
      { label: '拉大模型权重防断流省流利器：hf_transfer 配置实操', href: '/articles/huggingface-git-lfs-resume-low-mult/' },
      { label: '高流量预算规划：月消费四类人群定量模型估算', href: '/articles/monthly-traffic-demand-4-personas-calc/' },
    ],
    faqs: [
      { q: '为什么我按网上教程只在终端敲了 `export HTTPS_PROXY=http://127.0.0.1:7897` 再运行 `conda install` 没问题，但用带了 sudo 的命令去跑就又报连不上？', a: '因为 Linux 的 `sudo` 出于权限安全隔离设计，在执行提权瞬间会默认抹掉绝大部分用户壳层环境变量（包括 `HTTP_PROXY`/`HTTPS_PROXY`）！如果必须提权安装且依赖环境变量，需要使用 `sudo -E` 保留变量或者干脆不要用 root 装普通 Python/Conda 环境，安安分分装在自己当前普通用户的 `~/miniforge3/` 目录下读取自己账号的 `~/.condarc` 才是规范安全的运维做法。' },
      { q: '如果在本地装了一整套 Conda 环境，里面有些组件走代理下、有些还是切了清华源直连，怎样在我的代理客户端上保证不互相冲突？', a: '只要同时跑着代理（如全局开着 `Rule` 规则模式），你在客户端核心确保使用了最新 `cn.mrs` 或写清 `- DOMAIN-SUFFIX,tuna.tsinghua.edu.cn,DIRECT` 和 `- DOMAIN-SUFFIX,ustc.edu.cn,DIRECT`，即便全开系统代理也不会不小心让高校镜像走海外机场！只有在**彻底关闭规则把代理强制设为 `Global（全局模式）` 时**才切忌去拉国内高校镜像源。' },
    ],
  },
  {
    id: 'ART-193',
    slug: 'electron-codex-claude-desktop-flags',
    title: 'Claude Desktop、ChatGPT 桌面版与通用 Electron 应用强制注入本地代理端口教程',
    summary: '很多使用 macOS/Windows 官方桌面端 AI 工具（如 Claude Desktop、ChatGPT 桌面、Cursor 及各类跨平台 Electron/Tauri 应用）的用户发现“哪怕打开了系统代理，应用还是登录转圈甚至报错地区限制/连不上内部服务”！手把手教用标准启动参数 `--proxy-server`、环境覆写及安全分流解决它们不听系统代理的问题。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C6',
    hubPath: '/ai/',
    diagramId: 'DIAG-28',
    primaryKeyword: 'Claude Desktop 代理设置',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'yinxingren'],
    sections: [
      {
        heading: '为什么桌面原生 AI 客户端比浏览器更容易在网络上“失明失聪”',
        paragraphs: [
          '虽然表面上装的是一个漂亮的桌面软件，市面上绝大多数跨平台生产力与 AI 桌面端（包括 **Claude Desktop**、**Slack**、**Discord**、**Notion**、**Obsidian** 以及开源 AI 客户端）本质上底层打包的都是 **Electron（Chromium 前端界面 + Node.js 后端逻辑进程）** 或 **Swift/WebView2 原生外壳**。',
          '这就造成了一个极其经典的“两边脱节”难题：**Electron 负责画页面的 Chromium 渲染侧大多能乖乖听懂操作系统打开的「系统代理」，然而它的后端 Node.js 主进程（负责发起部分 MCP 本地/远程工具调用、授权回调校验以及部分原生后台 API 请求）以及部分底层封装库，在未经显式 TUN 虚拟网卡全局接管的情况下，极度容易彻底无视系统代理直连撞墙！** 更进一步，当用户需要让自己的主力浏览器继续跑在香港节点上，唯独要求 **Claude Desktop 必须死死锁定美国或新加坡唯一稳定隔离端口 `7891`** 时，直接通过独立启动参数注入是最无懈可击且绝不串流的控制方式！',
        ],
        bullets: [
          '桌面应用双管齐下最优解：方案 A（省心推荐）直接开启电脑桌面代理的 **TUN 模式** 并在分流规则列表把 `anthropic.com` / `claude.ai` / `openai.com` 精准绑死到单一 `select` 美/新固定出口节点组；方案 B（硬核强锁隔离 Port 不开 TUN）通过快捷键启动参数 `--proxy-server="http://127.0.0.1:7891"` + 进程环境变量双重锁死！',
          '别忘了保留本地回环跳过：若软件同时启动内置 MCP `stdio`/`localhost` 服务，强制附带 `--proxy-bypass-list="<-loopback>"` 与 `NO_PROXY="localhost,127.0.0.1"`！',
        ],
      },
      {
        heading: 'Windows 与 macOS 为 Claude Desktop / 任意 Electron 应用注入专属端口方法',
        paragraphs: [
          '对照下列实操步骤，不需要改动电脑全局网络，就能把任意一个孤立桌面软件牢牢接进你想指定的固定海外落地端口上。',
        ],
        codeBlock: {
          lang: 'powershell',
          title: 'Windows PowerShell / 快捷方式强锁桌面 AI 客户端只走指定固定出口端口 (如 7891)',
          code: `# 1. 方式一：通过专用启动脚本注入双重保障（同时管住 Electron Chromium 内核 与 Node 后台进程！）
$env:HTTP_PROXY="http://127.0.0.1:7891"
$env:HTTPS_PROXY="http://127.0.0.1:7891"
$env:NO_PROXY="localhost,127.0.0.1,::1"
$env:NODE_USE_ENV_PROXY="1"

# 2. 启动时直接附带标准 Chromium Proxy Flag（请将路径替换为你实际的安装位置！）
#    注意：<-loopback> 告诉 Chromium 自动放行本地 127.0.0.1 / localhost 回环不被截获
Start-Process "$env:LOCALAPPDATA\\AnthropicClaude\\claude.exe" \`
  -ArgumentList '--proxy-server="http://127.0.0.1:7891"','--proxy-bypass-list="<-loopback>"'`,
        },
      },
      {
        heading: 'macOS 用户无命令行直启技巧与常见 `Login/OAuth` 跳转死锁提示',
        paragraphs: [
          'Mac 苹果电脑由于从 Finder 图标或聚焦搜索双击打开 `.app` 不会自动继承你写在 `.zshrc` 里面的任何环境变量，若非开启 TUN 模式而硬要用指定端口启动，可通过原生一行命令实现。',
        ],
        bullets: [
          'macOS 快捷命令行注入启停：`HTTPS_PROXY=http://127.0.0.1:7891 NO_PROXY=localhost,127.0.0.1 open -a "Claude" --args --proxy-server="http://127.0.0.1:7891" --proxy-bypass-list="<-loopback>"`（记得先彻底退出 `Cmd + Q` 原在后台挂着的软件再执行 `open -a`，否则它直接复用已有旧进程不会读取新参数！）。',
          '检查本地 OAuth 授权跳转回来打不开本地端口页：部分工具点击登录后会跳到系统默认浏览器打开认证页面，验证完再重定向回 `http://127.0.0.1:xxxxx/callback`，确保主系统或浏览器同样处于一致出口与完整回环放行下即可完美通过！',
        ],
      },
    ],
    references: [
      { title: 'Electron Docs: Command-Line Switches (--proxy-server & --proxy-bypass-list)', url: 'https://www.electronjs.org/docs/latest/api/command-line-switches' },
      { title: 'Chromium Design Doc: Network Settings & Loopback Bypass Rule (<-loopback>)', url: 'https://www.chromium.org/developers/design-documents/network-settings/' },
    ],
    internalLinks: [
      { label: '登录 AI 桌面或 CLI 时 http://localhost/callback 被拦截修复', href: '/articles/ai-oauth-localhost-callback-bypass/' },
      { label: '为什么使用 Claude 一定要固定单一海外国家出口且禁自动切线', href: '/articles/claude-strict-risk-single-exit-discipline/' },
      { label: '用 Mihomo listeners 开设专供锁区 7891 端口的详细写法', href: '/articles/mihomo-listener-multi-inbound-isolation/' },
    ],
    faqs: [
      { q: '为什么我在 Windows 桌面的快捷方式目标属性里加上了 `--proxy-server="http://127.0.0.1:7891"` 后双击打开还是不生效？', a: '因为像 Claude Desktop、Discord、Obsidian 这类桌面端有个极高频小特性：**关闭窗口时它们默认并没有真正彻底退出，而是悄悄缩在系统右下角托盘里后台挂机**！你再去双击带有 `--proxy-server` 参数的桌面快捷方式时，新程序发现后台已有主实例在跑，直接把窗口拉起来自己就退出了，新参数根本没用上！务必先右键托盘彻底 Quit 退出全部进程，或者从任务管理器清掉残留进程再重新用参数启动一次！' },
      { q: '为什么我在上面 `open -a` 和 PowerShell 参数里用了 `--proxy-bypass-list="<-loopback>"` 这么奇怪的尖括号写法，不能直接写 `localhost` 吗？', a: '这是 Chromium 内核自新版本起为了强化局部安全推出的一条专用保留规则！因为早期版本就算写了 `localhost` 也有极个别特定情景会被拦截走代理，而 `<-loopback>` 这个专有标记向 Chromium 明确声明“强制要求跳过并忽略包含各种形式环回在内的一切本地请求”，是目前官方最推荐的规范写法（也可写成 `localhost;127.0.0.1;<-loopback>` 双保险）。' },
    ],
  },
  {
    id: 'ART-194',
    slug: 'ai-oauth-localhost-callback-bypass',
    title: 'AI CLI 工具登录时 `http://localhost:port/callback` 被代理拦截？`NO_PROXY` 标准写法',
    summary: '遇到在终端登录各类 AI 编程工具（如 OpenAI Codex / Claude Code / Gemini CLI 等 OAuth 认证）时，明明在网页端刚刚点击了「Authorize 允许授权」，浏览器回跳 `http://127.0.0.1:54321/callback` 瞬间却跳出代理报错 **`502 Bad Gateway`** 或卡住转圈？彻底剖析这颗经典“本地回调撞代理陷阱”并给出标准 `NO_PROXY` 防御写法。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C6',
    hubPath: '/ai/',
    diagramId: 'DIAG-35',
    primaryKeyword: 'OAuth localhost callback 代理',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: 'OAuth 2.0 桌面/命令行登录流程为什么会在最后一毫米撞死在代理软件手里',
        paragraphs: [
          '为了免除在终端命令行直接拷贝粘贴高危 API Key 的麻烦，现代几乎全部命令行 AI 工具（如 Claude Code、Codex CLI、Google Cloud `gcloud`、GitHub `gh` 以及各类开发者 IDE 登录流程）一律采取标准 **OAuth 2.0 Loopback Redirection（RFC 8252 本地回环重定向授权流）**。',
          '它的运行过程十分精巧：**第一步**，你敲下登录指令后，CLI 进程会在你电脑本地悄悄开启一个临时的微型 HTTP 监听服务器（比如随机挑了个 `http://127.0.0.1:51234` 或 `http://localhost:51234`），紧接着自动唤起你的系统默认浏览器打开官网授权网页；**第二步**，你在浏览器完成密码验证并点下确认后，授权服务器生成一个带有一次性密码 Code 的重跳地址 `http://localhost:51234/callback?code=...` 通知浏览器立刻访问；**第三步本该完美收尾**：浏览器直接把地址发回给还蹲在你电脑本地那个 `51234` 端口的 CLI 收下令牌！——**可悲剧就在这一秒发生**：如果你终端开着或者浏览器套了某些有漏洞的系统代理/代理插件且没把 `localhost`、`127.0.0.1`、`::1` 加入免代理白名单，浏览器居然乖乖地拿着 `http://localhost:51234/callback` 请求一头扎进了你的海外机场代理服务器！那香港或美西节点收到“连 `127.0.0.1:51234`”的请求后去访问远端节点自己机器的 `51234` 端口当然什么都没有，直接当场甩给你一个冷冰冰的 `502 Bad Gateway` 或 `Connection Refused`！',
        ],
        bullets: [
          '极易踩雷高危场景：1. 手工在 Chrome 代理插件（如某些 SwitchyOmega 情景模式、自建 PAC 规则）漏了 `localhost`/`127.0.0.1` 直连规则；2. 在浏览器开了“全局强制绕过代理排除名单”；3. 在远程 SSH 终端里跑登录却忘了其实浏览器是在你本地桌面电脑运行的！',
          '额外一处隐形杀手：**Windows 注册表 `ProxyOverride` 缺失 `<local>`** 或 **Mihomo `tun` 没保护环回地址**（注：正常情况下系统自带的环回接口 `127.0.0.0/8` 不进三层 TUN，但如果用了旧版非标规则或代理浏览器强走 `HTTP CONNECT` 就会把 `localhost` 硬扔进隧道！）。',
        ],
      },
      {
        heading: 'Shell / 桌面代理 / 客户端三端全套无死角 `NO_PROXY` 标准化豁免列表',
        paragraphs: [
          '养成职业级习惯：**世界上凡是出现需要配置代理环境变量的地方，无论写多写少，下方这套包含全格式回环与内网前缀的 `NO_PROXY` 一字不落同步贴上去**！',
        ],
        codeBlock: {
          lang: 'bash',
          title: '标准全格式本地与局域网豁免 NO_PROXY 配置清单（同时设小写和大写，Bash/Zsh）',
          code: `# 涵盖主机名、IPv4 环回、IPv6 环回及常见内网段；兼顾读取大小写之别的所有语言库
export NO_PROXY="localhost,127.0.0.1,::1,127.0.0.0/8,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16,.local"
export no_proxy="$NO_PROXY"

# 如果使用桌面 Chrome SwitchyOmega 等扩展，其「不代理的地址列表 (Bypass List)」务必同样写入：
# 127.0.0.1
# [::1]
# localhost
# <-loopback>`,
        },
      },
      {
        heading: '远端无桌面 Linux 服务器如何不报错安全完成浏览器 OAuth 登录',
        paragraphs: [
          '如果你是在家用台式机通过 SSH 连到了一台没有图形界面的远程 Linux 服务器上跑 AI CLI（此时服务器打不开你的本地浏览器），同样有优雅的两步做法避免卡死在 `localhost/callback`。',
        ],
        bullets: [
          '利用官方自带无头设备流模式（Device Code / Paste Token）：绝大多数现代 CLI 发现环境不存在图形界面或提供 `--no-browser` / 设备授权码模式，只需拷贝打印出的长网页地址在本地电脑验证，随后把浏览器给你的授权码粘回终端即可完成验证！',
          'SSH 临时本地端口映射大法：如果工具强依赖于回跳 `http://localhost:54321`，只需登录那台机器时加上参数 `ssh -L 54321:localhost:54321 user@server`，接着在本地电脑打开网页点击授权后，浏览器发给你自己本机 `54321` 的回调报文会被安全加密无缝送过 SSH 直达远端服务器对应的监听端口完成闭环！',
        ],
      },
    ],
    references: [
      { title: 'IETF RFC 8252: OAuth 2.0 for Native Apps (Loopback Interface Redirection)', url: 'https://www.rfc-editor.org/rfc/rfc8252#section-7.3' },
      { title: 'GitHub Git Credential Manager: Proxy & NO_PROXY Mechanics', url: 'https://github.com/git-ecosystem/git-credential-manager/blob/main/docs/netconfig.md' },
    ],
    internalLinks: [
      { label: '同原理典型案例：Git Push 唤醒浏览器 OAuth 凭证器卡死排查', href: '/articles/git-credential-manager-oauth-proxy/' },
      { label: 'AI 编程命令行工具 Aider 与 OpenCode 完美工作流环境变量模板', href: '/articles/aider-opencode-cli-proxy-workflow/' },
      { label: 'Claude Desktop 与跨平台应用隔离本地端口用法', href: '/articles/electron-codex-claude-desktop-flags/' },
    ],
    faqs: [
      { q: '为什么我在 Windows 系统代理开关打开之后，有时浏览器能正常回调 `http://127.0.0.1:51234/callback`，但一旦把域名写成了 `http://localhost:51234/callback` 就偶尔报错 502？', a: '因为部分旧式 Windows 系统代理或 Chrome 扩展如果没能自动勾选或写入「请勿将代理服务器用于本地（Intranet）地址」及 `<local>` 通配规则，系统会将 `127.0.0.1` 特殊绕开，却傻傻把名字看起来像一般域名的 **`localhost`** 丢给了代理客户端发送（尤其在未勾选 `<local>` 或 `BypassList` 只填数字 IP 没写 `localhost` 时）！确保浏览器和终端豁免清单同时包含 `localhost`、`127.0.0.1` 与 `::1` 就彻底堵死了这一缝隙！' },
      { q: '如果我的电脑客户端此时处于最严格极端的 `Global（全局模式）`，是不是 `localhost` 也会跟着一起全部被强行打到香港节点？', a: '如果你打开的是常规代理客户端的桌面「系统代理 + Global 模式」，Windows 系统默认绕过本地地址，但如果你把某个浏览器扩展强绑死在了无规则全局 SOCKS 端口上且扩展自身没写排除清单，它真的会把 `localhost` 发去机场！在代理核心规则里永远保持类似 `- DOMAIN,localhost,DIRECT` 与 `- IP-CIDR,127.0.0.0/8,DIRECT` 处于最高最顶位，或者干脆让普通场景乖乖呆在带有完善直连豁免的 `Rule（规则模式）` 下最安全。' },
    ],
  },
  {
    id: 'ART-195',
    slug: 'ai-streaming-sse-buffering-timeout',
    title: '为什么 AI 长代码流式输出到一半突然断开？代理连接空闲超时与 HTTP/2 心跳检查',
    summary: '遇到在用推理大模型深度思考（Reasoning 模型动辄思考几十秒才开始吐字，或者一次连续流式输出上千行长代码需要 2 分钟）时总在半途报 `Network Error / SSE Stream Ended Prematurely`？深度分析代理链路中空闲套接字超时、HTTP/2 PING 保活与节点切线打断机制。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C6',
    hubPath: '/ai/',
    diagramId: 'DIAG-28',
    primaryKeyword: 'AI 流式输出 中断 代理',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'yinxingren'],
    sections: [
      {
        heading: 'SSE 长流在思考“静默窗口期”与慢吞吞打印期最害怕的三大杀手',
        paragraphs: [
          '普通浏览静态网页一条 HTTPS 请求通常在 `0.2` 到 `2` 秒内彻底收发完毕立即关闭或者进入常规复用；然而使用现代推理大模型（无论是 ChatGPT/o-series 还是 Claude Thinking 还是 VS Code 代理工作流）时，前端是通过 **`SSE` (Server-Sent Events，即 `text/event-stream`)** 在唯一一条持久不断开的 HTTP 长连接上源源不断吐出每一个 Token 的！',
          '当模型进入几十秒的“深度思考沉默期（期间甚至好几十秒里连一个字符包都不下发！只有纯沉默等待）”或者一气呵成吐出两三千行完整长工程文件时，沿途代理链路极其脆弱，三类隐蔽机制随便命中一处就会让你辛辛苦苦生成的半屏幕代码当场暴毙断流：**杀手一：自动测速策略组 (`url-test`) 在你长流进行到第 40 秒时恰好觉得隔壁日本节点延迟少 5ms 顺手切换并附带踢断旧连接；杀手二：机场中转网关或者本地网关 NAT 对长达 30–60 秒完全静默无任何数据往来的半开连接强制清表斩断；杀手三：本地开发代码（Python `httpx` / Node `fetch` / 反向代理）自身把读超时 `read timeout` 写死成了短小的 30 秒！**',
        ],
        bullets: [
          '最常见真凶排名第一：**AI 业务千万别挂在会自动挑节点并可能打断老连接的 `url-test` 自动切换组上！** 改用手选固定的高质量低抖动 `select` 节点（且确认核心如 sing-box 中设了 `"interrupt_exist_connections": false`）。',
          '最常见真凶排名第二：使用国内部分严苛省市运营商 NAT / 公共无线局域网网关（对静默 30 秒 TCP 会话静默丢弃），必须让底层隧道保持一定间隔 Keep-Alive 保活机制。',
        ],
      },
      {
        heading: '保护 AI 长流稳固不断的客户端保活设置与研发超时调整指南',
        paragraphs: [
          '针对代理客户端底层与自己编写的调用代码两部分做如下精细调整，长流思考哪怕两分钟静默照样不断连。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 全局与节点保活机制优化 + 固定 AI 出口组减少流式断连（YAML）',
          code: `# 1. 适当开启并维持底层 TCP Keep-Alive 空闲保活探测，防止长沉默思考期被中间家庭光猫/CGNAT NAT 网关静默清除！
keep-alive-idle: 15
keep-alive-interval: 15

proxy-groups:
  # 2. 专供 AI 长流式输出/IDE 使用的手选固定线路组：绝不用会随时摇摆切换的 url-test！
  - name: "AI-Fixed-Stream"
    type: select
    proxies:
      - "US-Shanyue-Fixed"
      - "SG-Huanqiuti-Fixed"`,
        },
      },
      {
        heading: '研发自写调用代码 & 浏览器拓展端同样要注意的缓冲阻塞陷阱',
        paragraphs: [
          '有时候线路完全毫无抖动，代码却偏偏报错超时或者等 100 秒才一次性轰出一整大段卡死，这多半归因于自身前端程序或自建网关缓冲器。',
        ],
        bullets: [
          '自己编写后端中继或 Nginx 转发 LLM 接口：必须配置关闭流缓冲（Nginx 写 `proxy_buffering off;` 及 `proxy_read_timeout 300s;`），否则中间代理由着自己默认 60 秒等攒满缓冲再发送结果卡断！',
          'Python `httpx` / `requests` 调用客户端：切忌在流式传输还维持默认 `timeout=10.0` 或 `30.0`！使用上面 `batch-12` 提到的 `httpx.Timeout(connect=10.0, read=180.0, ...)`，把单次 chunk 之间最大等待间隔放宽至 `180` 秒以上才能护住深度慢思考模型不提前崩盘。',
        ],
      },
    ],
    references: [
      { title: 'Mihomo Keep-Alive-Interval & Keep-Alive-Idle Parameters', url: 'https://wiki.metacubex.one/config/general/' },
      { title: 'HTML Living Standard: Server-Sent Events (text/event-stream)', url: 'https://html.spec.whatwg.org/multipage/server-sent-events.html' },
    ],
    internalLinks: [
      { label: 'sing-box 里防自动切换踢断老连接的 interrupt_exist_connections', href: '/articles/sing-box-urltest-interrupt-exist-connections/' },
      { label: '长推理模型与 Python httpx.AsyncClient 正确超时设定写法', href: '/articles/langchain-langgraph-httpx-async-proxy/' },
      { label: 'MCP 远程 SSE / Streamable HTTP 服务不断连调优', href: '/articles/mcp-remote-sse-streamable-http-proxy/' },
    ],
    faqs: [
      { q: '加上 `keep-alive-idle: 15` 与 `keep-alive-interval: 15` 之后，会不会因为发送海量空包浪费很多手机电量或吃掉很多机场套餐流量？', a: '完全不必忧虑！TCP Keep-Alive 探活包实际上是只有区区几十字节 IP+TCP 头部空壳报文且仅在一条**活跃建连中却超过 15 秒绝对寂静无声的套接字上才发出一发**——平常一旦有真正流数据流过计时器就会瞬间清零复位！它消耗的流量基本可忽略不计，却能极其有效地告诉家庭老路由和运营商严苛 CGNAT 设备“这条长思考隧道我还用着，不要给我掐表删了”！' },
      { q: '为什么有时候只是问一句极其普通简短的问题，也会输出一半突然变红网络出错？', a: '除了长思考断开外，另一种极常见的中断源自 **单节点短暂物理抖动或者刚好触发目标平台（尤其是 OpenAI/Anthropic 的 Cloudflare WAF）针对该共享出口的速率限制 `429`**！可以在客户端尝试把出站组里手工多备一两个同地区不同编号的备用专线（例如备一条美西二号或日本专线），遇到反复流中报错时切换一次清晰干净的节点并刷新对话页通常马上恢复。' },
    ],
  },
  {
    id: 'ART-196',
    slug: 'shanyue-native-ip-ai-streaming-rules',
    title: '原生 IP 解锁与 AI 策略组搭配实践：以闪跃 Flicker/Leap 公开套餐说明为例的规则拆解',
    summary: '很多用户买入类似核心 #11 **闪跃** 这样官方套餐说明里明确强调原生 IP 流媒体解锁与 1× 倍率 IPLC 专线的中端主力（Flicker ¥24/150GB 与 Leap ¥44/300GB）之后，依然全凭手工去一个一个节点切着玩！手把手教你如何用规则文件将 **香港日常、新加坡 AI、台湾流媒体与美西工作区** 自动优雅分流协同，做到买一份钱发挥出全套专业路线能力。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C6',
    hubPath: '/ai/',
    diagramId: 'DIAG-24',
    primaryKeyword: '原生IP 解锁 AI 策略组',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'yinxingren'],
    sections: [
      {
        heading: '不要把全部流量全塞进同一组节点里：分区域发挥 1× IPLC 专线的真实长处',
        paragraphs: [
          '参考核心第 11 名 **闪跃（Shanyue）** 的公开核心资料可以看到，它的 4 款官方套餐（年付 ¥96/60GB、年付高配 ¥180/120GB、月付 Flicker ¥24/150GB、月付 Leap ¥44/300GB）明确标注了 **全 IPLC 专线、1× 倍率不限速与原生 IP 面向流媒体及 AI 解锁友好**。然而在实际使用中，不同海外服务商对于你从哪一个国家地区接入有着截然不同的欢迎政策与版权分区：',
          '举最典型的例子：**香港节点** 在地理位置上延迟最低（20–40ms），用来看极速 4K YouTube、拉 GitHub 与日常检索文档毫无敌手，但 **OpenAI / Anthropic Claude / Google Gemini 等多家主流 AI 厂商目前政策均明确不向香港地区提供常规直接网页服务**（一连香港口访问立刻弹“Service not available in your country”提示）；相反，同在一份订阅里面的 **日本、新加坡、台湾或美国节点** 则是开启上述全系 AI 工作流与解锁不同地区动漫/Netflix 片库的得力干将！通过客户端的一套精细策略组规则分流，完全不需要每点一次网页就人工切来切去！',
        ],
        bullets: [
          '最优雅日常体验（全自动并行无感协同）：打开网页谷歌搜资料走极快低延 **HK 香港**；同一秒隔壁标签页切开 Claude / ChatGPT / Gemini 聊天窗口写代码无缝自动走 **SG 新加坡 / US 美区 / JP 日本**；完全无需人工在系统托盘来回手动开关换节点！',
          '1× 倍率透明核算保障：因为全系明确锁定 1× 倍率，放心将高码率流媒体分组与 AI 大图生成/模型拉取全部合理分给对应最佳区域节点，绝不会因为分流去海外多地域被暗扣 2×/3× 翻倍流量！',
        ],
      },
      {
        heading: '面向多区域原生解锁与 AI 分流的一体化 Mihomo 策略组示范（YAML）',
        paragraphs: [
          '以下配置可以直接放入任何现代客户端（Clash Verge Rev / FlClash / Nikki / Stash）覆写之中：它用清晰的正则按区域拆分组别，并按业务精准对位导向，让你再也不用在切换不同软件间疲于奔命。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '为全 1x 专线品牌（以闪跃为例）建立按地区自动分流 AI 与流媒体的优雅策略架构（YAML）',
          code: `proxy-groups:
  # 1. 日常主要主力浏览（优先选用香港极低延，亦可切备区）
  - name: "Main-Surfing"
    type: select
    proxies: ["Auto-HK", "SG-Static", "JP-Static", "US-Static"]

  # 2. 严格固定 AI 专区组：明确剔除香港！手选稳固单一节点防乱跳封控
  - name: "AI-Region-Lock"
    type: select
    proxies: ["US-Static", "SG-Static", "JP-Static"]

  # 3. 各区域子分组通过正则匹配自动从订阅里收集（兼容任意机场标准地区命名）
  - name: "Auto-HK"
    type: url-test
    url: https://cp.cloudflare.com/generate_204
    interval: 600
    lazy: true
    tolerance: 60
    include-all: true
    filter: "(?i)香港|HK|Hong"

  - name: "SG-Static"
    type: select
    include-all: true
    filter: "(?i)新加坡|狮城|SG|Singapore"

  - name: "JP-Static"
    type: select
    include-all: true
    filter: "(?i)日本|JP|Tokyo|Japan"

  - name: "US-Static"
    type: select
    include-all: true
    filter: "(?i)美国|US|America|States"

rules:
  - RULE-SET,ai-domain,AI-Region-Lock
  - GEOSITE,cn,DIRECT
  - MATCH,Main-Surfing`,
        },
      },
      {
        heading: '切勿忽略的地区细微差别与账号保活安全习惯',
        paragraphs: [
          '分流策略组搭好之后，平时顺手留意两个细节能让你的解锁成功率与账号健康度长期拉满。',
        ],
        bullets: [
          '检查特定平台是否禁止日本/新加坡等细节变化：比如某些特定地区测试版模型只对北美（`US`）放开早期内测，只需临时切进 `AI-Region-Lock` 组点选一次 `US-Static` 即可；而日常跑稳定的主号就长期固定停在其中某一个确认顺畅的静态节点，不随手反复跨洲切换！',
          '结合官方AFF可靠访问入口防丢失：选购或续费核心 #11 闪跃前切记从官方锁定入口通道进入核实面板最新的套餐实时动态与节点区域说明，不要轻信来源不明的三方山寨折扣骗局。',
        ],
      },
    ],
    references: [
      { title: 'Mihomo Include-All & Regex Proxy Filtering Specification', url: 'https://wiki.metacubex.one/config/proxy-groups/#include-all' },
      { title: '闪跃 (#11) 官方四档 1× 倍率透明套餐档案与正规通道', url: 'https://jichangtu2027.top/atlas/shanyue/' },
    ],
    internalLinks: [
      { label: '查看闪跃官方 4 档套餐详细评测与 1× 倍率说明', href: '/articles/shanyue-four-official-plans-matrix/' },
      { label: '聚合规则集维护实战：AI 平台（OpenAI/Claude/Grok）统一入组', href: '/articles/perplexity-grok-notebooklm-rule-group/' },
      { label: '闪跃官方核实档案与授权直达链接（#11）', href: '/atlas/shanyue/' },
    ],
    faqs: [
      { q: '上面配置里写着 `include-all: true`，是不是需要我的配置文件里原本就有所有节点清单才能生效？', a: '是的！如果直接复制上面 `include-all: true` 的框架到你的客户端「脚本/YAML 覆写」功能里对已有的机场完整 YAML 订阅执行合并覆盖，它就会自动扫描已经下发进来的 `proxies` 节点按地区正则归类！如果你是用自己手写的从零开始的 `proxy-providers` 配置文件，则把 `include-all: true` 改成 `use: [MyAirportProvider]` 同样实现一秒自动抓取分组！' },
      { q: '如果我的日常用量大概在每月 100GB 左右且确定长用，选闪跃哪一档性价比最高？', a: '按照核心库锁定的官方 4 档数据对比：如果愿意先月付试用一个月验证环境匹配，直接开 **Flicker 月付 ¥24/150GB**（单 GB 仅 `¥0.160`，1× 倍率极宽裕）；一旦经过首月充分检验感到非常稳妥适合长期办公，追求更高年度优惠可以转入 **年付高配 ¥180/120GB/月**（合每月仅 ¥15，即单 GB 直接压进超低的 `¥0.125` 区间！）——这也是全年高频用户极具吸引力的透明选择。' },
    ],
  },
  {
    id: 'ART-197',
    slug: 'openai-sora-realtime-voice-udp-ports',
    title: 'ChatGPT 实时语音与视频流 (`LiveKit` / WebRTC) 所需 UDP 端口与代理 TUN 模式适配',
    summary: '很多用户打开 ChatGPT、Gemini Live 或各类多模态实时语音通话功能时遭遇极其拧巴的现象：打字聊天毫秒回复，可一点“蓝色小耳机/实时语音视频”就无限转圈报错 `Failed to connect`！深挖背后依托 **WebRTC + LiveKit UDP 媒体流** 的真实通信特征与客户端 TUN + Full-Cone UDP 打通技巧。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C6',
    hubPath: '/ai/',
    diagramId: 'DIAG-28',
    primaryKeyword: 'ChatGPT 语音连不上 UDP TUN',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'feiv'],
    sections: [
      {
        heading: '实时语音不像打字聊天走 HTTPS TCP：它背后跑着动态高端口 WebRTC UDP 流！',
        paragraphs: [
          '当你在 ChatGPT App 或网页端打字对话时，通信走的是老老实实走 TCP `443` 端口的标准 HTTPS 与 SSE。但当你一按下「实时语音对话（Realtime Voice Mode）」或开启实时视频流，为了确保说话声音延迟压到人耳无感的 200ms 以内且绝不因丢一帧语音引发整段对话回放阻塞，底层全面切入基于 **WebRTC** 与开源音视频引擎 **LiveKit**（常见域如 `*.livekit.cloud`、`turn.*.livekit.cloud` 与动态高端口 UDP 流 `50000–60000` / STUN `3478` / `443`）构建的实时交互通道！',
          '这就是绝大多数“能聊文字却绝不通实时语音”的元凶所在：**1. 如果电脑或手机上只开启了常规「系统代理（HTTP/SOCKS5 浏览器模式）」，绝大多数网页端浏览器和桌面端底层的 WebRTC C++ 音视频引擎会直接完全无视系统 HTTP 代理，试图从你本地家宽裸体直接冲向远端语音服务器导致被阻断超时（或者顺带泄露出你家真实公网 IP 地址！）；2. 即使你开启了 `TUN` 模式，如果机场订阅中对应的节点被错误设置了 `udp: false`、或者该节点自身禁用了远端高端口 UDP 转发，WebRTC ICE 打洞照样立刻熄火！**',
        ],
        bullets: [
          '必要前提一（端内全接管）：Desktop 端玩实时语音通话或连桌面 App 音频通话时，务必启动代理客户端的三层 **`TUN 模式`** 全面接管原生 UDP 与 TCP 数据包！',
          '必要前提二（节点必须支持 UDP）：检查节点参数明确写为 **`udp: true`** 且所选节点服务器实际允许向外界 `3478`、高随机 UDP 媒体端口及 `443 TURN/TLS` 畅通转发！',
        ],
      },
      {
        heading: '打通实时语音 LiveKit WebRTC 并防止直连泄漏的规则与配置示范（YAML）',
        paragraphs: [
          '除了打开 TUN 与确定节点 `udp: true` 外，别忘了把配套的 `livekit.cloud` 以及实时语音媒体辅助域名同步划进与主 AI 一致的地区出口分组，防止信令走美国节点、UDP 媒体流却掉回香港或直连造成两半失联！',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '确保 ChatGPT Realtime / LiveKit 语音流在 Mihomo TUN 下完全畅通的关键规则片段（YAML）',
          code: `tun:
  enable: true
  stack: mixed
  auto-route: true
  dns-hijack:
    - "any:53"

rules:
  # 确保 ChatGPT 实时语音与视频媒体信令引擎域名全部对齐到同一 AI 非香港稳妥组，绝不拆散分流！
  - DOMAIN-SUFFIX,livekit.cloud,AI-Region-Lock
  - DOMAIN-SUFFIX,openai.com,AI-Region-Lock
  - DOMAIN-SUFFIX,chatgpt.com,AI-Region-Lock
  - DOMAIN-SUFFIX,oaistatic.com,AI-Region-Lock
  - DOMAIN-SUFFIX,oaiusercontent.com,AI-Region-Lock`,
        },
      },
      {
        heading: '开启 `TUN` 且设 `udp: true` 依然连不上实时语音的两项隐蔽排查',
        paragraphs: [
          '偶尔全部参数明明全对，点一下语音还是转圈，往往是电脑本地安全隐私插件在“帮倒忙”。',
        ],
        bullets: [
          '排查浏览器反指纹隐私扩展（防 WebRTC 彻底被阉割）：如果你之前在 Chrome/Edge 装过“强行彻底禁用一切 WebRTC（Disable WebRTC completely）”的扩展插件，或者在隐私设置把 WebRTC 行为设为彻底不可用，浏览器连建连请求都不会发出！将其调回允许使用代理接口模式（`Default` 或 `Disable non-proxied UDP` 配合开启 TUN/TURN fallback）即可恢复。',
          '排查运营商/公司 Wi-Fi 封杀对外一切 UDP：如果正身处把所有出站 UDP 443/高端口统统封死的校园网/公司网关里，试着切换使用**基于标准 TCP 伪装承载 UDP 的节点隧道（如 VLESS-TCP / Trojan 专线，即用外层稳稳的 TCP 443 隧道封装里面的 WebRTC UDP 数据包穿越公司内网防火墙后再在机场出口还原发出）**——这也是为什么在受限公司里 VLESS/Trojan 跑 TUN 照样能通实时语音，而本身靠外层发 UDP 的 Hysteria 2 却可能连不上网的原理！',
        ],
      },
    ],
    references: [
      { title: 'WebRTC Official Architecture & ICE/STUN/TURN Relay Concepts', url: 'https://webrtc.org/getting-started/overview' },
      { title: 'LiveKit Real-Time Audio/Video Cloud Firewall & Ports Guide', url: 'https://docs.livekit.io/home/cloud/firewall/' },
    ],
    internalLinks: [
      { label: '浏览器 WebRTC mDNS 与真实公网 IP 防泄密安全设定权衡', href: '/articles/webrtc-mdns-ice-candidate-leak-check/' },
      { label: '同属 WebRTC 卡顿解决：Discord 语音一直卡在 RTC Connecting 修复', href: '/articles/discord-rtc-connecting-voice-udp/' },
      { label: '2027 AI 工具链、实时多模态与代理调度专科专栏', href: '/ai/' },
    ],
    faqs: [
      { q: '为什么我在 iPhone 手机上使用官方 ChatGPT App 的实时语音直接丝滑秒通，回到家在 Windows 电脑浏览器用同一个机场账号就卡在连不上语音？', a: '完美印证了“系统代理 vs TUN 接管差异”！iPhone 上的所有苹果版代理软件（Shadowrocket/Loon/Stash/Karing）在底层天然就是全三层 TUN 接管设备全部流量（只要节点有 `udp: true` 就全接住）；而你在 Windows 电脑往往只随手点了软件界面的「开启系统代理」没有打开「TUN 虚拟网卡模式」！电脑浏览器里的 WebRTC 媒体通道不听从系统 HTTP 代理，一开电脑客户端的 TUN 开关立刻就跟手机一样顺滑接通！' },
      { q: '用 VLESS 或 Trojan 专线（外层走 TCP 443）在隧道里转发里面的 WebRTC 语音 UDP 包，音质会不会变卡顿甚至大幅拖高延迟？', a: '在核心 20 家这种丢包率接近零的高质量商业物理专线上，外层走稳定 TCP 承载内部区区几十 kbps 的实时语音通话几乎毫无任何延迟感和卡顿感，并且相比直接使用外层裸 UDP 具备极强的反校园/公司网端口阻断穿墙穿透力！只有当外部链路出现极其严重的物理跨海高丢包时，TCP 承载 UDP 才可能会出现轻微重传拖沓（俗称 TCP-over-TCP 效应），而在稳定专网内完全可以放心用！' },
    ],
  },
  {
    id: 'ART-198',
    slug: 'gemini-aistudio-grpc-region-rules',
    title: 'Google Gemini / AI Studio 地区策略组写法：`googleapis.com` 与账号区属双重核对',
    summary: '不少用户明明把 `gemini.google.com` 加进了美国策略组，打开网页却依然显示“Gemini currently isn\'t supported in your country”或者 AI Studio 调用 `generativelanguage.googleapis.com` 报地区错误！彻底查明 Google 账号所属归属地记录与谷歌庞杂全域名生态 (`*.googleapis.com` / `proactivebackend-pa` / `gvt1`) 遗漏导致的混合地区拦截真相。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C6',
    hubPath: '/ai/',
    diagramId: 'DIAG-28',
    primaryKeyword: 'Gemini AI Studio 代理规则',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'feiv'],
    sections: [
      {
        heading: '只写一行 `gemini.google.com` 为什么一定会失败：谷歌生态的五重关联校检',
        paragraphs: [
          '相比结构相对简单的独立 SaaS 站，Google Gemini 与 Google AI Studio 深嵌在庞大的谷歌云服务网络中。当你打开浏览器进入 Gemini 或利用 API 调试 AI Studio 时，背后并发调用的不止表面那一个网址，还包含大量核心基础支撑域名：API 网关 **`generativelanguage.googleapis.com`**、前端数据通信 **`proactivebackend-pa.googleapis.com`**、身份认证 **`accounts.google.com`** 以及各类 `aistudio.google.com` / `alkalimakersuite-pa.clients6.google.com` 动态端点！',
          '更让许多用户困惑的隐藏判定规则在于：**第一，分流分裂报错**——假如你在主规则表里把 `google.com` 放到了香港，却单把 `gemini.google.com` 扔去新加坡，结果后端调用 `googleapis.com` 或者 `clients6.google.com` 拿着香港节点 IP 撞上去，系统立刻识别出跨地区非支持域直接掐死页面；**第二，谷歌账号自身的“常驻国家/地区归属（Terms of Service / Play 商店锁区绑定）”**——如果某个老号长期挂着香港原生记录或在谷歌隐私页明确被系统绑定为了未开放区域，哪怕你临时切一次美国出口，有时也依然被账户自身归属标签拒之门外！',
        ],
        bullets: [
          '同口一致性铁律：**必须将所有 Google AI 域名连同 `googleapis.com`、`gstatic.com` 及同一会话下的 `google.com` 核心登录态统统导流至同一可用支持区（推荐新加坡、日本、台湾或美国——严禁放进香港出口组！）**！',
          '排查账号自身地区标签：访问 Google 官方服务条款国家查看页（`policies.google.com/country-association-form`）确认账户并未被错误地死锁在香港或未覆盖区。',
        ],
      },
      {
        heading: '覆盖完整 Google Gemini / AI Studio / API 全家桶的无漏点规则模板（YAML）',
        paragraphs: [
          '切忌只加一个 `gemini.google.com`！把下方经过工程抓包整理出的全系列核心关联域与权威社区 `category-ai-!cn` 搭配起来，并整组指向一个稳健固定且不支持列表明确排除香港的专线节点组，AI Studio 网页控制台与本地 gRPC/REST API 立刻流畅起飞。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 中完整囊括 Gemini + AI Studio + gRPC 接口并屏蔽香港的规则片段（YAML）',
          code: `rules:
  # 确保全部 Gemini 网页版、AI Studio 与内部 Pa/Clients6 API 同走同一条合规支持区（如 US/JP/SG）
  - DOMAIN-SUFFIX,gemini.google.com,AI-Region-Lock
  - DOMAIN-SUFFIX,aistudio.google.com,AI-Region-Lock
  - DOMAIN-SUFFIX,makersuite.google.com,AI-Region-Lock
  - DOMAIN-SUFFIX,generativelanguage.googleapis.com,AI-Region-Lock
  - DOMAIN-SUFFIX,alkalimakersuite-pa.clients6.google.com,AI-Region-Lock
  - DOMAIN-SUFFIX,proactivebackend-pa.googleapis.com,AI-Region-Lock
  - DOMAIN-SUFFIX,deepmind.google,AI-Region-Lock
  # 强烈建议一并把通用谷歌主搜索与身份接口对齐或避免混用香港与支持区引起风控分叉！
  - DOMAIN-SUFFIX,googleapis.com,AI-Region-Lock`,
        },
      },
      {
        heading: '清理旧地区缓存 Cookie 恢复“莫名依然显示不支持”的两步操作',
        paragraphs: [
          '很多人明明把全部规则改成对的新加坡/美国节点，再一刷新网页居然还是报相同“您所在的国家不受支持”，其实往往只是网页前端还拽着刚才在香港节点留下的本地缓存。',
        ],
        bullets: [
          '关闭浏览器标签、彻底清掉当前打开的旧连接与站点 Cookie/LocalStorage，并进客户端控制台手动 Kick 踢掉 `google.com` 与 `googleapis.com` 上残留的活跃老香港连接（即前面讲的 Zashboard Close Filtered 技巧），然后新建一个无痕隐私窗口试连一次确认效果！',
          '调用 `generativelanguage.googleapis.com` 的 gRPC 长流 API（Python/JS SDK）：记得 Google AI SDK 底层支持 gRPC / HTTP/2 传输，确保使用的系统级 TUN 或者 HTTP CONNECT 代理完整支持标准 HTTP/2 与较长响应读取超时即可稳稳收包。',
        ],
      },
    ],
    references: [
      { title: 'Google AI Studio & Gemini API Official Developer Docs', url: 'https://ai.google.dev/gemini-api/docs' },
      { title: 'Google Gemini Apps Help Center', url: 'https://support.google.com/gemini/' },
    ],
    internalLinks: [
      { label: '配合了解全 AI 工具多规则组模板（Perplexity/Grok/NotebookLM）', href: '/articles/perplexity-grok-notebooklm-rule-group/' },
      { label: '如何利用 Zashboard 一键关闭特定网站残留老连接不用重开软件', href: '/articles/mihomo-external-ui-zashboard-hotkeys/' },
      { label: '闪跃官方 4 档套餐配原生解锁区域分流示范', href: '/articles/shanyue-native-ip-ai-streaming-rules/' },
    ],
    faqs: [
      { q: '为什么我在规则里加了上面那么多域名，连着 **新加坡** 节点访问 AI Studio 没问题，但切到某个欧洲节点有时候却弹窗让做年龄验证或者不能免费试用部分新模型？', a: '因为欧盟及英国地区针对 AI 生成应用实施了极其严格的 GDPR 与数字服务审核法规（要求额外的年龄认证或滞后部分试验性功能上线）；而全球兼容性最高、最新功能第一时间首发开通的地区始终是 **美国（US）**，其次是 **新加坡（SG）与日本（JP）**！平时固定把 Gemini / AI Studio 锁在美国或新加坡/日本最为省心流畅。' },
      { q: '把整个 `googleapis.com` 统统放进了专门的 AI 组里，会影响我平时用 Chrome 浏览器或安卓手机上的常规 Google 服务吗？', a: '不会受损且反而极其有益！`googleapis.com` 几乎全部用于托管谷歌各类服务前端静态组件与后台接口调用，让它统一跟随着你指定的洁净可靠区域（如日本/新加坡/美国）稳步出站，刚好完美解决了谷歌搜索、Google Maps 与 Gemini 之间因为互相调用组件跨地区导致的账号异常判断和图片加载慢的问题。唯一留意别把它划给会频繁抖动跳来跳去的低质量未知节点组即可。' },
    ],
  },
  {
    id: 'ART-199',
    slug: 'claude-strict-risk-single-exit-discipline',
    title: '降低 Claude 账号风控触发概率：固定单一国家策略组与禁用测速自动切线的配置法',
    summary: '很多开发者在配置了多地区智能自动切线后遭遇高价值 **Anthropic Claude** 账号突然“无故封禁”或反复被迫验证手机，却毫无头绪！全面复盘 Claude 极严苛的多维度异常登录风控特征，并立下三条铁一般的客户端“单点固定纪律”防封配置守则。',
    updatedAt: '2026-12-10',
    readingMinutes: 7,
    clusterId: 'C6',
    hubPath: '/ai/',
    diagramId: 'DIAG-28',
    primaryKeyword: 'Claude 防封号 固定出口',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'yinxingren'],
    sections: [
      {
        heading: '从风控系统视角看：为什么“自动挑最低延迟节点”恰恰在疯狂触发 Claude 警报',
        paragraphs: [
          '在所有主流大模型平台之中，Anthropic Claude 的合规风控引擎素来以极其敏感且封号后极难解封而闻名业界。它的核心防御并不单纯针对“你有没有通过商业数据中心访问”（无数企业云后端本身也跑在 AWS/GCP 上调用 Anthropic API），而高度看重两条异常特征曲线：**第一，“不可能的地理瞬移（Impossible Travel）”**；**第二，高度共用的高风险历史黑名单共享 IP 与频繁变动浏览器上下文！**',
          '回想一下许多新手配置代理时的常见习惯：把所有海外站点一股脑全放进一个包含几十台香港、台湾、新加坡、日本、英国和美国节点的自动选线 **`url-test` 大池子**里！今天上午 10:00 东京延迟低 3ms，Claude 收到你在东京的对话；中午 12:15 新加坡低 2ms，你的账号瞬间闪烁到了新加坡；晚上 20:00 自动容灾又跳去了伦敦或美西！在风控系统的安全日志看来，这枚 Session Token 每天跨洲瞬间移动五次且夹杂着大量其他陌生账号同 IP 暴力并发，几乎毫无疑问被标记为“账号遭大规模黑产盗号共享倒卖”而触发自动化机器封禁！',
        ],
        bullets: [
          '风控黄金纪律 1（**绝对严禁将 Claude 放入 `url-test` / `load-balance` 组！**）：必须专设一个 **`select` 手选固定策略组** 且只绑定 **1 个** 长期稳固、支持列表内的国家地区（优选固定美国、新加坡或日本稳定静态线）！',
          '风控黄金纪律 2（**严禁香港/未开放区触碰账号**）：哪怕只是用普通网页不经意打开过一次带有你登录 Cookie 的 `claude.ai` 却走在了不支持区域（如香港），极易直接在账号画像里记入高危跨区标记！',
          '风控黄金纪律 3（**配合浏览器独立工作区 Profile 隔离**）：长期主力账号只在一个专设 Chrome Profile 中登录使用，勿在同一浏览器上下文同时频繁注册小号测试或装满乱七八糟会修改请求头的插件！',
        ],
      },
      {
        heading: '专为保护 Claude/Anthropic 账号打造的绝对零漂移 Mihomo 配置规范（YAML）',
        paragraphs: [
          '参照下面三层防护：1. `select` 手选死锁固定单一节点；2. 将全套 `anthropic` 与 `claude` 关联基础设施域名精准排到最高匹配顺位（绝不可漏下 `anthropic.com` / `claude.ai` / `claudeusercontent.com`）；3. 搭配关闭自动断连切换或采用专线前置串联固定独享 IP。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 中严格锁定 Claude 单一固定非自动切换出口节点策略（YAML）',
          code: `proxy-groups:
  # 严格手选策略组 (select)，彻底禁止自动 url-test / fallback 在未确认下自行乱改出口！
  - name: "Claude-Fixed-Lock"
    type: select
    proxies:
      - "US-Pure-Landing-01"
      - "SG-Shanyue-Fixed-01"

rules:
  # 放在 rules 最顶部！确保全套 Claude 相关域及下载域百分之百锁进专属固定安全通道
  - DOMAIN-SUFFIX,claude.ai,Claude-Fixed-Lock
  - DOMAIN-SUFFIX,anthropic.com,Claude-Fixed-Lock
  - DOMAIN-SUFFIX,claudeusercontent.com,Claude-Fixed-Lock
  # 注意：如开启了手机端或第三方客户端接入，务必同步保证相应设备同样绑定完全一致国家！`,
        },
      },
      {
        heading: '除网络层外，高危触发账号异常的三大非网络操作避坑',
        paragraphs: [
          '哪怕网络用上了最昂贵的独享静态家宽 IP，以下三个使用习惯一样瞬间引爆封号危机。',
        ],
        bullets: [
          '多设备异步同时暴用同一消费版网页账号：切勿一边在家里电脑开着浏览器用日本线路发对话，一边同时把同一枚账号的网页 Cookie 抠出来放进另一个第三方共享聚合中转站或出差手机切着香港/美国 5G 并发刷屏——高并发网页非官方 API 抓包倒卖检测抓一个封一个！有自动化/IDE 开发需求建议老老实实使用官方认可按量计费的 Anthropic Console API 或规范渠道授权工具。',
          '注册时使用的邮箱域名及支付卡所属区尽量保持一致且自然：远离廉价批发的临时一次邮箱与风险虚拟预付卡，尽量保证帐单区属、日常使用常用静态地区三者高度对齐吻合。',
          '若需长期保护极高价值团队/重度个人号，最稳固投入方式是配合前面讲解过的 **`dialer-proxy` / `detour` + 独享低风控静态落地 IP** 形成真正物理独占出口，彻底与任何共享池划清界限！',
        ],
      },
    ],
    references: [
      { title: 'Anthropic Official Docs: Supported Countries & Regions for Claude', url: 'https://www.anthropic.com/supported-countries' },
      { title: 'Anthropic Usage Policy & Security Safeguards', url: 'https://www.anthropic.com/legal/aup' },
    ],
    internalLinks: [
      { label: '高阶物理防关联彻底隔离方案：sing-box detour 串联独享静态 IP', href: '/articles/sing-box-chain-landing-ai-static-ip/' },
      { label: '浏览器多 Profile 彻底隔离 Cookie 与独立端口实操', href: '/articles/browser-multi-profile-proxy-isolation/' },
      { label: '如果遇上 Cloudflare 1020 / 429 弹窗验证循环如何安全化解', href: '/articles/chatgpt-1020-429-cloudflare-loop/' },
    ],
    faqs: [
      { q: '为什么我在桌面已经按照上面的规则把 `claude.ai` 锁死在日本静态节点了，某天我的电脑升级规则后不小心用香港节点刷新了一次网页，账号会立刻秒封吗？', a: '绝大多数时候偶然单次不小心用不受支持的地区（比如香港）打开页面，系统首先直接给出“所在地区暂不提供服务”的拦截页或跳出风控保护校验要求重登，还不至于一次性直接注销账号；真正导致直接封号的大头是**在网页或账号刚通过认证后高频率跨越几大洲频繁闪烁变动 IP、或者所连节点恰好被风控列为极高并发滥用黑点**。发现走错区域时，立即关页面 -> 换回原本固定的安全单节点 -> 清一次当前浏览器站点本地缓存并耐心间隔一会儿重登即可稳妥度过。' },
      { q: '通过官方 API Key (`api.anthropic.com`) 在 Claude Code 或 Cline 里编程调接口，也会像网页版 `claude.ai` 那么容易因为节点原因被封吗？', a: '相对来说，官方 **Anthropic Console 付费 API (`api.anthropic.com`)** 对合规开发者的容忍度整体要高于免费/订阅制网页端不少（它本身就是给云端自动化程序和企业跨区服务器调用设计的）；**然而依然绝对忌讳从明显不支持的国家地区 IP（例如香港！）发起 API 调用，也绝不要用别人泄露共享出来的公共滥用池去跑 API**！依然建议保持稳定在固定美国/新加坡/日本正规可靠通道最为安全长久。' },
    ],
  },
  {
    id: 'ART-200',
    slug: 'perplexity-grok-notebooklm-rule-group',
    title: '聚合 AI 平台规则集模板：NotebookLM、Perplexity、Grok 与 Poe 统一出站维护',
    summary: '除了 GPT、Claude 与 Gemini，日常科研与开发还高频混用着 **NotebookLM**、**Perplexity**、**xAI Grok** 与 **Poe** 等一众现代主力工具。本篇整理并验证了一套轻量可维护的一体化全 AI 平台聚合规则分组模板，一处维护全部搞定。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C6',
    hubPath: '/ai/',
    diagramId: 'DIAG-28',
    primaryKeyword: 'Grok Perplexity 规则集',
    relatedBrandIds: ['shanyue', 'huanqiuti', 'feiv'],
    sections: [
      {
        heading: '零散手写十个独立分组不如统一维护“AI 专用合规池 + 高优二进制规则集”',
        paragraphs: [
          '当手头用顺手的 AI 工具从一两个增加到六七个（查实时文献首选 **Perplexity**、做长音频总结与播客依赖 **Google NotebookLM**、刷最新动态及推理看 **xAI Grok**、日常多模型切换找 **Poe**），如果在分流规则里手动隔三差五追加零碎的 `DOMAIN-SUFFIX`，不出半年就会漏掉某个新启用的静态文件域或 Auth 鉴权域名（典型如 `x.ai` 与 `grok.com` 的分离、`notebooklm.google.com` 依赖底层 Google API 验证域）。',
          '最优的长期维护架构应当结合两层：**外层基盘直接挂载社区每日自动追踪全网主流 AI 平台动态汇总而成的权威二进制规则集（如 MetaCubeX `category-ai-!cn.mrs` 或 sing-box `geosite-category-ai-!cn.srs`）**；**内层再在自家主配置补充十来行覆盖最新小众新兴工具及自身刚需工作区的个性化微调条目**，全部统一汇入同一个非香港、高稳定单一固定出口策略组 `AI-Global-Exit` 中！',
        ],
        bullets: [
          '统一指向共同合规区（避开香港是最大公约数）：Perplexity、Grok、NotebookLM 与 Poe 同属高度适配 **美国、新加坡或日本** 出口的服务，合进同一组几乎兼容 100% 功能且无需担心部分组件对特定地域拒载。',
          '区分核心流量消耗大户：NotebookLM 上传动辄上百页大型 PDF 文献或生成 Audio Overview 音频下载文件体积略大，但整体月占用依然远低于视频，正常 120–150GB 月付游刃有余；需留意不要把上传大文件错配进不限时的贵价备用路线！',
        ],
      },
      {
        heading: '融合二进制规则集与新兴 AI 工具清单的统一规范 YAML 规则组（YAML）',
        paragraphs: [
          '以下配置可以直接复用到支持 Mihomo `.mrs` 的任意桌面或软路由环境（sing-box 等价配置仅需改用 `.srs` 后缀对应链接），把当下常用主流前沿站点一网打尽。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '全 AI 家族（NotebookLM / Perplexity / Grok / Poe / GPT / Claude）统一汇聚分流组（YAML）',
          code: `rule-providers:
  ai-all-mrs:
    type: http
    behavior: domain
    format: mrs
    url: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/category-ai-!cn.mrs"
    path: ./ruleset/category-ai-!cn.mrs
    interval: 86400

rules:
  # 1. 手动高优先补齐最前沿或特定新兴细分域（先于通用列表匹配生效！）
  - DOMAIN-SUFFIX,notebooklm.google.com,AI-Global-Exit
  - DOMAIN-SUFFIX,notebooklm.google,AI-Global-Exit
  - DOMAIN-SUFFIX,perplexity.ai,AI-Global-Exit
  - DOMAIN-SUFFIX,grok.com,AI-Global-Exit
  - DOMAIN-SUFFIX,x.ai,AI-Global-Exit
  - DOMAIN-SUFFIX,poe.com,AI-Global-Exit
  # 2. 挂载自动更新的完整官方 AI 二进制规则集做全面托底覆盖
  - RULE-SET,ai-all-mrs,AI-Global-Exit`,
        },
      },
      {
        heading: '遇到某新上线 AI 站点仍报“地区限制”或页面空白的快速定位两步法',
        paragraphs: [
          '任何新 AI 产品发布头两周规则库未完全跟进时，学会自己十秒排雷比干等规则更新快得多。',
        ],
        bullets: [
          '打开客户端监控或浏览器按 `F12 -> Network` 刷新报错页，盯紧变红或者状态显示 `403` / 走去错误分流组（例如错走去了香港 `Main-Surfing` 或 `DIRECT`）的新增二级 API 域名（常类似 `api.newai.com` 或 `cdn.newai.io`）。',
          '顺手把新抓到的主域 `DOMAIN-SUFFIX` 写进上方手动高优先置顶条，重载配置并用 Zashboard 踢断旧连接即立刻恢复全效！',
        ],
      },
    ],
    references: [
      { title: 'MetaCubeX Rule-Sets: category-ai-!cn (Continuously Updated AI Domains)', url: 'https://github.com/MetaCubeX/meta-rules-dat' },
      { title: 'Google NotebookLM Official Help Center', url: 'https://support.google.com/notebooklm/' },
    ],
    internalLinks: [
      { label: '如何利用 GitHub Actions 自动编译同步属于自己的精细 .mrs/.srs 仓库', href: '/articles/github-actions-compile-mrs-srs-rules/' },
      { label: 'Google Gemini 与 AI Studio 全套 googleapis 规则补充', href: '/articles/gemini-aistudio-grpc-region-rules/' },
      { label: '为什么把国内科研检索工具与海外 AI 清晰隔离能兼顾速度', href: '/articles/academic-zotero-scholar-ieee-split-rules/' },
    ],
    faqs: [
      { q: '为什么明明用了上面提到的社区全网 `category-ai-!cn.mrs`，我在打开 Grok 的时候还是有时候发现加载不到图片或者提示错误？', a: '因为目前 **xAI Grok** 除了拥有独立的 `grok.com` 和 `x.ai` 站点外，它深度绑定了 X（原 Twitter）的登录体系、用户凭证验证及静态媒体加载（例如 `x.com` / `twitter.com` 与 `twimg.com`）！如果你把 `x.com` 留在了另一条香港默认线里、只把 `grok.com` 送去美西 `AI-Global-Exit`，跨站验证和部分内嵌媒体流就极容易发生地区错位！把 X 生态相关域同样指向稳定支持组即可完美契合。' },
      { q: '在 NotebookLM 上传一本几百兆的英文专业书做笔记生成时，会不会很耗费机场流量？', a: '上传 PDF 本身确实会按照真实文档大小消耗一次对应上行流量（注意部分机场计费同时记入上行+下行总和）；但是随后针对这本书进行几十轮对话探讨和阅读解析几乎全部只在纯文本级别跑几 KB 数据。只需选在 1× 透明倍率节点（如 #11 闪跃或 #1 环球梯常规路线）完全无压力，放心当作高效学习底座！' },
    ],
  },
  {
    id: 'ART-201',
    slug: 'cosign-sigstore-client-supply-chain',
    title: '开源代理客户端供应链验证指南：核对 GitHub Release SHA-256 与 Cosign 签名证明',
    summary: '安全底线教程！不要在网盘或陌生导购博客随手下个号称“绿色汉化修改版”的代理安装包就直接往系统服务与管理者权限里装！教你如何在正牌 GitHub Releases 核验压缩包的 **SHA-256 校验和** 及现代化 **Sigstore Cosign 无密钥数字签名**，确保装进电脑的二进制跟开发者源码编译出来的完全一致零投毒。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C6',
    hubPath: '/security/',
    diagramId: 'DIAG-05',
    primaryKeyword: '代理客户端 Cosign SHA256 验证',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '代理工具掌握全机最高网络与系统权限，绝不容忍“来路不明的二次打包”',
        paragraphs: [
          '想清楚一个极度严肃的安全事实：**代理客户端（特别是开启系统服务模式 Service Mode 与安装 Wintun TUN 驱动后）往往以 Windows `SYSTEM` 或 macOS/Linux `root` 最高系统特权运行在后台，并且它全天候吞吐着你全部网站、账号与个人数据的网络流量，还直接保存着你所有机场付费订阅的明文 Token！**',
          '一旦黑产在某个仿冒下载网站、百度网盘分享包或者不明 Telegram 群文件里往现成开源客户端安装包中悄悄加塞两行恶意远控木马、盗密劫持脚本或者窃取订阅上报后门——普通杀毒软件面对签名或冷门高权限打包常常沉默漏报。唯一能从数学和密码学底层确认手头文件干净无误的防线，就是只认准**原项目唯一官方 GitHub Releases 仓库**并亲手验证发布页公布的文件 **`SHA-256` 摘要** 与越来越普及的 **`Sigstore / Cosign` CI 构建出处签名证明**！',
        ],
        bullets: [
          '绝不图省事下“网盘加速包 / 汉化一键安装包”：哪怕真是某朋友好意帮你转存网盘躲慢速，下载落地后也必须回到 GitHub 原仓库发布页面亲手跑一遍 `SHA-256` 校验码核对完全吻合才可以双击安装！',
          '核查项目高星真实仓库 URL：防范同音字拼写仿冒仓库（Typosquatting，如多一个字母或替换横杠），核对创建年份、Commit 历史与主流开发社区一致互认链接。',
        ],
      },
      {
        heading: 'Windows / macOS / Linux 线下本地一键核对官方 `SHA-256` 与 `Cosign` 验证命令',
        paragraphs: [
          '检验一条官方发布的 `.exe` / `.dmg` / `.deb` / 核心二进制压缩包其实连十秒钟都用不到，Windows、Mac 和 Linux 全部原生自带哈希校验命令，无需装任何多余软件。',
        ],
        codeBlock: {
          lang: 'powershell',
          title: 'Windows PowerShell 与 macOS/Linux 核对开源包 SHA-256（及 Cosign 校验命令）',
          code: `# 1. Windows PowerShell 计算下载文件的本地真实 SHA-256 哈希，并与 GitHub Release 页面核对一字不差：
Get-FileHash -Path ".\\Clash.Verge_x64-setup.exe" -Algorithm SHA256

# 2. macOS / Linux 终端等价计算命令：
# sha256sum ./mihomo-linux-amd64.gz    (macOS 若无 sha256sum 可用 shasum -a 256)

# 3. 进阶：对于已集成 Sigstore Cosign 无密钥发布证明的项目（如 MetaCubeX 等支持验签产物）：
# cosign verify-blob --bundle ./release-file.sigstore.json ./release-file.zip`,
        },
      },
      {
        heading: '警惕两类“看似合法却实为钓鱼欺诈”的下载假象',
        paragraphs: [
          '除了常规核对哈希外，面对近年越来越狡猾的软件供应链投毒，再留意这两步能堵住最后破绽。',
        ],
        bullets: [
          '小心假冒开源仓库照抄 Readme 挂毒包：在 GitHub 自身站内搜索或谷歌搜到看似同名的仓库，先看清楚它的 `Owner` 账号（比如 `MetaCubeX/mihomo` vs 某个昨夜才注册的仿冒号）、Stars 数量、历史 Release 时间线以及是否在官方主流 Wiki 互相外链，绝不在 0 star 的高仿镜像 Fork 里直接下载二进制 Release！',
          '慎用带远程“自动暗中替换二进制升级”的不明第三方精简脚本：比如在软路由跑未知来历来源的 `curl | sh` 一键安装魔改版插件前，打开脚本源文本看清它到底从哪一个网址 `curl` 拉核心文件、有没有顺便塞未知后门服务或修改了 SSH 公钥。',
        ],
      },
    ],
    references: [
      { title: 'Sigstore Cosign Official Docs: Verifying Release Blobs & Artifacts', url: 'https://docs.sigstore.dev/cosign/verifying/verify/' },
      { title: 'Microsoft Docs: Get-FileHash Cryptographic Verification', url: 'https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/get-filehash' },
    ],
    internalLinks: [
      { label: '拆解搜索引擎广告前排“假 Clash 官网”的 5 大伪装破绽', href: '/articles/anti-hijack-fake-clash-seo-sites/' },
      { label: '万一不小心曾装过不明来源软件或漏出了订阅链接如何立即止损', href: '/articles/subscription-url-exposure-blast-radius/' },
      { label: '2027 AI 工具链与端到端客户端供应链安全专题', href: '/security/' },
    ],
    faqs: [
      { q: '为什么我在 GitHub Release 页面下好安装包之后，去用 Windows 右键属性“数字签名”看发现有些纯开源小客户端提示没有数字签名？是不是代表它有毒？', a: '完全不代表有毒！Windows 桌面商业代码签名证书（EV/OV Code Signing Certificate）每年需要向商业机构花费数百到上千美元购买且强绑定真实实体公司资质，许多纯公益、完全免费、甚至匿名开发维护的顶尖开源网络客户端（如诸多自由开源 GUI 分支）根本不会花钱买微软商业代码签名。正因它们没有传统商业签名，**自己核对官方 GitHub Release 发布的 `SHA-256` 校验值（确认跟 GitHub Actions 当次透明构建算出的哈希百分百一致）以及 `Sigstore Cosign` OIDC 构建证明才是真正唯一靠谱的安全查验办法！**' },
      { q: '假如某个开源项目的 SHA-256 哈希就在同一个 Release 页面的正文里或者同目录的 `checksums.txt` 文件里，难道攻击者篡改 Release 的时候不会把正文里的 SHA-256 也一起改了吗？', a: '你的思维非常敏锐！如果黑客直接盗取了作者账号强行进后台手动篡改上传替换了一个恶意文件再顺手改 `checksums.txt`，普通静态文本核对确实就失效了。这就是为什么如今最先进的开源项目引入了 **`Sigstore Cosign`（搭配 GitHub Actions `SLSA` Provenance 不可篡改构建证明）**：它用由 GitHub CI 编译服务器直接背书签发的加密凭据，数学锁定“这枚二进制确实是在哪年哪月由官方仓库哪一个具体源码 Commit 在透明公开的云端跑出来的，哪怕有人偷偷拿作者账号在本地私下编译一个文件传上去都伪造不出 CI 的 OIDC 证明”！' },
    ],
  },
  {
    id: 'ART-202',
    slug: 'anti-hijack-fake-clash-seo-sites',
    title: '搜索引擎搜「Clash 下载」前排为何常出现仿冒站？识别伪装域名的 5 个核心特征',
    summary: '安全必读防骗实录！无数新手习惯打开搜索引擎输入“Clash 下载”“Clash Verge 官网”，却发现排在最前几条全是花钱买广告或堆满 SEO 的高仿钓鱼克隆站，一下载就中了窃取助记词、劫持剪贴板或偷换机场配置木马。带你一眼戳穿钓鱼下载站的五大破绽特征。',
    updatedAt: '2026-12-10',
    readingMinutes: 6,
    clusterId: 'C6',
    hubPath: '/security/',
    diagramId: 'DIAG-05',
    primaryKeyword: '假 Clash 官网 辨别 防骗',
    relatedBrandIds: ['huanqiuti', 'shanyue'],
    sections: [
      {
        heading: '为什么越是在普通公开搜索引擎排前几的“中文官网”，越有可能是高危陷阱',
        paragraphs: [
          '正牌的开源代理核心与桌面前端开发团队（如 Clash Verge Rev、FlClash、Mihomo MetaCubeX、sing-box、v2rayN）绝大部分代码与安装包发布阵地集中在 **`github.com`** 或极少许极客文档主站，他们根本不会也从不去国内外搜索引擎重金购买竞价广告去推“中文官网一键极速高速下载站”！',
          '反观黑灰产团队正是精准抓住了“初学者连不上 GitHub、看不懂英文页面”的焦虑痛点：批量注册诸如 `clashverge-cn.com`、`clashforwindows-download.org`、`clash-meta-vip.top` 这类高度迷惑性的拼写近似域名，用精致的盗版 UI 复刻原项目宣传图，利用大量采集站群 SEO 或直接买搜索引擎置顶推广把链接塞进第一页！点击上面的“高速下载按钮”拉回来的并非原版，而是被精准插入了**数字货币钱包地址剪贴板替换木马、Chrome Cookie 窃密器或强制篡改跳转推广垃圾站点插件**的捆绑毒安装包！',
        ],
        bullets: [
          '第一破绽（商业后缀域名伪装）：原版开源作者基本不搞 `*-cn.com` / `*-download.com` / `*-hub.cc` 这类专供 SEO 导流域名；真正项目核心主页一律有清晰可溯源的官方 GitHub Repo 互链及正规 `.org` / `.app` / 官方项目文档后缀。',
          '第二破绽（找不到开源源代码仓库与历史 Release SHA-256）：真项目一定会给出公开可读的 GitHub 源码网址；钓鱼站要么把页面上所有 GitHub 图标链接都指向一个假的压缩包直链，要么干脆只留一个直连 OSS/网盘包链接！',
        ],
      },
      {
        heading: '防诈骗五点实地验明正身核查清单（Checklist）',
        paragraphs: [
          '不管是帮朋友找安装包，还是自己换新电脑重装软件，点击运行任何网络工具 `.exe` / `.dmg` / `.apk` 之前对照下方五条逐一核对，可挡住百分之百的钓鱼软件灾祸。',
        ],
        codeBlock: {
          lang: 'json',
          title: '快速甄别高仿钓鱼代理客户端下载站的 5 项核心安全特征对照清单（JSON）',
          code: `{
  "antiPhishingRules": [
    {
      "feature": "1. 域名与推广广告标记",
      "redFlag": "带有搜索引擎'广告/赞助'标识，或域名包含 -cn, -download, -vip, 拼写多减一字母"
    },
    {
      "feature": "2. 源码追溯路径",
      "redFlag": "网页不提供真实可跳往 github.com 原作者账号的源代码库连接，或跳转去空白/新建几天空壳号"
    },
    {
      "feature": "3. 安装包实际数字签名与哈希",
      "redFlag": "文件本地 Get-FileHash SHA256 与 GitHub 官方 Release 官方数值对不上！"
    },
    {
      "feature": "4. 安装过程与额外捆绑提示",
      "redFlag": "页面教你'必须先退出杀毒/加系统白名单，且弹窗带莫名高速下载器或引导另加不明客服微信'"
    },
    {
      "feature": "5. 已停更老项目仍在“推最新版”",
      "redFlag": "比如某站点号称推出所谓 'Clash for Windows 2027 最新中文官方维护版' — 原版早在 2023 年底永久删库归档!"
    }
  ]
}`,
        },
      },
      {
        heading: '连不上 GitHub 怎么安全无痛拿到干净的第一版开源安装包',
        paragraphs: [
          '最经典死锁莫过于：我电脑是新装的，正是为了连外网才去下软件，结果你跟我说真版只在 GitHub 上……其实这有极其安全纯净的破局姿势！',
        ],
        bullets: [
          '借手头已有手机先行核验传输：手机上早已安好了正规应用端（如 Shadowrocket / Karing / 合法工具），打开手机或直接连手机热点让电脑能正常打开真正的 **`https://github.com/clash-verge-rev/clash-verge-rev/releases`** 下载与核验 SHA-256（或者通过电脑先开一次极低门槛的合规终端代理或借手机传输安装包给电脑后**再紧接着在官方 Release 页核对其 SHA-256 哈希完全吻合**！）。',
          '绝对不要因为图一分钟懒去百度的第一个弹窗网站直接下载执行 `setup.exe`——一次中招换来的往往是整机账号失窃和重装系统一整天！',
        ],
      },
    ],
    references: [
      { title: 'CISA Security Tip: Avoiding Social Engineering and Phishing Attacks', url: 'https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks' },
      { title: 'GitHub Docs: About Verified Commits & Official Releases', url: 'https://docs.github.com/en/authentication/managing-commit-signature-verification' },
    ],
    internalLinks: [
      { label: '到手安装包如何跑 Get-FileHash / SHA-256 与 Cosign 验明真身', href: '/articles/cosign-sigstore-client-supply-chain/' },
      { label: '千万别去搜索早已归档停更的老版 CFW：2027 现代官方替代软件选型', href: '/articles/windows-flclash-vs-sparkle-vs-karing/' },
      { label: '客户端安全与供应链防护指南首页', href: '/security/' },
    ],
    faqs: [
      { q: '为什么我在谷歌或必应搜一个正经软件名字，有时看到连英文网站排第一个的也是高仿假网站？', a: '因为全球黑灰产同样极其精通在 Google Ads 投放极其昂贵的关键词竞价广告（Ad）以及滥用高权重被黑站点挂子目录！即便是老外平时搜开源工具，也普遍在第一屏前两条看到伪装得一模一样的 `Sponsored` 假地址——**用浏览器装一个开源广告屏蔽器或养成“永远绕过标注 Sponsor/广告 的首位搜索结果、看准官方 `github.com` 域名的链接再点”**，是最基本的现代化上网安全素养！' },
      { q: '如果万一之前真的从百度前排某个来历不明的假下载站下过并安装运行过客户端，光在控制面板卸载掉它安全吗？', a: '不够彻底！高度怀疑中毒后千万不能只做表面普通卸载，盗密木马与后门持久化任务往往早已悄悄注册进 Windows 任务计划、启动项与系统目录甚至已窃走了浏览器记住的密码和加密机场订阅！稳妥规范的做法是：**立即断开网络并利用另台安全设备重置全部机场订阅链接及所有敏感网站密码 -> 备份个人文档照片（不留可疑可执行程序） -> 彻底格式化系统盘并重装官方原版操作系统！**' },
    ],
  },
  {
    id: 'ART-203',
    slug: 'subscription-url-exposure-blast-radius',
    title: '订阅链接发到公开工单/截图/群聊后果有多严重？从 Token 重置到排查残余授权步骤',
    summary: '很多人以为“就发了一张终端日志截图”或“找网友帮忙改一下配置文件，顺手粘贴了订阅网址”无伤大雅——实则订阅链接里的长字符串就是可以直接无需密码绕过面板直接用走你全年流量套餐的万能凭据！详细剖析暴露爆炸半径并给出 3 分钟紧急止损清单。',
    updatedAt: '2026-12-10',
    readingMinutes: 5,
    clusterId: 'C6',
    hubPath: '/security/',
    diagramId: 'DIAG-15',
    primaryKeyword: '机场订阅泄露 怎么办',
    relatedBrandIds: ['huanqiuti', 'shanyue', 'yinxingren'],
    sections: [
      {
        heading: '订阅链接等于无密码免登直通车：一旦外流将引发哪三重连锁损害',
        paragraphs: [
          '每一家商业机场下发给你的订阅网址（形如 `https://domain.example/api/v1/client/subscribe?token=9f8a7b6c5d4e3f2a...`），之所以不要求每次客户端定时更新都弹出对话框让你输一遍登录邮箱与账户密码，靠的就是 URL 后面附带的那一长串高随机 **`token` 凭据**！',
          '这就意味着：**世界上任何一个人、或者自动扫网爬虫只要拿到了你这条完整订阅链接，就等价于直接拥有了在你名下提取你全部购买的节点 UUID/密码的完整权限——根本不需要知道你的账号密码和支付信息！** 一旦不慎贴进 GitHub 公开仓库、发入微信群/Telegram 群聊请求排错、贴入公开客服工单截图未打码、或者发给来路不明的在线网页转换器，立即产生三重危害：**第一，流量一夜被人白嫖或被拿去自动化爬虫瞬间清零；第二，无数陌生 IP 在全球各地拿着你的节点同时建连，直接触犯机场并发在线 IP 限制导致你的账号当场被封控停用；第三，少数包含面板管理快捷方式的链接若进一步被关联，账号安全性更受威胁！**',
        ],
        bullets: [
          '极易疏忽的三类“无意泄露口”：1. 终端调试截屏/复制 `config.yaml` 发到论坛提问却忘了把开头 `url:` 和里面单个节点中的 `uuid`/`password` 涂掉；2. 将完整配置文件随手推送到忘记设为 Private 的 GitHub/Gitee 代码仓库；3. 使用过不信任第三方在线“订阅转换网站”。',
        ],
      },
      {
        heading: '3 分钟紧急止损与安全脱敏排查四步标准化操作',
        paragraphs: [
          '一旦怀疑自己订阅链接或完整配置文本已经在互联网某处露过面（哪怕只是不小心发错群秒撤回，对方机器人也可能在毫秒级已经抓取备份走了！），**不要抱侥幸心理**，立刻按下面四步清零重铸。',
        ],
        codeBlock: {
          lang: 'text',
          title: '订阅泄露后的 3 分钟紧急止损及节点 UUID 重铸清理全流程 Checklist',
          code: `1. 【立刻斩断旧凭证】：登录你的机场官网面板首页/个人中心 -> 点击「重置订阅链接 / Reset Subscription URL」（注意部分面板会同时给你换发全新节点的后端 UUID/密码，使所有已经导出存在别人软件里的旧节点瞬间全部失效断线！）
2. 【核查并发与账单消耗】：刷新官网「流量明细 / 在线设备记录」，确认刚才是否有异常峰值消耗，并顺手修改机场登录账户密码与绑定独立安全邮箱。
3. 【全面更换本地端配置】：删除自己电脑和手机客户端里所有保存着老链接/老节点信息的配置文件，重新粘贴那一条刚刚重置生成出的全新安全链接并点击更新！
4. 【清理源头残余暴露】：若因误传 GitHub 公开仓库造成，光用新 Commit 删除文件不够（Git 历史里永远能看回去！），重置机场订阅本身比绞尽脑汁洗 Git 历史更干脆彻底！`,
        },
      },
      {
        heading: '向网友或社区大佬发日志提问前的脱敏规范习惯',
        paragraphs: [
          '遇到问题往公开技术群、GitHub Issues 贴配置求教前，练成条件反射式的“脱敏三查”。',
        ],
        bullets: [
          '绝不贴原始完整下载下来的机场 YAML 文件！只挑出你想问的 `dns:` 与 `rules:` 那三十行纯逻辑代码贴出来；若必须核对某个节点语法，把其中的 `server`、`uuid`、`password`、`public-key` 与 `token` 全部人工手动替换为 `example.invalid` 或 `0000...`！',
          '记住 `GitHub Secret Scanning` 虽然会提醒极少数大云商令牌，**但绝不会替你拦住普通机场的 `subscribe?token=`！** 任何存放配置备份的云盘或 Git 仓库一律死守最高隐私隔离权限并采用强口令加密存储。',
        ],
      },
    ],
    references: [
      { title: 'OWASP Secrets Management Cheat Sheet (Token Rotation & Revocation)', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html' },
      { title: 'GitHub Docs: Removing Sensitive Data from a Repository', url: 'https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository' },
    ],
    internalLinks: [
      { label: '改用本地离线部署 Docker Subconverter + Sub-Store 远离野鸡转换站', href: '/articles/subconverter-local-docker-safe-template/' },
      { label: '外部控制端口安全：为什么不能把带节点的 API 接口开给外网', href: '/articles/mihomo-secret-api-localhost-binding/' },
      { label: '账号安全、邮件别名与支付隐私边界卫生清单', href: '/articles/privacy-email-alias-payment-hygiene/' },
    ],
    faqs: [
      { q: '为什么有时候我在面板点击了一次“重置订阅链接”，但以前我已经把旧节点手动复制粘贴进别人手机的小火箭了，别人还能连着吗？', a: '这取决于具体机场面板实现（常见现代面板如 Xboard / V2Board 等的设计架构）：正常严谨的面板在执行“重置订阅信息（Reset Token & UUID）”时，不仅会变更 URL 末尾的 `token`（使旧链接再也拉不出新列表），**同时也会直接重新随机生成你账户下绑定的连接 `UUID / Password` 并在数十秒后下发同步到所有边缘节点踢下线旧身份**！只有极少数极其老旧简陋系统只改订阅 URL token 而没重置节点密码——如果遇到流量依然在奇怪消耗，发工单要求后端核对刷新底层凭证是最妥当的方式。' },
      { q: '朋友来我家里做客，用我手机拍了我屏幕上的节点二维码扫进他手机，他回家之后就一直能白用我的核心机场了吗？', a: '是的！小火箭/Clash 里“分享节点二维码/复制节点链接”生成出来的配置里面就实打实包含着你那个节点的服务器地址与你的身份 `UUID/Password`！只要不重置，无论他在地球哪个角落都能一直用你的账号连网（同时还会让你的机场并发 IP 计数多出 1 个随时有风控封禁隐患！）。借网给客人最好的办法是直接让他连家里访客或副 Wi-Fi（走你软路由下限流规则），或者帮朋友介绍自己花十几元买份干净的月付包独立使用，绝对不互相乱分享账号订阅或二维码。' },
    ],
  },
];
