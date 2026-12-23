/* 數據文件 —— projects 由 scripts/update-projects.mjs 自動掃描 GitHub 更新，唔好手改清單；已有項目嘅六語描述會保留 */
const USER = "alanchan-io";
const G = "https://github.com/" + USER;
const DL = (repo, tag, file) => G + "/" + repo + "/releases/download/" + tag + "/" + file;
const ZIP = (repo, branch) => G + "/" + repo + "/archive/refs/heads/" + (branch || "main") + ".zip";
const LANGS = [
  {
    "code": "zh-CN",
    "label": "简体中文"
  },
  {
    "code": "zh-TW",
    "label": "繁體中文"
  },
  {
    "code": "ja",
    "label": "日本語"
  },
  {
    "code": "en",
    "label": "English"
  },
  {
    "code": "ko",
    "label": "한국어"
  },
  {
    "code": "es",
    "label": "Español"
  }
];
const UI = {
  "zh-CN": {
    "home": "首页",
    "scrollHint": "向下滑动查看",
    "marquee": "欢迎来到作品集 · 自动化工厂 · 本地工具 · 开源项目 · ",
    "statProjects": "项目",
    "statLangs": "语言",
    "statRepos": "GitHub 仓库",
    "projects": "项目",
    "articles": "文章",
    "about": "关于",
    "hello": "欢迎来到",
    "sectionProjects": "项目",
    "projectsNote": "开源项目。点击「查看详情」可以看到完整介绍与下载方式。",
    "sectionArticles": "文章",
    "articlesNote": "发布的文章与笔记，点击标题查看完整内容。",
    "sectionAbout": "关于",
    "viewDetail": "查看详情",
    "download": "下载",
    "githubView": "在 GitHub 查看",
    "backHome": "返回首页",
    "backProjects": "← 返回项目列表",
    "backArticles": "← 返回文章列表",
    "notFoundProject": "找不到这个项目",
    "notFoundProjectDesc": "请从首页项目列表重新进入。",
    "notFoundArticle": "找不到这篇文章",
    "copyright": "版权所有",
    "repoLabel": "GitHub 仓库：",
    "versionLabel": "版本：",
    "fileLabel": "文件：",
    "downloadLabel": "下载地址：",
    "noRelease": "该项目没有发布安装包，下载为源码压缩包。",
    "searchPlaceholder": "搜索文章关键字…",
    "filterAll": "全部",
    "filterTopic": "主题",
    "filterTime": "时间",
    "sortNewest": "最新优先",
    "sortOldest": "最早优先",
    "noResult": "没有找到符合条件的文章",
    "catNotes": "随笔",
    "catTutorial": "教程",
    "entryProjectsDesc": "浏览开源项目与下载",
    "entryArticlesDesc": "阅读文章与笔记",
    "entryAboutDesc": "了解这个网站与作者"
  },
  "zh-TW": {
    "home": "首頁",
    "scrollHint": "向下滑動查看",
    "marquee": "歡迎來到作品集 · 自動化工廠 · 本機工具 · 開源專案 · ",
    "statProjects": "專案",
    "statLangs": "語言",
    "statRepos": "GitHub 儲存庫",
    "projects": "專案",
    "articles": "文章",
    "about": "關於",
    "hello": "歡迎來到",
    "sectionProjects": "專案",
    "projectsNote": "開源專案。點擊「查看詳情」可以看到完整介紹與下載方式。",
    "sectionArticles": "文章",
    "articlesNote": "發表的文章與筆記，點擊標題查看完整內容。",
    "sectionAbout": "關於",
    "viewDetail": "查看詳情",
    "download": "下載",
    "githubView": "在 GitHub 查看",
    "backHome": "返回首頁",
    "backProjects": "← 返回專案列表",
    "backArticles": "← 返回文章列表",
    "notFoundProject": "找不到這個專案",
    "notFoundProjectDesc": "請從首頁專案列表重新進入。",
    "notFoundArticle": "找不到這篇文章",
    "copyright": "版權所有",
    "repoLabel": "GitHub 儲存庫：",
    "versionLabel": "版本：",
    "fileLabel": "檔案：",
    "downloadLabel": "下載位址：",
    "noRelease": "該專案沒有發布安裝包，下載為原始碼壓縮檔。",
    "searchPlaceholder": "搜尋文章關鍵字…",
    "filterAll": "全部",
    "filterTopic": "主題",
    "filterTime": "時間",
    "sortNewest": "最新優先",
    "sortOldest": "最早優先",
    "noResult": "找不到符合條件的文章",
    "catNotes": "隨筆",
    "catTutorial": "教學",
    "entryProjectsDesc": "瀏覽開源專案與下載",
    "entryArticlesDesc": "閱讀文章與筆記",
    "entryAboutDesc": "瞭解這個網站與作者"
  },
  "ja": {
    "home": "ホーム",
    "scrollHint": "スクロールして見る",
    "marquee": "ポートフォリオへようこそ · 自動化工場 · ローカルツール · オープンソース · ",
    "statProjects": "プロジェクト",
    "statLangs": "言語",
    "statRepos": "GitHub リポジトリ",
    "projects": "プロジェクト",
    "articles": "記事",
    "about": "概要",
    "hello": "ようこそ",
    "sectionProjects": "プロジェクト",
    "projectsNote": "オープンソースプロジェクトです。「詳細を見る」をクリックすると、完全な紹介とダウンロード方法が表示されます。",
    "sectionArticles": "記事",
    "articlesNote": "書いた記事とメモです。タイトルをクリックすると全文が読めます。",
    "sectionAbout": "紹介",
    "viewDetail": "詳細を見る",
    "download": "ダウンロード",
    "githubView": "GitHub で見る",
    "backHome": "ホームに戻る",
    "backProjects": "← プロジェクト一覧に戻る",
    "backArticles": "← 記事一覧に戻る",
    "notFoundProject": "プロジェクトが見つかりません",
    "notFoundProjectDesc": "ホームのプロジェクト一覧から再度お進みください。",
    "notFoundArticle": "記事が見つかりません",
    "copyright": "無断転載を禁じます",
    "repoLabel": "GitHub リポジトリ：",
    "versionLabel": "バージョン：",
    "fileLabel": "ファイル：",
    "downloadLabel": "ダウンロード URL：",
    "noRelease": "インストーラーは公開されていないため、ダウンロードはソースの ZIP です。",
    "searchPlaceholder": "記事をキーワードで検索…",
    "filterAll": "すべて",
    "filterTopic": "テーマ",
    "filterTime": "日付",
    "sortNewest": "新しい順",
    "sortOldest": "古い順",
    "noResult": "条件に一致する記事がありません",
    "catNotes": "メモ",
    "catTutorial": "チュートリアル",
    "entryProjectsDesc": "オープンソースとダウンロード",
    "entryArticlesDesc": "記事とメモを読む",
    "entryAboutDesc": "サイトと作者について"
  },
  "en": {
    "home": "Home",
    "scrollHint": "Scroll to explore",
    "marquee": "WELCOME TO THE PORTFOLIO · AUTOMATION · LOCAL TOOLS · OPEN SOURCE · ",
    "statProjects": "Projects",
    "statLangs": "Languages",
    "statRepos": "GitHub repos",
    "projects": "Projects",
    "articles": "Articles",
    "about": "About",
    "hello": "Welcome to",
    "sectionProjects": "Projects",
    "projectsNote": "My open-source projects. Click \"View details\" for the full description and download options.",
    "sectionArticles": "Articles",
    "articlesNote": "Published articles and notes. Click a title to read the full text.",
    "sectionAbout": "About",
    "viewDetail": "View details",
    "download": "Download",
    "githubView": "View on GitHub",
    "backHome": "Back to home",
    "backProjects": "← Back to projects",
    "backArticles": "← Back to articles",
    "notFoundProject": "Project not found",
    "notFoundProjectDesc": "Please go back to the project list on the home page.",
    "notFoundArticle": "Article not found",
    "copyright": "All rights reserved",
    "repoLabel": "GitHub repository:",
    "versionLabel": "Version:",
    "fileLabel": "File:",
    "downloadLabel": "Download URL:",
    "noRelease": "No installer is published; the download is a source ZIP.",
    "searchPlaceholder": "Search articles by keyword…",
    "filterAll": "All",
    "filterTopic": "Topic",
    "filterTime": "Time",
    "sortNewest": "Newest first",
    "sortOldest": "Oldest first",
    "noResult": "No articles match your filters",
    "catNotes": "Notes",
    "catTutorial": "Tutorial",
    "entryProjectsDesc": "Browse open-source projects",
    "entryArticlesDesc": "Read articles and notes",
    "entryAboutDesc": "Learn about the site"
  },
  "ko": {
    "home": "홈",
    "scrollHint": "스크롤하여 보기",
    "marquee": "포트폴리오에 오신 것을 환영합니다 · 자동화 공장 · 로컬 도구 · 오픈 소스 · ",
    "statProjects": "프로젝트",
    "statLangs": "언어",
    "statRepos": "GitHub 저장소",
    "projects": "프로젝트",
    "articles": "글",
    "about": "소개",
    "hello": "환영합니다",
    "sectionProjects": "프로젝트",
    "projectsNote": "오픈 소스 프로젝트입니다. '자세히 보기'를 클릭하면 전체 소개와 다운로드 방법을 볼 수 있습니다.",
    "sectionArticles": "글",
    "articlesNote": "작성한 글과 메모입니다. 제목을 클릭하면 전체 내용을 읽을 수 있습니다.",
    "sectionAbout": "저에 대해",
    "viewDetail": "자세히 보기",
    "download": "다운로드",
    "githubView": "GitHub에서 보기",
    "backHome": "홈으로",
    "backProjects": "← 프로젝트 목록으로",
    "backArticles": "← 글 목록으로",
    "notFoundProject": "프로젝트를 찾을 수 없습니다",
    "notFoundProjectDesc": "홈의 프로젝트 목록에서 다시 들어주세요.",
    "notFoundArticle": "글을 찾을 수 없습니다",
    "copyright": "판권 소유",
    "repoLabel": "GitHub 저장소:",
    "versionLabel": "버전:",
    "fileLabel": "파일:",
    "downloadLabel": "다운로드 주소:",
    "noRelease": "설치 프로그램이 없어 소스 ZIP을 다운로드합니다.",
    "searchPlaceholder": "글 제목·내용 검색…",
    "filterAll": "전체",
    "filterTopic": "주제",
    "filterTime": "날짜",
    "sortNewest": "최신순",
    "sortOldest": "오래된순",
    "noResult": "조건에 맞는 글이 없습니다",
    "catNotes": "노트",
    "catTutorial": "튜토리얼",
    "entryProjectsDesc": "오픈 소스 프로젝트 보기",
    "entryArticlesDesc": "글과 메모 읽기",
    "entryAboutDesc": "사이트와 작성자 소개"
  },
  "es": {
    "home": "Inicio",
    "scrollHint": "Desliza para explorar",
    "marquee": "BIENVENIDO AL PORTAFOLIO · AUTOMATIZACIÓN · HERRAMIENTAS LOCALES · CÓDIGO ABIERTO · ",
    "statProjects": "Proyectos",
    "statLangs": "Idiomas",
    "statRepos": "Repositorios de GitHub",
    "projects": "Proyectos",
    "articles": "Artículos",
    "about": "Acerca de",
    "hello": "Bienvenido a",
    "sectionProjects": "Proyectos",
    "projectsNote": "Mis proyectos de código abierto. Haz clic en «Ver detalles» para ver la descripción completa y las opciones de descarga.",
    "sectionArticles": "Artículos",
    "articlesNote": "Artículos y notas publicados. Haz clic en un título para leer el texto completo.",
    "sectionAbout": "Acerca de",
    "viewDetail": "Ver detalles",
    "download": "Descargar",
    "githubView": "Ver en GitHub",
    "backHome": "Volver al inicio",
    "backProjects": "← Volver a proyectos",
    "backArticles": "← Volver a artículos",
    "notFoundProject": "Proyecto no encontrado",
    "notFoundProjectDesc": "Vuelve a la lista de proyectos en el inicio.",
    "notFoundArticle": "Artículo no encontrado",
    "copyright": "Todos los derechos reservados",
    "repoLabel": "Repositorio de GitHub:",
    "versionLabel": "Versión:",
    "fileLabel": "Archivo:",
    "downloadLabel": "URL de descarga:",
    "noRelease": "No hay instalador publicado; la descarga es un ZIP con el código fuente.",
    "searchPlaceholder": "Buscar artículos por palabra clave…",
    "filterAll": "Todos",
    "filterTopic": "Tema",
    "filterTime": "Fecha",
    "sortNewest": "Más recientes",
    "sortOldest": "Más antiguos",
    "noResult": "No hay artículos que coincidan",
    "catNotes": "Notas",
    "catTutorial": "Tutorial",
    "entryProjectsDesc": "Explora proyectos de código abierto",
    "entryArticlesDesc": "Lee artículos y notas",
    "entryAboutDesc": "Conoce el sitio"
  }
};
const SITE = {
  "siteName": {
    "zh-CN": "作品集",
    "zh-TW": "作品集",
    "ja": "ポートフォリオ",
    "en": "Portfolio",
    "ko": "포트폴리오",
    "es": "Portafolio"
  },
  "heroBio": {
    "zh-CN": "欢迎来到个人网站。这里展示项目，也记录学到的东西。",
    "zh-TW": "歡迎來到個人網站。這裡展示專案，也記錄學到的東西。",
    "ja": "個人サイトへようこそ。プロジェクトを作り、学んだことを書いています。",
    "en": "Welcome to this personal site. Projects and notes about what has been learned.",
    "ko": "개인 웹사이트에 오신 것을 환영합니다. 프로젝트를 만들고 배운 것을 글로 씁니다.",
    "es": "Bienvenido al sitio personal. Proyectos y notas sobre lo que se aprende."
  },
  "about": {
    "zh-CN": "喜欢做实用项目、并通过写作分享知识的开发者。所有项目开源在 GitHub 上。",
    "zh-TW": "喜歡做實用專案、並透過寫作分享知識的開發者。所有專案開源在 GitHub 上。",
    "ja": "実用的なプロジェクトを作り、執筆を通じて知識を共有するのが好きな開発者です。すべてのプロジェクトは GitHub で公開しています。",
    "en": "A developer who enjoys building useful projects and sharing knowledge through writing. All projects are open source on GitHub.",
    "ko": "실용적인 프로젝트를 만들고 글을 통해 지식을 공유하는 것을 좋아하는 개발자입니다. 모든 프로젝트는 GitHub에 오픈 소스로 공개되어 있습니다.",
    "es": "Un desarrollador al que le encanta crear proyectos útiles y compartir conocimientos escribiendo. Todos los proyectos son de código abierto en GitHub."
  }
};
const DATA = {
  "heroName": "Alan Chan",
  "socials": [
    {
      "label": "GitHub",
      "url": "https://github.com/alanchan-io"
    }
  ],
  "projects": [
    {
      "repo": "axima-agent-flux",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-agent-flux",
          "desc": "可验证的零模型上下文压缩 — Compact-Bench 官方数据默认配置下实测 63.1% 细节保留（5888/9330，可复现）",
          "tags": [
            "HTML"
          ]
        },
        "zh-TW": {
          "title": "axima-agent-flux",
          "desc": "可驗證的零模型脈絡壓縮 — Compact-Bench 官方數據默認配置下實測 63.1% 細節保留（5888/9330，可復現）",
          "tags": [
            "HTML"
          ]
        },
        "ja": {
          "title": "axima-agent-flux",
          "desc": "検証可能なゼロモデル・コンテキスト圧縮 — Compact-Bench 公式データのデフォルト設定で実測 63.1% の詳細を保持（5888/9330、再現可能）",
          "tags": [
            "HTML"
          ]
        },
        "en": {
          "title": "axima-agent-flux",
          "desc": "Verifiable zero-model context compression — 63.1% detail retention on Compact-Bench under default config (measured 5888/9330, reproducible)",
          "tags": [
            "HTML"
          ]
        },
        "ko": {
          "title": "axima-agent-flux",
          "desc": "검증 가능한 제로 모델 컨텍스트 압축 — Compact-Bench 공식 데이터 기본 설정에서 세부 정보 63.1% 유지 실측 (5888/9330, 재현 가능)",
          "tags": [
            "HTML"
          ]
        },
        "es": {
          "title": "axima-agent-flux",
          "desc": "Compresión de contexto sin modelo verificable — 63.1% de retención de detalles en Compact-Bench con la configuración predeterminada (medido 5888/9330, reproducible)",
          "tags": [
            "HTML"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-agent-flux",
      "detail": "detail.html?id=axima-agent-flux",
      "download": "https://github.com/axima-io/axima-agent-flux/archive/refs/heads/main.zip"
    },
    {
      "repo": "Axima",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "Axima",
          "desc": "Axima 系列综合入口 — 可验证上下文压缩技术栈与 Agent 生态 / Umbrella repo for the Axima verifiable compression stack",
          "tags": [
            "Tool"
          ]
        },
        "zh-TW": {
          "title": "Axima",
          "desc": "Axima 系列綜合入口 — 可驗證上下文壓縮技術棧與 Agent 生態",
          "tags": [
            "Tool"
          ]
        },
        "ja": {
          "title": "Axima",
          "desc": "Axima シリーズの総合入口 — 検証可能なコンテキスト圧縮技術スタックと Agent エコシステム",
          "tags": [
            "Tool"
          ]
        },
        "en": {
          "title": "Axima",
          "desc": "Axima 系列综合入口 — 可验证上下文压缩技术栈与 Agent 生态 / Umbrella repo for the Axima verifiable compression stack",
          "tags": [
            "Tool"
          ]
        },
        "ko": {
          "title": "Axima",
          "desc": "Axima 시리즈 종합 입구 — 검증 가능한 컨텍스트 압축 기술 스택과 Agent 생태계",
          "tags": [
            "Tool"
          ]
        },
        "es": {
          "title": "Axima",
          "desc": "Entrada general de la serie Axima — pila de compresión de contexto verificable y ecosistema de agentes",
          "tags": [
            "Tool"
          ]
        }
      },
      "github": "https://github.com/axima-io/Axima",
      "detail": "detail.html?id=Axima",
      "download": "https://github.com/axima-io/Axima/archive/refs/heads/main.zip"
    },
    {
      "repo": "Axima-Agent",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "Axima-Agent",
          "desc": "Axima AI agent 核心模块",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "Axima-Agent",
          "desc": "Axima AI agent 核心模組",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "Axima-Agent",
          "desc": "Axima AI エージェントのコアモジュール",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "Axima-Agent",
          "desc": "Axima-Agent",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "Axima-Agent",
          "desc": "Axima AI 에이전트 핵심 모듈",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "Axima-Agent",
          "desc": "Módulo principal del agente de IA de Axima",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/Axima-Agent",
      "detail": "detail.html?id=Axima-Agent",
      "download": "https://github.com/axima-io/Axima-Agent/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-rt-texture-atlas",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-texture-atlas",
          "desc": "RGBA8 纹理图集：shelf 打包、CPU mip 链和手动 4-tap 双线性 WGSL 采样（零依赖 JS + WGSL）。",
          "tags": [
            "JavaScript"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-texture-atlas",
          "desc": "RGBA8 紋理圖集：shelf 打包、CPU mip 鏈同手動 4-tap 雙線性 WGSL 採樣（零依賴 JS + WGSL）。",
          "tags": [
            "JavaScript"
          ]
        },
        "ja": {
          "title": "axima-rt-texture-atlas",
          "desc": "RGBA8 テクスチャアトラス：shelf パッキング、CPU mip チェーン、手動 4-tap バイリニア WGSL サンプリング（依存なし JS + WGSL）。",
          "tags": [
            "JavaScript"
          ]
        },
        "en": {
          "title": "axima-rt-texture-atlas",
          "desc": "RGBA8 shelf-packing texture atlas with CPU mip chain + manual 4-tap bilinear WGSL sampling (zero-dep JS + WGSL).",
          "tags": [
            "JavaScript"
          ]
        },
        "ko": {
          "title": "axima-rt-texture-atlas",
          "desc": "RGBA8 텍스처 아틀라스: shelf 패킹, CPU mip 체인, 수동 4-tap 바이리니어 WGSL 샘플링 (의존성 없는 JS + WGSL).",
          "tags": [
            "JavaScript"
          ]
        },
        "es": {
          "title": "axima-rt-texture-atlas",
          "desc": "Atlas de texturas RGBA8: empaquetado shelf, cadena mip en CPU y muestreo WGSL bilineal manual de 4 taps (JS + WGSL sin dependencias).",
          "tags": [
            "JavaScript"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-rt-texture-atlas",
      "detail": "detail.html?id=axima-rt-texture-atlas",
      "download": "https://github.com/axima-io/axima-rt-texture-atlas/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-rt-temporal-reprojection",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-temporal-reprojection",
          "desc": "PrismRT M18：渐进路径追踪的时间重投影（历史 UBO、世界坐标重投影、深度拒绝、启发式混合，WGSL + JS）。",
          "tags": [
            "JavaScript"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-temporal-reprojection",
          "desc": "PrismRT M18：漸進路徑追蹤嘅時間重投影（歷史 UBO、世界座標重投影、深度拒絕、啟發式混合，WGSL + JS）。",
          "tags": [
            "JavaScript"
          ]
        },
        "ja": {
          "title": "axima-rt-temporal-reprojection",
          "desc": "PrismRT M18：プログレッシブ・パストレーシングの時間的再投影（履歴 UBO、ワールド座標再投影、深度棄却、ヒューリスティック合成、WGSL + JS）。",
          "tags": [
            "JavaScript"
          ]
        },
        "en": {
          "title": "axima-rt-temporal-reprojection",
          "desc": "PrismRT M18: temporal reprojection for progressive path tracing (history UBO, world-pos reprojection, depth rejection, heuristic blend, WGSL + JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "ko": {
          "title": "axima-rt-temporal-reprojection",
          "desc": "PrismRT M18: 프로그레시브 패스 트레이싱의 시간적 재투영 (히스토리 UBO, 월드 좌표 재투영, 깊이 거부, 휴리스틱 블렌드, WGSL + JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "es": {
          "title": "axima-rt-temporal-reprojection",
          "desc": "PrismRT M18: reproyección temporal para trazado de caminos progresivo (UBO de historial, reproyección en coordenadas del mundo, rechazo por profundidad, mezcla heurística, WGSL + JS).",
          "tags": [
            "JavaScript"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-rt-temporal-reprojection",
      "detail": "detail.html?id=axima-rt-temporal-reprojection",
      "download": "https://github.com/axima-io/axima-rt-temporal-reprojection/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-rt-single-file-bundler",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-single-file-bundler",
          "desc": "WebGPU ES 模块应用的零依赖单文件打包器：import 图拓扑排序、WGSL 内嵌、独立 HTML 输出。",
          "tags": [
            "JavaScript"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-single-file-bundler",
          "desc": "WebGPU ES 模組應用嘅零依賴單檔打包器：import 圖拓撲排序、WGSL 內嵌、獨立 HTML 輸出。",
          "tags": [
            "JavaScript"
          ]
        },
        "ja": {
          "title": "axima-rt-single-file-bundler",
          "desc": "WebGPU ES モジュールアプリ向け依存なし単一ファイルバンドラ：import グラフのトポロジカルソート、WGSL インライン化、単体 HTML 出力。",
          "tags": [
            "JavaScript"
          ]
        },
        "en": {
          "title": "axima-rt-single-file-bundler",
          "desc": "Zero-dependency single-file bundler for WebGPU ES module apps: import graph topo sort, WGSL inlining, standalone HTML, --html general packing.",
          "tags": [
            "JavaScript"
          ]
        },
        "ko": {
          "title": "axima-rt-single-file-bundler",
          "desc": "WebGPU ES 모듈 앱용 의존성 없는 단일 파일 번들러: import 그래프 위상 정렬, WGSL 인라인, 독립 HTML 출력.",
          "tags": [
            "JavaScript"
          ]
        },
        "es": {
          "title": "axima-rt-single-file-bundler",
          "desc": "Empaquetador de archivo único sin dependencias para apps WebGPU con módulos ES: orden topológico del grafo de imports, WGSL en línea, HTML independiente.",
          "tags": [
            "JavaScript"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-rt-single-file-bundler",
      "detail": "detail.html?id=axima-rt-single-file-bundler",
      "download": "https://github.com/axima-io/axima-rt-single-file-bundler/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-rt-scene-tools",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-scene-tools",
          "desc": "场景图工具包：射线检测（BVH 缓存）、视锥剔除、碰撞（AABB／球／胶囊）、距离 LOD 和 OrbitControls（零依赖 JS）。",
          "tags": [
            "JavaScript"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-scene-tools",
          "desc": "場景圖工具包：射線檢測（BVH 快取）、視錐剔除、碰撞（AABB／球／膠囊）、距離 LOD 同 OrbitControls（零依賴 JS）。",
          "tags": [
            "JavaScript"
          ]
        },
        "ja": {
          "title": "axima-rt-scene-tools",
          "desc": "シーングラフ・ツールキット：レイキャスト（BVH キャッシュ）、視錐台カリング、衝突判定（AABB／球／カプセル）、距離 LOD、OrbitControls（依存なし JS）。",
          "tags": [
            "JavaScript"
          ]
        },
        "en": {
          "title": "axima-rt-scene-tools",
          "desc": "Scene graph toolkit: raycaster (BVH cache), frustum culling, collision (AABB/sphere/capsule + sweep/resolve), distance LOD and OrbitControls (zero-dep JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "ko": {
          "title": "axima-rt-scene-tools",
          "desc": "씬 그래프 툴킷: 레이캐스트(BVH 캐시), 절두체 컬링, 충돌(AABB/구/캡슐), 거리 LOD, OrbitControls (의존성 없는 JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "es": {
          "title": "axima-rt-scene-tools",
          "desc": "Kit de grafo de escena: raycasting (caché BVH), culling de frustum, colisiones (AABB/esfera/cápsula), LOD por distancia y OrbitControls (JS sin dependencias).",
          "tags": [
            "JavaScript"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-rt-scene-tools",
      "detail": "detail.html?id=axima-rt-scene-tools",
      "download": "https://github.com/axima-io/axima-rt-scene-tools/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-rt-procedural-materials",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-procedural-materials",
          "desc": "Uber PBR 材质系统 + 13 个程序化微纹理 WGSL shader + 3D 噪声体积 + 风化参数（零依赖 JS + WGSL）。",
          "tags": [
            "JavaScript"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-procedural-materials",
          "desc": "Uber PBR 材質系統 + 13 個程序化微紋理 WGSL shader + 3D 噪聲體積 + 風化參數（零依賴 JS + WGSL）。",
          "tags": [
            "JavaScript"
          ]
        },
        "ja": {
          "title": "axima-rt-procedural-materials",
          "desc": "Uber PBR マテリアルシステム + 13 種のプロシージャル・マイクロテクスチャ WGSL シェーダ + 3D ノイズボリューム + 風化パラメータ（依存なし JS + WGSL）。",
          "tags": [
            "JavaScript"
          ]
        },
        "en": {
          "title": "axima-rt-procedural-materials",
          "desc": "Uber PBR material system + 13 procedural micro-texture WGSL shaders + 3D noise volume + weathering params (zero-dep JS + WGSL).",
          "tags": [
            "JavaScript"
          ]
        },
        "ko": {
          "title": "axima-rt-procedural-materials",
          "desc": "Uber PBR 머티리얼 시스템 + 13가지 프로시저럴 마이크로 텍스처 WGSL 셰이더 + 3D 노이즈 볼륨 + 풍화 파라미터 (의존성 없는 JS + WGSL).",
          "tags": [
            "JavaScript"
          ]
        },
        "es": {
          "title": "axima-rt-procedural-materials",
          "desc": "Sistema de materiales Uber PBR + 13 shaders WGSL de microtexturas procedurales + volumen de ruido 3D + parámetros de envejecimiento (JS + WGSL sin dependencias).",
          "tags": [
            "JavaScript"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-rt-procedural-materials",
      "detail": "detail.html?id=axima-rt-procedural-materials",
      "download": "https://github.com/axima-io/axima-rt-procedural-materials/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-rt-procedural-geometry",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-procedural-geometry",
          "desc": "WebGPU 场景参数化几何生成器：斜角盒、车削、扫掠／管道、带孔斜角挤出、地形、曲率和切线工具（零依赖 JS）。",
          "tags": [
            "JavaScript"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-procedural-geometry",
          "desc": "WebGPU 場景參數化幾何生成器：斜角盒、車削、掃掠／管道、帶孔斜角擠出、地形、曲率同切線工具（零依賴 JS）。",
          "tags": [
            "JavaScript"
          ]
        },
        "ja": {
          "title": "axima-rt-procedural-geometry",
          "desc": "WebGPU シーン向けパラメトリック形状生成：面取りボックス、旋盤、スイープ／チューブ、穴付き面取り押し出し、地形、曲率・接線ツール（依存なし JS）。",
          "tags": [
            "JavaScript"
          ]
        },
        "en": {
          "title": "axima-rt-procedural-geometry",
          "desc": "Parametric geometry generators for WebGPU scenes: beveled box, lathe, sweep/tube, beveled extrude with holes, terrain, curvature & tangent helpers (zero-dep JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "ko": {
          "title": "axima-rt-procedural-geometry",
          "desc": "WebGPU 씬용 파라메트릭 지오메트리 생성기: 베벨 박스, 선반, 스윕/튜브, 구멍 있는 베벨 돌출, 지형, 곡률·접선 도구 (의존성 없는 JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "es": {
          "title": "axima-rt-procedural-geometry",
          "desc": "Generadores de geometría paramétrica para escenas WebGPU: caja biselada, torno, barrido/tubo, extrusión biselada con agujeros, terreno, utilidades de curvatura y tangentes (JS sin dependencias).",
          "tags": [
            "JavaScript"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-rt-procedural-geometry",
      "detail": "detail.html?id=axima-rt-procedural-geometry",
      "download": "https://github.com/axima-io/axima-rt-procedural-geometry/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-rt-procedural-builders",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-procedural-builders",
          "desc": "程序化场景生成器：建筑凉亭／楼梯／窗／墙、植物树木／樱花／叶、东亚宝塔／鸟居／桥、城市高楼／街灯、山景（零依赖 JS）。",
          "tags": [
            "JavaScript"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-procedural-builders",
          "desc": "程序化場景生成器：建築涼亭／樓梯／窗／牆、植物樹木／櫻花／葉、東亞寶塔／鳥居／橋、城市高樓／街燈、山景（零依賴 JS）。",
          "tags": [
            "JavaScript"
          ]
        },
        "ja": {
          "title": "axima-rt-procedural-builders",
          "desc": "プロシージャル・シーンビルダー：建築（東屋／階段／窓／壁）、植物（木／桜／葉）、東アジア（塔／鳥居／橋）、都市（高層ビル／街灯）、山の景観（依存なし JS）。",
          "tags": [
            "JavaScript"
          ]
        },
        "en": {
          "title": "axima-rt-procedural-builders",
          "desc": "Procedural scene builders: architecture pavilion/staircase/window/wall, botany trees/sakura/leaves, East-Asian pagoda/torii/bridge, city towers/buildings/lamps, landscape mountain (zero-dep JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "ko": {
          "title": "axima-rt-procedural-builders",
          "desc": "프로시저럴 씬 빌더: 건축(정자/계단/창문/벽), 식물(나무/벚꽃/잎), 동아시아(탑/도리이/다리), 도시(고층 건물/가로등), 산 풍경 (의존성 없는 JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "es": {
          "title": "axima-rt-procedural-builders",
          "desc": "Constructores procedurales de escenas: arquitectura (pabellón/escaleras/ventanas/muros), botánica (árboles/sakura/hojas), Asia oriental (pagoda/torii/puente), ciudad (torres/farolas), paisaje montañoso (JS sin dependencias).",
          "tags": [
            "JavaScript"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-rt-procedural-builders",
      "detail": "detail.html?id=axima-rt-procedural-builders",
      "download": "https://github.com/axima-io/axima-rt-procedural-builders/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-rt-postfx",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-postfx",
          "desc": "统一后期处理 WGSL：AgX／Khronos PBR Neutral 色调映射 + sRGB、柔边 bloom（可分离高斯）、屏幕空间镜头光晕。",
          "tags": [
            "WGSL"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-postfx",
          "desc": "統一後期處理 WGSL：AgX／Khronos PBR Neutral 色調映射 + sRGB、柔邊 bloom（可分離高斯）、螢幕空間鏡頭光暈。",
          "tags": [
            "WGSL"
          ]
        },
        "ja": {
          "title": "axima-rt-postfx",
          "desc": "統一ポストプロセス WGSL：AgX／Khronos PBR Neutral トーンマッピング + sRGB、ソフトニー bloom（分離ガウス）、スクリーンスペース・レンズフレア。",
          "tags": [
            "WGSL"
          ]
        },
        "en": {
          "title": "axima-rt-postfx",
          "desc": "Unified post-processing WGSL: AgX / Khronos PBR Neutral tone mapping + sRGB, soft-knee bloom (separable Gaussian), screen-space lens flare.",
          "tags": [
            "WGSL"
          ]
        },
        "ko": {
          "title": "axima-rt-postfx",
          "desc": "통합 후처리 WGSL: AgX/Khronos PBR Neutral 톤 매핑 + sRGB, 소프트 니 bloom(분리 가우스), 스크린 공간 렌즈 플레어.",
          "tags": [
            "WGSL"
          ]
        },
        "es": {
          "title": "axima-rt-postfx",
          "desc": "Postprocesado WGSL unificado: mapeo de tonos AgX / Khronos PBR Neutral + sRGB, bloom de rodilla suave (gaussiano separable), destello de lente en espacio de pantalla.",
          "tags": [
            "WGSL"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-rt-postfx",
      "detail": "detail.html?id=axima-rt-postfx",
      "download": "https://github.com/axima-io/axima-rt-postfx/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-rt-pathtracer",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-pathtracer",
          "desc": "渐进式 WebGPU compute 路径追踪器：Uber BSDF、NEE+MIS、解析天空和太阳盘、薄透镜景深（WGSL + 零依赖 JS）。",
          "tags": [
            "WGSL"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-pathtracer",
          "desc": "漸進式 WebGPU compute 路徑追蹤器：Uber BSDF、NEE+MIS、解析天空同太陽盤、薄透鏡景深（WGSL + 零依賴 JS）。",
          "tags": [
            "WGSL"
          ]
        },
        "ja": {
          "title": "axima-rt-pathtracer",
          "desc": "プログレッシブ WebGPU compute パストレーサ：Uber BSDF、NEE+MIS、解析的空と太陽円盤、薄レンズ被写界深度（WGSL + 依存なし JS）。",
          "tags": [
            "WGSL"
          ]
        },
        "en": {
          "title": "axima-rt-pathtracer",
          "desc": "Progressive WebGPU compute path tracer: Uber BSDF (GGX/aniso/clearcoat/sheen/transmission/dispersion/SSS), NEE+MIS, analytic sky + sun disc, thin-lens DOF (WGSL + zero-dep JS).",
          "tags": [
            "WGSL"
          ]
        },
        "ko": {
          "title": "axima-rt-pathtracer",
          "desc": "프로그레시브 WebGPU compute 패스 트레이서: Uber BSDF, NEE+MIS, 해석적 하늘과 태양 원반, 얇은 렌즈 피사계 심도 (WGSL + 의존성 없는 JS).",
          "tags": [
            "WGSL"
          ]
        },
        "es": {
          "title": "axima-rt-pathtracer",
          "desc": "Trazador de caminos progresivo con compute de WebGPU: Uber BSDF, NEE+MIS, cielo analítico y disco solar, profundidad de campo de lente delgada (WGSL + JS sin dependencias).",
          "tags": [
            "WGSL"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-rt-pathtracer",
      "detail": "detail.html?id=axima-rt-pathtracer",
      "download": "https://github.com/axima-io/axima-rt-pathtracer/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-rt-light-cdf",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-light-cdf",
          "desc": "PrismRT M21：功率加权 Light CDF，O(log n) 二分搜索选择，最多 256 盏解析灯光（WGSL + JS）。",
          "tags": [
            "JavaScript"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-light-cdf",
          "desc": "PrismRT M21：功率加權 Light CDF，O(log n) 二分搜尋揀選，最多 256 盞解析燈光（WGSL + JS）。",
          "tags": [
            "JavaScript"
          ]
        },
        "ja": {
          "title": "axima-rt-light-cdf",
          "desc": "PrismRT M21：電力加重 Light CDF、O(log n) 二分探索選択、最大 256 個の解析ライト（WGSL + JS）。",
          "tags": [
            "JavaScript"
          ]
        },
        "en": {
          "title": "axima-rt-light-cdf",
          "desc": "PrismRT M21: power-weighted Light CDF with O(log n) binary search selection for up to 256 analytic lights (WGSL + JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "ko": {
          "title": "axima-rt-light-cdf",
          "desc": "PrismRT M21: 전력 가중 Light CDF, O(log n) 이진 탐색 선택, 최대 256개의 해석적 라이트 (WGSL + JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "es": {
          "title": "axima-rt-light-cdf",
          "desc": "PrismRT M21: CDF de luces ponderada por potencia, selección por búsqueda binaria O(log n), hasta 256 luces analíticas (WGSL + JS).",
          "tags": [
            "JavaScript"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-rt-light-cdf",
      "detail": "detail.html?id=axima-rt-light-cdf",
      "download": "https://github.com/axima-io/axima-rt-light-cdf/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-rt-ibl-prefilter",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-ibl-prefilter",
          "desc": "等距柱状 GGX 镜面预过滤（多 mip）+ 解析天空余弦辐照度（WGSL compute，零依赖）。",
          "tags": [
            "WGSL"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-ibl-prefilter",
          "desc": "等距柱狀 GGX 鏡面預過濾（多 mip）+ 解析天空餘弦輻照度（WGSL compute，零依賴）。",
          "tags": [
            "WGSL"
          ]
        },
        "ja": {
          "title": "axima-rt-ibl-prefilter",
          "desc": "正距円筒 GGX スペキュラ・プリフィルタ（マルチ mip）+ 解析的空からのコサイン放射照度（WGSL compute、依存なし）。",
          "tags": [
            "WGSL"
          ]
        },
        "en": {
          "title": "axima-rt-ibl-prefilter",
          "desc": "Equirectangular GGX specular prefilter (multi-mip) + cosine irradiance from analytic sky (WGSL compute, zero-dep).",
          "tags": [
            "WGSL"
          ]
        },
        "ko": {
          "title": "axima-rt-ibl-prefilter",
          "desc": "정거원통 GGX 스페큘러 프리필터(멀티 mip) + 해석적 하늘의 코사인 복사조도 (WGSL compute, 의존성 없음).",
          "tags": [
            "WGSL"
          ]
        },
        "es": {
          "title": "axima-rt-ibl-prefilter",
          "desc": "Prefiltro especular GGX equirrectangular (multi-mip) + irradiancia coseno desde cielo analítico (compute WGSL, sin dependencias).",
          "tags": [
            "WGSL"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-rt-ibl-prefilter",
      "detail": "detail.html?id=axima-rt-ibl-prefilter",
      "download": "https://github.com/axima-io/axima-rt-ibl-prefilter/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-rt-hybrid-renderer",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-hybrid-renderer",
          "desc": "GPU 实例化前向 WebGPU 渲染器：阴影贴图（PCF）、聚光灯透视阴影、SSAO、视锥剔除、MSAA HDR、共用 Uber BSDF。",
          "tags": [
            "WGSL"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-hybrid-renderer",
          "desc": "GPU 實例化前向 WebGPU 渲染器：陰影貼圖（PCF）、聚光燈透視陰影、SSAO、視錐剔除、MSAA HDR、共用 Uber BSDF。",
          "tags": [
            "WGSL"
          ]
        },
        "ja": {
          "title": "axima-rt-hybrid-renderer",
          "desc": "GPU インスタンシング前方 WebGPU レンダラ：シャドウマップ（PCF）、スポット透視シャドウ、SSAO、視錐台カリング、MSAA HDR、共有 Uber BSDF。",
          "tags": [
            "WGSL"
          ]
        },
        "en": {
          "title": "axima-rt-hybrid-renderer",
          "desc": "GPU-instanced forward WebGPU renderer: shadow maps (PCF), spot perspective shadows, SSAO, frustum culling, MSAA HDR, shared Uber BSDF.",
          "tags": [
            "WGSL"
          ]
        },
        "ko": {
          "title": "axima-rt-hybrid-renderer",
          "desc": "GPU 인스턴싱 포워드 WebGPU 렌더러: 섀도우 맵(PCF), 스포트 원근 그림자, SSAO, 절두체 컬링, MSAA HDR, 공유 Uber BSDF.",
          "tags": [
            "WGSL"
          ]
        },
        "es": {
          "title": "axima-rt-hybrid-renderer",
          "desc": "Renderizador WebGPU forward con instancing en GPU: mapas de sombras (PCF), sombras de foco en perspectiva, SSAO, culling de frustum, MSAA HDR, Uber BSDF compartido.",
          "tags": [
            "WGSL"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-rt-hybrid-renderer",
      "detail": "detail.html?id=axima-rt-hybrid-renderer",
      "download": "https://github.com/axima-io/axima-rt-hybrid-renderer/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-rt-heterogeneous-fog",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-heterogeneous-fog",
          "desc": "PrismRT M17：路径追踪的噪声调制非均匀雾（3D 噪声密度、数值透射率和自由飞行反演，WGSL）。",
          "tags": [
            "WGSL"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-heterogeneous-fog",
          "desc": "PrismRT M17：路徑追蹤嘅噪聲調制非均勻霧（3D 噪聲密度、數值透射率同自由飛行反演，WGSL）。",
          "tags": [
            "WGSL"
          ]
        },
        "ja": {
          "title": "axima-rt-heterogeneous-fog",
          "desc": "PrismRT M17：パストレーシング向けノイズ変調の不均一フォグ（3D ノイズ密度、数値透過率、自由行程反転、WGSL）。",
          "tags": [
            "WGSL"
          ]
        },
        "en": {
          "title": "axima-rt-heterogeneous-fog",
          "desc": "PrismRT M17: noise-modulated heterogeneous fog for path tracing (3D-noise density, numeric transmittance & free-flight inversion, WGSL).",
          "tags": [
            "WGSL"
          ]
        },
        "ko": {
          "title": "axima-rt-heterogeneous-fog",
          "desc": "PrismRT M17: 패스 트레이싱용 노이즈 변조 비균질 안개 (3D 노이즈 밀도, 수치 투과율, 자유 비행 역산, WGSL).",
          "tags": [
            "WGSL"
          ]
        },
        "es": {
          "title": "axima-rt-heterogeneous-fog",
          "desc": "PrismRT M17: niebla heterogénea modulada por ruido para trazado de caminos (densidad de ruido 3D, transmitancia numérica e inversión de vuelo libre, WGSL).",
          "tags": [
            "WGSL"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-rt-heterogeneous-fog",
      "detail": "detail.html?id=axima-rt-heterogeneous-fog",
      "download": "https://github.com/axima-io/axima-rt-heterogeneous-fog/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-rt-hdri-environment",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-hdri-environment",
          "desc": "PrismRT M16：Radiance .hdr（RGBE）解码器 + 半浮点转换，用于 WebGPU HDRI 天空／IBL（零依赖 ESM）。",
          "tags": [
            "JavaScript"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-hdri-environment",
          "desc": "PrismRT M16：Radiance .hdr（RGBE）解碼器 + 半浮點轉換，用於 WebGPU HDRI 天空／IBL（零依賴 ESM）。",
          "tags": [
            "JavaScript"
          ]
        },
        "ja": {
          "title": "axima-rt-hdri-environment",
          "desc": "PrismRT M16：Radiance .hdr（RGBE）デコーダ + 半精度浮動小数点変換、WebGPU HDRI 空／IBL 用（依存なし ESM）。",
          "tags": [
            "JavaScript"
          ]
        },
        "en": {
          "title": "axima-rt-hdri-environment",
          "desc": "PrismRT M16: Radiance .hdr (RGBE) decoder + half-float conversion for WebGPU HDRI sky/IBL (zero-dep ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "ko": {
          "title": "axima-rt-hdri-environment",
          "desc": "PrismRT M16: Radiance .hdr(RGBE) 디코더 + 반정밀도 변환, WebGPU HDRI 하늘/IBL용 (의존성 없는 ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "es": {
          "title": "axima-rt-hdri-environment",
          "desc": "PrismRT M16: decodificador Radiance .hdr (RGBE) + conversión a media precisión para cielo HDRI/IBL en WebGPU (ESM sin dependencias).",
          "tags": [
            "JavaScript"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-rt-hdri-environment",
      "detail": "detail.html?id=axima-rt-hdri-environment",
      "download": "https://github.com/axima-io/axima-rt-hdri-environment/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-rt-gpu-contract",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-gpu-contract",
          "desc": "PrismRT GPU 内存布局合约：字节精确的 CPU／WGSL 结构步幅、偏移、BufferWriter 和 buffer 注册表（零依赖 ESM）。",
          "tags": [
            "JavaScript"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-gpu-contract",
          "desc": "PrismRT GPU 記憶體佈局合約：位元組精確嘅 CPU／WGSL 結構步幅、偏移、BufferWriter 同 buffer 登記表（零依賴 ESM）。",
          "tags": [
            "JavaScript"
          ]
        },
        "ja": {
          "title": "axima-rt-gpu-contract",
          "desc": "PrismRT GPU メモリレイアウト契約：バイト正確な CPU／WGSL 構造体ストライド、オフセット、BufferWriter、バッファレジストリ（依存なし ESM）。",
          "tags": [
            "JavaScript"
          ]
        },
        "en": {
          "title": "axima-rt-gpu-contract",
          "desc": "PrismRT GPU memory-layout contract: byte-exact CPU/WGSL struct strides, offsets, BufferWriter & buffer registry (zero-dep ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "ko": {
          "title": "axima-rt-gpu-contract",
          "desc": "PrismRT GPU 메모리 레이아웃 계약: 바이트 정확한 CPU/WGSL 구조체 스트라이드, 오프셋, BufferWriter, 버퍼 레지스트리 (의존성 없는 ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "es": {
          "title": "axima-rt-gpu-contract",
          "desc": "Contrato de diseño de memoria GPU de PrismRT: strides de estructuras CPU/WGSL exactos al byte, offsets, BufferWriter y registro de buffers (ESM sin dependencias).",
          "tags": [
            "JavaScript"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-rt-gpu-contract",
      "detail": "detail.html?id=axima-rt-gpu-contract",
      "download": "https://github.com/axima-io/axima-rt-gpu-contract/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-rt-fft-ocean",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-fft-ocean",
          "desc": "PrismRT M24：FFT 海洋波浪高度场（Phillips 谱 + radix-2 二维逆 FFT，纯 CPU，零依赖 ESM）。",
          "tags": [
            "JavaScript"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-fft-ocean",
          "desc": "PrismRT M24：FFT 海洋波浪高度場（Phillips 譜 + radix-2 二維逆 FFT，純 CPU，零依賴 ESM）。",
          "tags": [
            "JavaScript"
          ]
        },
        "ja": {
          "title": "axima-rt-fft-ocean",
          "desc": "PrismRT M24：FFT 海洋波高さ場（Phillips スペクトル + radix-2 二次元逆 FFT、純 CPU、依存なし ESM）。",
          "tags": [
            "JavaScript"
          ]
        },
        "en": {
          "title": "axima-rt-fft-ocean",
          "desc": "PrismRT M24: FFT ocean wave height field (Phillips spectrum + radix-2 2D inverse FFT, pure CPU, zero-dep ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "ko": {
          "title": "axima-rt-fft-ocean",
          "desc": "PrismRT M24: FFT 해양 파도 높이 필드 (Phillips 스펙트럼 + radix-2 2D 역 FFT, 순수 CPU, 의존성 없는 ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "es": {
          "title": "axima-rt-fft-ocean",
          "desc": "PrismRT M24: campo de altura de olas oceánicas por FFT (espectro de Phillips + FFT inversa 2D radix-2, CPU puro, ESM sin dependencias).",
          "tags": [
            "JavaScript"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-rt-fft-ocean",
      "detail": "detail.html?id=axima-rt-fft-ocean",
      "download": "https://github.com/axima-io/axima-rt-fft-ocean/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-rt-dual-mode-textures",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-dual-mode-textures",
          "desc": "PrismRT M20：双模式纹理加载——同一场景开发时加载外部图片，单文件构建时内嵌 data URI（ESM）。",
          "tags": [
            "JavaScript"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-dual-mode-textures",
          "desc": "PrismRT M20：雙模式紋理載入——同一場景開發時載入外部圖片，單檔建置時內嵌 data URI（ESM）。",
          "tags": [
            "JavaScript"
          ]
        },
        "ja": {
          "title": "axima-rt-dual-mode-textures",
          "desc": "PrismRT M20：デュアルモード・テクスチャ読み込み——同じシーンが開発時は外部画像、単一ファイルビルド時は data URI 内嵌（ESM）。",
          "tags": [
            "JavaScript"
          ]
        },
        "en": {
          "title": "axima-rt-dual-mode-textures",
          "desc": "PrismRT M20: dual-mode texture loading — same scene loads external images in dev and inlined data: URIs in single-file builds (ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "ko": {
          "title": "axima-rt-dual-mode-textures",
          "desc": "PrismRT M20: 듀얼 모드 텍스처 로딩 — 같은 씬이 개발 시 외부 이미지, 단일 파일 빌드 시 data URI 내장 (ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "es": {
          "title": "axima-rt-dual-mode-textures",
          "desc": "PrismRT M20: carga de texturas en modo dual — la misma escena carga imágenes externas en desarrollo y data URI integrados en compilaciones de un solo archivo (ESM).",
          "tags": [
            "JavaScript"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-rt-dual-mode-textures",
      "detail": "detail.html?id=axima-rt-dual-mode-textures",
      "download": "https://github.com/axima-io/axima-rt-dual-mode-textures/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-rt-catmull-clark",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-catmull-clark",
          "desc": "PrismRT M22：三角形网格的 Catmull-Clark 细分曲面（纯 CPU，零依赖 ESM）。",
          "tags": [
            "JavaScript"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-catmull-clark",
          "desc": "PrismRT M22：三角形網格嘅 Catmull-Clark 細分曲面（純 CPU，零依賴 ESM）。",
          "tags": [
            "JavaScript"
          ]
        },
        "ja": {
          "title": "axima-rt-catmull-clark",
          "desc": "PrismRT M22：三角形メッシュの Catmull-Clark 細分割曲面（純 CPU、依存なし ESM）。",
          "tags": [
            "JavaScript"
          ]
        },
        "en": {
          "title": "axima-rt-catmull-clark",
          "desc": "PrismRT M22: Catmull-Clark subdivision surface for triangle meshes (pure CPU, zero-dep ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "ko": {
          "title": "axima-rt-catmull-clark",
          "desc": "PrismRT M22: 삼각형 메시의 Catmull-Clark 세분화 곡면 (순수 CPU, 의존성 없는 ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "es": {
          "title": "axima-rt-catmull-clark",
          "desc": "PrismRT M22: superficie de subdivisión Catmull-Clark para mallas de triángulos (CPU puro, ESM sin dependencias).",
          "tags": [
            "JavaScript"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-rt-catmull-clark",
      "detail": "detail.html?id=axima-rt-catmull-clark",
      "download": "https://github.com/axima-io/axima-rt-catmull-clark/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-rt-bvh",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-bvh",
          "desc": "CPU binned-SAH BVH + TLAS，节点布局与 GPU 一致，WGSL 堆栈遍历（零依赖 JS + WGSL）。",
          "tags": [
            "JavaScript"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-bvh",
          "desc": "CPU binned-SAH BVH + TLAS，節點佈局同 GPU 一致，WGSL 堆疊遍歷（零依賴 JS + WGSL）。",
          "tags": [
            "JavaScript"
          ]
        },
        "ja": {
          "title": "axima-rt-bvh",
          "desc": "CPU binned-SAH BVH + TLAS、GPU と一致するノードレイアウト、WGSL スタック走査（依存なし JS + WGSL）。",
          "tags": [
            "JavaScript"
          ]
        },
        "en": {
          "title": "axima-rt-bvh",
          "desc": "CPU binned-SAH BVH + TLAS with GPU-identical node layout and WGSL stack traversal (zero-dep JS + WGSL).",
          "tags": [
            "JavaScript"
          ]
        },
        "ko": {
          "title": "axima-rt-bvh",
          "desc": "CPU binned-SAH BVH + TLAS, GPU와 동일한 노드 레이아웃, WGSL 스택 순회 (의존성 없는 JS + WGSL).",
          "tags": [
            "JavaScript"
          ]
        },
        "es": {
          "title": "axima-rt-bvh",
          "desc": "BVH binned-SAH en CPU + TLAS, diseño de nodos idéntico al de GPU, recorrido con pila en WGSL (JS + WGSL sin dependencias).",
          "tags": [
            "JavaScript"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-rt-bvh",
      "detail": "detail.html?id=axima-rt-bvh",
      "download": "https://github.com/axima-io/axima-rt-bvh/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-rt-blue-noise",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-blue-noise",
          "desc": "PrismRT M23：用 Ulichney void-and-cluster 生成可平铺蓝噪声抖动图块（纯 CPU，零依赖 ESM）。",
          "tags": [
            "JavaScript"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-blue-noise",
          "desc": "PrismRT M23：用 Ulichney void-and-cluster 生成可平鋪藍噪聲抖動圖塊（純 CPU，零依賴 ESM）。",
          "tags": [
            "JavaScript"
          ]
        },
        "ja": {
          "title": "axima-rt-blue-noise",
          "desc": "PrismRT M23：Ulichney void-and-cluster によるタイル可能なブルーノイズ・ディザタイル生成（純 CPU、依存なし ESM）。",
          "tags": [
            "JavaScript"
          ]
        },
        "en": {
          "title": "axima-rt-blue-noise",
          "desc": "PrismRT M23: tileable blue-noise dither tiles via Ulichney void-and-cluster (pure CPU, zero-dep ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "ko": {
          "title": "axima-rt-blue-noise",
          "desc": "PrismRT M23: Ulichney void-and-cluster로 타일링 가능한 블루 노이즈 디더 타일 생성 (순수 CPU, 의존성 없는 ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "es": {
          "title": "axima-rt-blue-noise",
          "desc": "PrismRT M23: mosaicos de dithering de ruido azul repetibles mediante Ulichney void-and-cluster (CPU puro, ESM sin dependencias).",
          "tags": [
            "JavaScript"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-rt-blue-noise",
      "detail": "detail.html?id=axima-rt-blue-noise",
      "download": "https://github.com/axima-io/axima-rt-blue-noise/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-rt-atrous-denoiser",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-atrous-denoiser",
          "desc": "路径追踪图像的保边 À-Trous 小波降噪器（WGSL compute；世界法线 + 线性深度 + albedo + 方差引导）。",
          "tags": [
            "WGSL"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-atrous-denoiser",
          "desc": "路徑追蹤影像嘅保邊 À-Trous 小波降噪器（WGSL compute；世界法線 + 線性深度 + albedo + 方差引導）。",
          "tags": [
            "WGSL"
          ]
        },
        "ja": {
          "title": "axima-rt-atrous-denoiser",
          "desc": "パストレーシング画像向けエッジ保持 À-Trous ウェーブレット・デノイザ（WGSL compute；ワールド法線 + 線形深度 + albedo + 分散ガイド）。",
          "tags": [
            "WGSL"
          ]
        },
        "en": {
          "title": "axima-rt-atrous-denoiser",
          "desc": "Edge-stopping À-Trous wavelet denoiser for path-traced images (WGSL compute; world normal + linear depth + albedo + variance guided).",
          "tags": [
            "WGSL"
          ]
        },
        "ko": {
          "title": "axima-rt-atrous-denoiser",
          "desc": "패스 트레이싱 이미지용 에지 보존 À-Trous 웨이블릿 디노이저 (WGSL compute; 월드 노멀 + 선형 깊이 + albedo + 분산 가이드).",
          "tags": [
            "WGSL"
          ]
        },
        "es": {
          "title": "axima-rt-atrous-denoiser",
          "desc": "Reductor de ruido wavelet À-Trous que preserva bordes para imágenes de trazado de caminos (compute WGSL; normal del mundo + profundidad lineal + albedo + guía de varianza).",
          "tags": [
            "WGSL"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-rt-atrous-denoiser",
      "detail": "detail.html?id=axima-rt-atrous-denoiser",
      "download": "https://github.com/axima-io/axima-rt-atrous-denoiser/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-rt-asset-io",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-asset-io",
          "desc": "glTF 2.0 GLB 解析／写入 + OBJ／MTL 加载，支持纹理、动画、蒙皮、变形目标和 KHR 扩展（零依赖 JS）。",
          "tags": [
            "JavaScript"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-asset-io",
          "desc": "glTF 2.0 GLB 解析／寫入 + OBJ／MTL 載入，支援紋理、動畫、蒙皮、變形目標同 KHR 擴充（零依賴 JS）。",
          "tags": [
            "JavaScript"
          ]
        },
        "ja": {
          "title": "axima-rt-asset-io",
          "desc": "glTF 2.0 GLB パーサ／ライタ + OBJ／MTL ローダ、テクスチャ、アニメーション、スキニング、モーフターゲット、KHR 拡張対応（依存なし JS）。",
          "tags": [
            "JavaScript"
          ]
        },
        "en": {
          "title": "axima-rt-asset-io",
          "desc": "glTF 2.0 GLB parser/writer + OBJ/MTL loader with textures, animations, skinning, morph targets and KHR_* material/light extensions (zero-dep JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "ko": {
          "title": "axima-rt-asset-io",
          "desc": "glTF 2.0 GLB 파서/라이터 + OBJ/MTL 로더, 텍스처·애니메이션·스키닝·모프 타깃·KHR 확장 지원 (의존성 없는 JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "es": {
          "title": "axima-rt-asset-io",
          "desc": "Analizador/escritor GLB de glTF 2.0 + cargador OBJ/MTL con texturas, animaciones, skinning, morph targets y extensiones KHR (JS sin dependencias).",
          "tags": [
            "JavaScript"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-rt-asset-io",
      "detail": "detail.html?id=axima-rt-asset-io",
      "download": "https://github.com/axima-io/axima-rt-asset-io/archive/refs/heads/main.zip"
    },
    {
      "repo": "Axima-RT",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "Axima-RT",
          "desc": "PrismRT——零依赖 WebGPU 混合光栅 + 路径追踪 3D 渲染库。",
          "tags": [
            "JavaScript"
          ]
        },
        "zh-TW": {
          "title": "Axima-RT",
          "desc": "PrismRT——零依賴 WebGPU 混合光柵 + 路徑追蹤 3D 渲染庫。",
          "tags": [
            "JavaScript"
          ]
        },
        "ja": {
          "title": "Axima-RT",
          "desc": "PrismRT——依存なし WebGPU ハイブリッド・ラスタ + パストレーシング 3D レンダリングライブラリ。",
          "tags": [
            "JavaScript"
          ]
        },
        "en": {
          "title": "Axima-RT",
          "desc": "PrismRT — zero-dependency WebGPU hybrid raster + path tracing 3D rendering library",
          "tags": [
            "JavaScript"
          ]
        },
        "ko": {
          "title": "Axima-RT",
          "desc": "PrismRT — 의존성 없는 WebGPU 하이브리드 래스터 + 패스 트레이싱 3D 렌더링 라이브러리.",
          "tags": [
            "JavaScript"
          ]
        },
        "es": {
          "title": "Axima-RT",
          "desc": "PrismRT — biblioteca de renderizado 3D WebGPU híbrida ráster + trazado de caminos, sin dependencias.",
          "tags": [
            "JavaScript"
          ]
        }
      },
      "github": "https://github.com/axima-io/Axima-RT",
      "detail": "detail.html?id=Axima-RT",
      "download": "https://github.com/axima-io/Axima-RT/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-agent-spec",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-agent-spec",
          "desc": "跨语言规格书 — 纯文档零代码，定义 Axima 系列的行为契约",
          "tags": [
            "Tool"
          ]
        },
        "zh-TW": {
          "title": "axima-agent-spec",
          "desc": "跨語言規格書 — 純文件零程式碼，定義 Axima 系列的行為契約",
          "tags": [
            "Tool"
          ]
        },
        "ja": {
          "title": "axima-agent-spec",
          "desc": "クロス言語仕様書 — ドキュメントのみ・コードなし、Axima シリーズの動作契約を定義",
          "tags": [
            "Tool"
          ]
        },
        "en": {
          "title": "axima-agent-spec",
          "desc": "Cross-language specification — docs only, zero code, defining the behavioral contract of the Axima series",
          "tags": [
            "Tool"
          ]
        },
        "ko": {
          "title": "axima-agent-spec",
          "desc": "언어 간 사양서 — 문서만, 코드 없음, Axima 시리즈의 행동 계약 정의",
          "tags": [
            "Tool"
          ]
        },
        "es": {
          "title": "axima-agent-spec",
          "desc": "Especificación entre lenguajes — solo documentación, sin código, que define el contrato de comportamiento de la serie Axima",
          "tags": [
            "Tool"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-agent-spec",
      "detail": "detail.html?id=axima-agent-spec",
      "download": "https://github.com/axima-io/axima-agent-spec/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-agent-bench",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-agent-bench",
          "desc": "可重放轨迹评测 — Token/正确率基准，证明压缩真的有效",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-agent-bench",
          "desc": "可重放軌跡評測 — Token/正確率基準，證明壓縮真的有效",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-agent-bench",
          "desc": "再生可能な軌跡評価 — Token／正確率ベンチマーク、圧縮が本当に効くことを示す",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-agent-bench",
          "desc": "可重放轨迹评测 — Token/正确率基准，证明压缩真的有效",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-agent-bench",
          "desc": "재생 가능한 궤적 평가 — Token/정확도 벤치마크, 압축이 실제로 효과 있음을 보여줌",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-agent-bench",
          "desc": "Evaluación de trayectorias reproducibles — referencia de tokens/precisión que muestra que la compresión funciona de verdad",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-agent-bench",
      "detail": "detail.html?id=axima-agent-bench",
      "download": "https://github.com/axima-io/axima-agent-bench/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-agent-guard",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-agent-guard",
          "desc": "隔离、安全与容错层 — 路径沙箱、命令黑名单、权限确认、白名单",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-agent-guard",
          "desc": "隔離、安全與容錯層 — 路徑沙箱、命令黑名單、權限確認、白名單",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-agent-guard",
          "desc": "隔離・安全・フォールトトレランス層 — パスサンドボックス、コマンドブラックリスト、権限確認、ホワイトリスト",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-agent-guard",
          "desc": "隔离、安全与容错层 — 路径沙箱、命令黑名单、权限确认、白名单",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-agent-guard",
          "desc": "격리·안전·내결함성 계층 — 경로 샌드박스, 명령 블랙리스트, 권한 확인, 화이트리스트",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-agent-guard",
          "desc": "Capa de aislamiento, seguridad y tolerancia a fallos — sandbox de rutas, lista negra de comandos, confirmación de permisos, lista blanca",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-agent-guard",
      "detail": "detail.html?id=axima-agent-guard",
      "download": "https://github.com/axima-io/axima-agent-guard/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-agent-map",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-agent-map",
          "desc": "代码理解层 — 让 Agent 看懂代码结构与依赖关系",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-agent-map",
          "desc": "代碼理解層 — 讓 Agent 看懂代碼結構與依賴關係",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-agent-map",
          "desc": "コード理解層 — Agent がコード構造と依存関係を理解できるようにする",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-agent-map",
          "desc": "代码理解层 — 让 Agent 看懂代码结构与依赖关系",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-agent-map",
          "desc": "코드 이해 계층 — Agent가 코드 구조와 의존 관계를 이해하도록 도움",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-agent-map",
          "desc": "Capa de comprensión de código — ayuda al agente a entender la estructura y las dependencias del código",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-agent-map",
      "detail": "detail.html?id=axima-agent-map",
      "download": "https://github.com/axima-io/axima-agent-map/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-agent-evolve",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-agent-evolve",
          "desc": "AI 自动进化与 Skill 自创建 — 从成功轨迹沉淀可复用技能",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-agent-evolve",
          "desc": "AI 自動進化與 Skill 自創建 — 從成功軌跡沉澱可重用技能",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-agent-evolve",
          "desc": "AI 自動進化と Skill 自己作成 — 成功軌跡から再利用可能なスキルを蓄積",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-agent-evolve",
          "desc": "AI 自动进化与 Skill 自创建 — 从成功轨迹沉淀可复用技能",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-agent-evolve",
          "desc": "AI 자동 진화와 Skill 자체 생성 — 성공 궤적에서 재사용 가능한 스킬 축적",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-agent-evolve",
          "desc": "Autoevolución de IA y creación propia de Skills — acumula habilidades reutilizables desde trayectorias exitosas",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-agent-evolve",
      "detail": "detail.html?id=axima-agent-evolve",
      "download": "https://github.com/axima-io/axima-agent-evolve/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-agent-kit",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-agent-kit",
          "desc": "通用工具与 MCP 插槽 — 工具注册表、SSRF 防护、并发调度",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-agent-kit",
          "desc": "通用工具與 MCP 插槽 — 工具註冊表、SSRF 防護、並發調度",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-agent-kit",
          "desc": "汎用ツールと MCP スロット — ツールレジストリ、SSRF 防護、並行スケジューリング",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-agent-kit",
          "desc": "通用工具与 MCP 插槽 — 工具注册表、SSRF 防护、并发调度",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-agent-kit",
          "desc": "범용 도구와 MCP 슬롯 — 도구 레지스트리, SSRF 방어, 동시성 스케줄링",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-agent-kit",
          "desc": "Herramientas generales y ranuras MCP — registro de herramientas, protección SSRF, planificación concurrente",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-agent-kit",
      "detail": "detail.html?id=axima-agent-kit",
      "download": "https://github.com/axima-io/axima-agent-kit/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-agent-mem",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-agent-mem",
          "desc": "跨项目长期记忆库 — 语义搜索、分层记忆、持久化为 JSON",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-agent-mem",
          "desc": "跨項目長期記憶庫 — 語義搜索、分層記憶、持久化為 JSON",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-agent-mem",
          "desc": "プロジェクト横断の長期記憶庫 — 意味検索、階層記憶、JSON への永続化",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-agent-mem",
          "desc": "跨项目长期记忆库 — 语义搜索、分层记忆、持久化为 JSON",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-agent-mem",
          "desc": "프로젝트 간 장기 기억 저장소 — 의미 검색, 계층 기억, JSON 영속화",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-agent-mem",
          "desc": "Memoria a largo plazo entre proyectos — búsqueda semántica, memoria por capas, persistencia en JSON",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-agent-mem",
      "detail": "detail.html?id=axima-agent-mem",
      "download": "https://github.com/axima-io/axima-agent-mem/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-agent-wire",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-agent-wire",
          "desc": "模型 API 统一封装 — 格式差异、串流解析、超时重试、速率限制",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-agent-wire",
          "desc": "模型 API 統一封裝 — 格式差異、串流解析、超時重試、速率限制",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-agent-wire",
          "desc": "モデル API 統一ラッパー — 形式差異、ストリーミング解析、タイムアウト再試行、レート制限",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-agent-wire",
          "desc": "模型 API 统一封装 — 格式差异、串流解析、超时重试、速率限制",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-agent-wire",
          "desc": "모델 API 통합 래퍼 — 형식 차이, 스트리밍 파싱, 타임아웃 재시도, 속도 제한",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-agent-wire",
          "desc": "Envoltura unificada de API de modelos — diferencias de formato, análisis en streaming, reintentos por timeout, límites de velocidad",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-agent-wire",
      "detail": "detail.html?id=axima-agent-wire",
      "download": "https://github.com/axima-io/axima-agent-wire/archive/refs/heads/main.zip"
    },
    {
      "repo": "nanotimer",
      "tag": "v1.1.8",
      "file": "nanotimer-1.1.8-portable.exe",
      "i18n": {
        "zh-CN": {
          "title": "nanotimer",
          "desc": "无边框透明悬浮倒计时、秒表与番茄钟，四种显示模式与语言，支持应用内更新。",
          "tags": [
            "JavaScript",
            "Electron",
            "计时器"
          ]
        },
        "zh-TW": {
          "title": "nanotimer",
          "desc": "無邊框透明懸浮倒數計時、碼表與番茄鐘，四種顯示模式與語言，支援應用程式內更新。",
          "tags": [
            "JavaScript",
            "Electron",
            "計時器"
          ]
        },
        "ja": {
          "title": "nanotimer",
          "desc": "枠なし透明のフローティングタイマー、ストップウォッチ、ポモドーロタイマー。4 つの表示モードと言語に対応し、アプリ内アップデートも可能。",
          "tags": [
            "JavaScript",
            "Electron",
            "タイマー"
          ]
        },
        "en": {
          "title": "nanotimer",
          "desc": "A frameless, transparent floating countdown, stopwatch and Pomodoro timer with four display modes and languages, plus in-app updates.",
          "tags": [
            "JavaScript",
            "Electron",
            "Timer"
          ]
        },
        "ko": {
          "title": "nanotimer",
          "desc": "테두리 없는 투명 플로팅 카운트다운·스톱워치·포모도로 타이머. 네 가지 표시 모드와 언어를 지원하며 앱 내 업데이트가 가능합니다.",
          "tags": [
            "JavaScript",
            "Electron",
            "타이머"
          ]
        },
        "es": {
          "title": "nanotimer",
          "desc": "Un temporizador flotante transparente sin marco: cuenta atrás, cronómetro y Pomodoro. Cuatro modos de visualización e idiomas, con actualizaciones dentro de la app.",
          "tags": [
            "JavaScript",
            "Electron",
            "Temporizador"
          ]
        }
      },
      "github": "https://github.com/alanchan-io/nanotimer",
      "detail": "detail.html?id=nanotimer",
      "download": "https://github.com/alanchan-io/nanotimer/releases/download/v1.1.8/nanotimer-1.1.8-portable.exe"
    },
    {
      "repo": "kotoba-dojo",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "kotoba-dojo",
          "desc": "日语单词练习器：汉字标假名、四选一、间隔重复、单词簿，含可离线使用的手机版网页",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "kotoba-dojo",
          "desc": "日語單字練習器：漢字標假名、四選一、間隔重複、單字簿，含可離線使用的手機版網頁",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "kotoba-dojo",
          "desc": "日本語単語練習器：漢字標仮名、四選一、間隔重複、単字帳、含むオフライン利用可能なモバイル版ウェブページ",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "kotoba-dojo",
          "desc": "Japanese Kanji Practice Tool: Kanji with Reading, Multiple Choice (4 options), Interval Repetition, Vocabulary List, includes a mobile web version for offline use",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "kotoba-dojo",
          "desc": "일본어 단어 연습 도구: 한자에 후리가나, 4지선다, 간격 반복, 단어장, 오프라인 사용 가능한 모바일 웹 버전 포함",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "kotoba-dojo",
          "desc": "Herramienta de práctica de vocabulario japonés: kanji con furigana, opción múltiple de 4, repetición espaciada, lista de vocabulario, con versión web móvil sin conexión",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/alanchan-io/kotoba-dojo",
      "detail": "detail.html?id=kotoba-dojo",
      "download": "https://github.com/alanchan-io/kotoba-dojo/archive/refs/heads/main.zip"
    },
    {
      "repo": "corpus-canvas",
      "tag": "v1.5.8",
      "file": "CorpusCanvas-Portable-1.5.8.exe",
      "i18n": {
        "zh-CN": {
          "title": "Corpus Canvas",
          "desc": "一份资料，多种画法。以资料为唯一来源的本地优先思维导图工具。支持把同一份资料用不同视角画出来，数据保存在本地。",
          "tags": [
            "JavaScript",
            "思维导图",
            "本地优先"
          ]
        },
        "zh-TW": {
          "title": "Corpus Canvas",
          "desc": "一份資料，多種畫法。以資料為唯一來源的本機優先心智圖工具。支援把同一份資料用不同視角畫出來，資料保存在本機。",
          "tags": [
            "JavaScript",
            "心智圖",
            "本機優先"
          ]
        },
        "ja": {
          "title": "Corpus Canvas",
          "desc": "一つのデータを、複数の描き方で。データを唯一の情報源とするローカルファーストのマインドマップツール。同じデータを異なる視点で描けます。データはローカルに保存されます。",
          "tags": [
            "JavaScript",
            "マインドマップ",
            "ローカルファースト"
          ]
        },
        "en": {
          "title": "Corpus Canvas",
          "desc": "One corpus, many views. A local-first mind mapping tool that treats your corpus as the single source of truth. Draw the same material from different angles; data stays on your device.",
          "tags": [
            "JavaScript",
            "Mind map",
            "Local-first"
          ]
        },
        "ko": {
          "title": "Corpus Canvas",
          "desc": "하나의 데이터, 다양한 시각. 데이터를 유일한 원천으로 삼는 로컬 우선 마인드맵 도구. 같은 자료를 여러 관점으로 그릴 수 있고, 데이터는 기기에 저장됩니다.",
          "tags": [
            "JavaScript",
            "마인드맵",
            "로컬 우선"
          ]
        },
        "es": {
          "title": "Corpus Canvas",
          "desc": "Un corpus, muchas vistas. Una herramienta de mapas mentales local-first que trata tu corpus como única fuente de verdad. Dibuja el mismo material desde distintos ángulos; los datos se quedan en tu dispositivo.",
          "tags": [
            "JavaScript",
            "Mapa mental",
            "Local-first"
          ]
        }
      },
      "github": "https://github.com/alanchan-io/corpus-canvas",
      "detail": "detail.html?id=corpus-canvas",
      "download": "https://github.com/alanchan-io/corpus-canvas/releases/download/v1.5.8/CorpusCanvas-Portable-1.5.8.exe"
    },
    {
      "repo": "claude-notify",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "claude-notify",
          "desc": "Claude 完成任务时发出通知的小工具。",
          "tags": [
            "PowerShell"
          ]
        },
        "zh-TW": {
          "title": "claude-notify",
          "desc": "Claude 完成任務時發出通知嘅小工具。",
          "tags": [
            "PowerShell"
          ]
        },
        "ja": {
          "title": "claude-notify",
          "desc": "Claude がタスクを完了したときに通知する小さなツール。",
          "tags": [
            "PowerShell"
          ]
        },
        "en": {
          "title": "claude-notify",
          "desc": "claude-notify",
          "tags": [
            "PowerShell"
          ]
        },
        "ko": {
          "title": "claude-notify",
          "desc": "Claude가 작업을 완료하면 알림을 보내는 작은 도구.",
          "tags": [
            "PowerShell"
          ]
        },
        "es": {
          "title": "claude-notify",
          "desc": "Pequeña herramienta que avisa cuando Claude termina una tarea.",
          "tags": [
            "PowerShell"
          ]
        }
      },
      "github": "https://github.com/alanchan-io/claude-notify",
      "detail": "detail.html?id=claude-notify",
      "download": "https://github.com/alanchan-io/claude-notify/archive/refs/heads/main.zip"
    },
    {
      "repo": "bitstudy",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "bitstudy",
          "desc": "位元书房 BitStudy — 开放的信息技术电子书库：Python 入门／进阶，四语（繁中・简中・英文・日文），L1–L4。",
          "tags": [
            "Astro"
          ]
        },
        "zh-TW": {
          "title": "bitstudy",
          "desc": "位元書房 BitStudy — 開放的資訊科技電子書庫：Python 入門／進階，四語（繁中・簡中・英文・日文），L1–L4。",
          "tags": [
            "Astro"
          ]
        },
        "ja": {
          "title": "bitstudy",
          "desc": "位元書房 BitStudy — 公開の情報技術電子書庫：Python 入門／進階，四言語（繁体中国語・簡体中国語・英語・日本語），L1–L4。",
          "tags": [
            "Astro"
          ]
        },
        "en": {
          "title": "bitstudy",
          "desc": "BitStudy — An open information technology e-book library: Python: Introduction / Advanced, four languages (Traditional Chinese, Simplified Chinese, English, Japanese), L1–L4.",
          "tags": [
            "Astro"
          ]
        },
        "ko": {
          "title": "bitstudy",
          "desc": "비트서재 BitStudy — 열린 정보기술 전자책 도서관: Python 입문/심화, 4개 언어(번체·간체·영어·일본어), L1–L4.",
          "tags": [
            "Astro"
          ]
        },
        "es": {
          "title": "bitstudy",
          "desc": "BitStudy — biblioteca abierta de libros electrónicos de tecnología de la información: Python introductorio/avanzado, cuatro idiomas (chino tradicional, chino simplificado, inglés, japonés), L1–L4.",
          "tags": [
            "Astro"
          ]
        }
      },
      "github": "https://github.com/alanchan-io/bitstudy",
      "detail": "detail.html?id=bitstudy",
      "download": "https://github.com/alanchan-io/bitstudy/archive/refs/heads/main.zip"
    },
    {
      "repo": "Toolbox",
      "tag": "exe",
      "file": "Toolbox-Setup-1.0.6.exe",
      "i18n": {
        "zh-CN": {
          "title": "Toolbox",
          "desc": "一个多功能的实用工具箱集合，把常用小工具集中在一个地方，方便随时取用。",
          "tags": [
            "JavaScript",
            "工具箱"
          ]
        },
        "zh-TW": {
          "title": "Toolbox",
          "desc": "一個多功能的實用工具箱集合，把常用小工具集中在一個地方，方便隨時取用。",
          "tags": [
            "JavaScript",
            "工具箱"
          ]
        },
        "ja": {
          "title": "Toolbox",
          "desc": "便利なツールをまとめたマルチユーティリティボックス。よく使う小物を一か所に集めて、いつでもすぐに使えます。",
          "tags": [
            "JavaScript",
            "ツールボックス"
          ]
        },
        "en": {
          "title": "Toolbox",
          "desc": "A versatile toolbox that gathers everyday utilities in one place so they're always at hand.",
          "tags": [
            "JavaScript",
            "Toolbox"
          ]
        },
        "ko": {
          "title": "Toolbox",
          "desc": "다양한 유틸리티를 모아둔 실용적인 도구 상자. 자주 쓰는 도구를 한곳에 모아 언제든 꺼내 쓸 수 있습니다.",
          "tags": [
            "JavaScript",
            "도구 상자"
          ]
        },
        "es": {
          "title": "Toolbox",
          "desc": "Una caja de herramientas versátil que reúne utilidades cotidianas en un solo lugar para tenerlas siempre a mano.",
          "tags": [
            "JavaScript",
            "Caja de herramientas"
          ]
        }
      },
      "github": "https://github.com/alanchan-io/Toolbox",
      "detail": "detail.html?id=Toolbox",
      "download": "https://github.com/alanchan-io/Toolbox/releases/download/exe/Toolbox-Setup-1.0.6.exe"
    },
    {
      "repo": "PixelPet",
      "tag": "v1.0.0",
      "file": "PixelPet-zh-CN.exe",
      "i18n": {
        "zh-CN": {
          "title": "PixelPet",
          "desc": "像素风宠物养成模拟器，支持 HTML/CSS/JS 与 C# WebView2 两种版本，提供中文、英文、日文界面。",
          "tags": [
            "JavaScript",
            "C#",
            "游戏"
          ]
        },
        "zh-TW": {
          "title": "PixelPet",
          "desc": "像素風寵物養成模擬器，支援 HTML/CSS/JS 與 C# WebView2 兩種版本，提供中文、英文、日文介面。",
          "tags": [
            "JavaScript",
            "C#",
            "遊戲"
          ]
        },
        "ja": {
          "title": "PixelPet",
          "desc": "ピクセルアートのペット育成シミュレーター。HTML/CSS/JS 版と C# WebView2 版を提供し、日本語・英語・中国語のインターフェースに対応。",
          "tags": [
            "JavaScript",
            "C#",
            "ゲーム"
          ]
        },
        "en": {
          "title": "PixelPet",
          "desc": "A pixel-art pet raising simulator with HTML/CSS/JS and C# WebView2 versions, available in Chinese, English and Japanese.",
          "tags": [
            "JavaScript",
            "C#",
            "Game"
          ]
        },
        "ko": {
          "title": "PixelPet",
          "desc": "픽셀 아트 펫 육성 시뮬레이터. HTML/CSS/JS와 C# WebView2 두 버전을 제공하며 한국어·영어·일본어·중국어 인터페이스를 지원합니다.",
          "tags": [
            "JavaScript",
            "C#",
            "게임"
          ]
        },
        "es": {
          "title": "PixelPet",
          "desc": "Un simulador de crianza de mascotas en pixel art con versiones HTML/CSS/JS y C# WebView2, disponible en chino, inglés, japonés y coreano.",
          "tags": [
            "JavaScript",
            "C#",
            "Juego"
          ]
        }
      },
      "github": "https://github.com/alanchan-io/PixelPet",
      "detail": "detail.html?id=PixelPet",
      "download": "https://github.com/alanchan-io/PixelPet/releases/download/v1.0.0/PixelPet-zh-CN.exe"
    },
    {
      "repo": "Password-Generator",
      "tag": "windows",
      "file": "Secure-Password-Generator-Portable-ZH.exe",
      "i18n": {
        "zh-CN": {
          "title": "密码生成器 Password Generator",
          "desc": "纯本地运行的密码生成器、强度分析器与本地密码库，中英文界面一键切换，数据完全不上传，提供便携版与安装版。",
          "tags": [
            "TypeScript",
            "密码",
            "离线"
          ]
        },
        "zh-TW": {
          "title": "密碼產生器 Password Generator",
          "desc": "純本機執行的密碼產生器、強度分析器與本機密碼庫，中英文介面一鍵切換，資料完全不上傳，提供可攜版與安裝版。",
          "tags": [
            "TypeScript",
            "密碼",
            "離線"
          ]
        },
        "ja": {
          "title": "パスワードジェネレーター",
          "desc": "完全ローカルで動作するパスワードジェネレーター、強度分析ツール、ローカル保管庫。日英中のインターフェースを切り替え可能で、データは一切アップロードされません。ポータブル版とインストール版を用意。",
          "tags": [
            "TypeScript",
            "パスワード",
            "オフライン"
          ]
        },
        "en": {
          "title": "Password Generator",
          "desc": "A fully offline password generator, strength analyzer and local vault. Switch between Chinese, English and Japanese interfaces. Nothing is uploaded. Portable and installer builds available.",
          "tags": [
            "TypeScript",
            "Password",
            "Offline"
          ]
        },
        "ko": {
          "title": "비밀번호 생성기",
          "desc": "완전히 로컬에서 실행되는 비밀번호 생성기·강도 분석기·로컬 금고. 한국어·영어·중국어 인터페이스를 전환할 수 있고, 데이터는 전혀 업로드되지 않습니다. 포터블 버전과 설치 버전을 제공합니다.",
          "tags": [
            "TypeScript",
            "비밀번호",
            "오프라인"
          ]
        },
        "es": {
          "title": "Generador de contraseñas",
          "desc": "Un generador de contraseñas, analizador de fuerza y bóveda local que funciona completamente sin conexión. Cambia entre chino, inglés, japonés, coreano y español. Nada se sube. Incluye versión portable e instalador.",
          "tags": [
            "TypeScript",
            "Contraseña",
            "Sin conexión"
          ]
        }
      },
      "github": "https://github.com/alanchan-io/Password-Generator",
      "detail": "detail.html?id=Password-Generator",
      "download": "https://github.com/alanchan-io/Password-Generator/releases/download/windows/Secure-Password-Generator-Portable-ZH.exe"
    },
    {
      "repo": "Note-app",
      "tag": "Windows",
      "file": "NoteApp-V1.0.0.exe",
      "i18n": {
        "zh-CN": {
          "title": "Note App",
          "desc": "极简的本地优先桌面笔记应用，支持标准化文件命名、内置回收站，并提供可携带的 Windows 版本。",
          "tags": [
            "JavaScript",
            "Electron",
            "笔记"
          ]
        },
        "zh-TW": {
          "title": "Note App",
          "desc": "極簡的本地優先桌面筆記應用程式，支援標準化檔案命名、內建回收桶，並提供可攜式 Windows 版本。",
          "tags": [
            "JavaScript",
            "Electron",
            "筆記"
          ]
        },
        "ja": {
          "title": "Note App",
          "desc": "ミニマルなローカルファーストのデスクトップメモアプリ。ファイル名の標準化、ゴミ箱機能を内蔵し、ポータブル版の Windows ビルドも提供。",
          "tags": [
            "JavaScript",
            "Electron",
            "メモ"
          ]
        },
        "en": {
          "title": "Note App",
          "desc": "A minimalist local-first desktop note app with standardized file naming and a built-in trash bin. A portable Windows build is available.",
          "tags": [
            "JavaScript",
            "Electron",
            "Notes"
          ]
        },
        "ko": {
          "title": "Note App",
          "desc": "미니멀한 로컬 우선 데스크톱 메모 앱. 파일 이름 표준화, 휴지통 기능을 내장하고 포터블 Windows 버전을 제공합니다.",
          "tags": [
            "JavaScript",
            "Electron",
            "메모"
          ]
        },
        "es": {
          "title": "Note App",
          "desc": "Una aplicación de notas de escritorio minimalista y local-first con nombres de archivo estandarizados y papelera integrada. Hay una versión portable para Windows.",
          "tags": [
            "JavaScript",
            "Electron",
            "Notas"
          ]
        }
      },
      "github": "https://github.com/alanchan-io/Note-app",
      "detail": "detail.html?id=Note-app",
      "download": "https://github.com/alanchan-io/Note-app/releases/download/Windows/NoteApp-V1.0.0.exe"
    },
    {
      "repo": "ModelWorkbench",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "ModelWorkbench",
          "desc": "用精炼的图形用户界面从头训练一个小字符级GPT。",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "ModelWorkbench",
          "desc": "從頭開始訓練一個字元層級的小GPT，搭配精煉的GUI。",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "ModelWorkbench",
          "desc": "小さな文字レベルのGPTをきれいなGUIでゼロから訓練する",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "ModelWorkbench",
          "desc": "Train a small character-level GPT from scratch with a polished GUI.",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "ModelWorkbench",
          "desc": "깔끔한 GUI로 작은 문자 단위 GPT를 처음부터 훈련합니다.",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "ModelWorkbench",
          "desc": "Entrena desde cero un GPT pequeño a nivel de caracteres con una GUI cuidada.",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/alanchan-io/ModelWorkbench",
      "detail": "detail.html?id=ModelWorkbench",
      "download": "https://github.com/alanchan-io/ModelWorkbench/archive/refs/heads/main.zip"
    },
    {
      "repo": "LocalMetaClean",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "LocalMetaClean",
          "desc": "本地文件元数据检查和清理工具，支持 JPG、PNG、WebP 和 PDF；Python CLI + Tkinter GUI，不联网、无遥测。",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "LocalMetaClean",
          "desc": "本地檔案元數據檢查同清理工具，支援 JPG、PNG、WebP 同 PDF；Python CLI + Tkinter GUI，唔連網、冇遙測。",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "LocalMetaClean",
          "desc": "ローカルファイルのメタデータ検査・クリーニングツール、JPG・PNG・WebP・PDF 対応；Python CLI + Tkinter GUI、ネットワーク接続なし、テレメトリなし。",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "LocalMetaClean",
          "desc": "Local-only metadata inspector and cleaner for JPG, PNG, WebP and PDF files. Python CLI + Tkinter GUI; no network access, no telemetry.",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "LocalMetaClean",
          "desc": "로컬 파일 메타데이터 검사·정리 도구, JPG·PNG·WebP·PDF 지원; Python CLI + Tkinter GUI, 네트워크 없음, 텔레메트리 없음.",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "LocalMetaClean",
          "desc": "Herramienta local de inspección y limpieza de metadatos para JPG, PNG, WebP y PDF; CLI en Python + GUI Tkinter, sin red ni telemetría.",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/alanchan-io/LocalMetaClean",
      "detail": "detail.html?id=LocalMetaClean",
      "download": "https://github.com/alanchan-io/LocalMetaClean/archive/refs/heads/main.zip"
    },
    {
      "repo": "GhostNote",
      "tag": "v1.1.0",
      "file": "GhostNote-zh-cn-v1.1.0-win-x64.exe",
      "i18n": {
        "zh-CN": {
          "title": "GhostNote",
          "desc": "把一句话刻在桌面上，永远置顶、鼠标穿透的 Windows 小工具。",
          "tags": [
            "C#",
            "WPF",
            "桌面小工具"
          ]
        },
        "zh-TW": {
          "title": "GhostNote",
          "desc": "把一句話刻在桌面上，永遠置頂、滑鼠穿透的 Windows 小工具。",
          "tags": [
            "C#",
            "WPF",
            "桌面小工具"
          ]
        },
        "ja": {
          "title": "GhostNote",
          "desc": "一文をデスクトップに刻み込む、常に最前面でマウスを透過する Windows ユーティリティ。",
          "tags": [
            "C#",
            "WPF",
            "デスクトップガジェット"
          ]
        },
        "en": {
          "title": "GhostNote",
          "desc": "A Windows utility that pins a note onto your desktop — always on top, with mouse clicks passing through.",
          "tags": [
            "C#",
            "WPF",
            "Desktop widget"
          ]
        },
        "ko": {
          "title": "GhostNote",
          "desc": "한 문장을 바탕화면에 새겨 항상 맨 위에 띄우고 마우스는 통과시키는 Windows 유틸리티.",
          "tags": [
            "C#",
            "WPF",
            "데스크톱 위젯"
          ]
        },
        "es": {
          "title": "GhostNote",
          "desc": "Una utilidad de Windows que fija una nota en el escritorio, siempre encima y dejando pasar el ratón a través de ella.",
          "tags": [
            "C#",
            "WPF",
            "Widget de escritorio"
          ]
        }
      },
      "github": "https://github.com/alanchan-io/GhostNote",
      "detail": "detail.html?id=GhostNote",
      "download": "https://github.com/alanchan-io/GhostNote/releases/download/v1.1.0/GhostNote-zh-cn-v1.1.0-win-x64.exe"
    },
    {
      "repo": "GestureOS",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "GestureOS",
          "desc": "GestureOS - 本地手势控制，使用自定义模型",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "GestureOS",
          "desc": "GestureOS - 本地手勢控制搭配自訂模型",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "GestureOS",
          "desc": "GestureOS - カスタムモデルを用いたローカルなジェスチャー制御",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "GestureOS",
          "desc": "GestureOS - local gesture control with custom models",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "GestureOS",
          "desc": "GestureOS - 커스텀 모델을 이용한 로컬 제스처 제어",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "GestureOS",
          "desc": "GestureOS - control por gestos local con modelos personalizados",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/alanchan-io/GestureOS",
      "detail": "detail.html?id=GestureOS",
      "download": "https://github.com/alanchan-io/GestureOS/archive/refs/heads/main.zip"
    },
    {
      "repo": "FileBox",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "FileBox",
          "desc": "本地文件整理工具。",
          "tags": [
            "C#"
          ]
        },
        "zh-TW": {
          "title": "FileBox",
          "desc": "本地檔案整理工具。",
          "tags": [
            "C#"
          ]
        },
        "ja": {
          "title": "FileBox",
          "desc": "ローカルファイル整理ツール。",
          "tags": [
            "C#"
          ]
        },
        "en": {
          "title": "FileBox",
          "desc": "FileBox",
          "tags": [
            "C#"
          ]
        },
        "ko": {
          "title": "FileBox",
          "desc": "로컬 파일 정리 도구.",
          "tags": [
            "C#"
          ]
        },
        "es": {
          "title": "FileBox",
          "desc": "Herramienta local de organización de archivos.",
          "tags": [
            "C#"
          ]
        }
      },
      "github": "https://github.com/alanchan-io/FileBox",
      "detail": "detail.html?id=FileBox",
      "download": "https://github.com/alanchan-io/FileBox/archive/refs/heads/main.zip"
    },
    {
      "repo": "File-Transfer",
      "tag": "windows",
      "file": "LANQuickShare-ZH-Portable.exe",
      "i18n": {
        "zh-CN": {
          "title": "区网快传 File Transfer",
          "desc": "同一 Wi-Fi 下电脑间传文字与任意文件，免登录、免云端。手机浏览器打开网址即可上传和接收，内置 UDP 搜索、手动 IP、拖放传档与记录。",
          "tags": [
            "Python",
            "局域网",
            "文件传输"
          ]
        },
        "zh-TW": {
          "title": "區網快傳 File Transfer",
          "desc": "同一 Wi-Fi 下電腦間傳文字與任意檔案，免登入、免雲端。手機瀏覽器開啟網址即可上傳和接收，內建 UDP 搜尋、手動 IP、拖放傳檔與記錄。",
          "tags": [
            "Python",
            "區域網路",
            "檔案傳輸"
          ]
        },
        "ja": {
          "title": "LAN Quick Share",
          "desc": "同じ Wi-Fi 内で PC 間がテキストや任意のファイルを送受信できるツール。ログインもクラウドも不要。スマホのブラウザで URL を開くだけでアップロード・受信が可能。UDP 検索、手動 IP、ドラッグ＆ドロップ転送、履歴を内蔵。",
          "tags": [
            "Python",
            "ローカルネットワーク",
            "ファイル転送"
          ]
        },
        "en": {
          "title": "LAN Quick Share",
          "desc": "Send text and any files between PCs on the same Wi-Fi — no login, no cloud. Open the URL in a phone browser to upload or receive. Includes UDP discovery, manual IP, drag-and-drop transfers and history.",
          "tags": [
            "Python",
            "LAN",
            "File transfer"
          ]
        },
        "ko": {
          "title": "LAN Quick Share",
          "desc": "같은 Wi-Fi에서 PC 간에 글자와 파일을 주고받습니다. 로그인도 클라우드도 필요 없습니다. 모바일 브라우저로 주소를 열어 업로드·수신할 수 있고, UDP 검색·수동 IP·드래그 앤 드롭·기록 기능을 갖췄습니다.",
          "tags": [
            "Python",
            "근거리 통신망",
            "파일 전송"
          ]
        },
        "es": {
          "title": "LAN Quick Share",
          "desc": "Envía texto y archivos entre PCs en la misma Wi-Fi, sin inicio de sesión ni nube. Abre la URL en el móvil para subir o recibir. Incluye descubrimiento UDP, IP manual, arrastrar y soltar e historial.",
          "tags": [
            "Python",
            "LAN",
            "Transferencia de archivos"
          ]
        }
      },
      "github": "https://github.com/alanchan-io/File-Transfer",
      "detail": "detail.html?id=File-Transfer",
      "download": "https://github.com/alanchan-io/File-Transfer/releases/download/windows/LANQuickShare-ZH-Portable.exe"
    },
    {
      "repo": "CustomTrigger",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "CustomTrigger",
          "desc": "构建本地自动化规则以替代重复操作；完全在设备上运行且无需网络访问。",
          "tags": [
            "C#"
          ]
        },
        "zh-TW": {
          "title": "CustomTrigger",
          "desc": "建立本地自動化規則以取代重複動作；完全在設備上運行，無網路存取。",
          "tags": [
            "C#"
          ]
        },
        "ja": {
          "title": "CustomTrigger",
          "desc": "ローカルの自動化ルールを構築して、繰り返しの操作を置き換え；完全にデバイス上で動作し、ネットワークアクセスなしで。",
          "tags": [
            "C#"
          ]
        },
        "en": {
          "title": "CustomTrigger",
          "desc": "Build local automation rules to replace repetitive actions; runs entirely on-device with no network access.",
          "tags": [
            "C#"
          ]
        },
        "ko": {
          "title": "CustomTrigger",
          "desc": "반복 작업을 대체하는 로컬 자동화 규칙을 만듭니다; 완전히 기기에서 실행되며 네트워크가 필요 없습니다.",
          "tags": [
            "C#"
          ]
        },
        "es": {
          "title": "CustomTrigger",
          "desc": "Crea reglas de automatización locales para sustituir acciones repetitivas; funciona totalmente en el dispositivo, sin red.",
          "tags": [
            "C#"
          ]
        }
      },
      "github": "https://github.com/alanchan-io/CustomTrigger",
      "detail": "detail.html?id=CustomTrigger",
      "download": "https://github.com/alanchan-io/CustomTrigger/archive/refs/heads/main.zip"
    },
    {
      "repo": "ClipHist",
      "tag": "v1.0.0",
      "file": "ClipHist-zh-CN.exe",
      "i18n": {
        "zh-CN": {
          "title": "ClipHist",
          "desc": "轻量 Windows 剪贴板历史工具，纯 Win32，单文件便携版，总体积约 600KB，支持四种界面语言。",
          "tags": [
            "C",
            "剪贴板",
            "Windows"
          ]
        },
        "zh-TW": {
          "title": "ClipHist",
          "desc": "輕量 Windows 剪貼簿歷史工具，純 Win32，單檔可攜版，總體積約 600KB，支援四種介面語言。",
          "tags": [
            "C",
            "剪貼簿",
            "Windows"
          ]
        },
        "ja": {
          "title": "ClipHist",
          "desc": "軽量な Windows クリップボード履歴ツール。純粋な Win32 で、単一ファイルのポータブル版、合計約 600KB、4 言語のインターフェースに対応。",
          "tags": [
            "C",
            "クリップボード",
            "Windows"
          ]
        },
        "en": {
          "title": "ClipHist",
          "desc": "A lightweight Windows clipboard history tool built with pure Win32. Single-file portable build, about 600KB total, with four UI languages.",
          "tags": [
            "C",
            "Clipboard",
            "Windows"
          ]
        },
        "ko": {
          "title": "ClipHist",
          "desc": "가벼운 Windows 클립보드 기록 도구. 순수 Win32, 단일 파일 포터블 버전, 전체 크기 약 600KB, 네 가지 언어 인터페이스를 지원합니다.",
          "tags": [
            "C",
            "클립보드",
            "Windows"
          ]
        },
        "es": {
          "title": "ClipHist",
          "desc": "Una herramienta ligera de historial del portapapeles para Windows hecha con Win32 puro. Ejecutable portable de un solo archivo, unos 600 KB en total, con cuatro idiomas.",
          "tags": [
            "C",
            "Portapapeles",
            "Windows"
          ]
        }
      },
      "github": "https://github.com/alanchan-io/ClipHist",
      "detail": "detail.html?id=ClipHist",
      "download": "https://github.com/alanchan-io/ClipHist/releases/download/v1.0.0/ClipHist-zh-CN.exe"
    },
    {
      "repo": "Chinese-English-bilingual-translation",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "中英双向翻译网页",
          "desc": "极简的单档案中英双向翻译网页，支持中英界面自由切换、一键复制与快捷清空。该项目没有发布安装包，下载按钮提供源码压缩包。",
          "tags": [
            "HTML",
            "翻译",
            "单文件"
          ]
        },
        "zh-TW": {
          "title": "中英雙向翻譯網頁",
          "desc": "極簡的單檔案中英雙向翻譯網頁，支援中英介面自由切換、一鍵複製與快捷清空。該專案沒有發布安裝包，下載按鈕提供原始碼壓縮檔。",
          "tags": [
            "HTML",
            "翻譯",
            "單檔案"
          ]
        },
        "ja": {
          "title": "中英双方向翻訳ページ",
          "desc": "ミニマルな単一ファイルの日中英双方向翻訳ページ。インターフェースの切り替え、ワンクリックコピー、ワンタッチクリアに対応。インストーラーはないため、ダウンロードはソースの ZIP です。",
          "tags": [
            "HTML",
            "翻訳",
            "単一ファイル"
          ]
        },
        "en": {
          "title": "Chinese-English Translation",
          "desc": "A minimalist single-file Chinese-English translation page with switchable interfaces, one-click copy and quick clear. No installer is published; the download is a source ZIP.",
          "tags": [
            "HTML",
            "Translation",
            "Single file"
          ]
        },
        "ko": {
          "title": "한영 번역 웹페이지",
          "desc": "极简 단일 파일 한영·중영 양방향 번역 웹페이지. 인터페이스 전환, 원클릭 복사, 빠른 지우기를 지원합니다. 이 프로젝트는 설치 프로그램이 없어 소스 압축 파일을 다운로드합니다.",
          "tags": [
            "HTML",
            "번역",
            "단일 파일"
          ]
        },
        "es": {
          "title": "Traductor chino-inglés",
          "desc": "Una página web de traducción bidireccional chino-inglés en un solo archivo, con cambio de interfaz, copia con un clic y borrado rápido. No hay instalador; la descarga es un ZIP con el código fuente.",
          "tags": [
            "HTML",
            "Traducción",
            "Archivo único"
          ]
        }
      },
      "github": "https://github.com/alanchan-io/Chinese-English-bilingual-translation",
      "detail": "detail.html?id=Chinese-English-bilingual-translation",
      "download": "https://github.com/alanchan-io/Chinese-English-bilingual-translation/archive/refs/heads/main.zip"
    },
    {
      "repo": "downloads-organizer",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "downloads-organizer",
          "desc": "安全的 Windows 下载文件夹整理工具，Typer CLI + PySide6 GUI。",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "downloads-organizer",
          "desc": "安全嘅 Windows 下載資料夾整理工具，Typer CLI + PySide6 GUI。",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "downloads-organizer",
          "desc": "安全な Windows ダウンロードフォルダ整理ツール、Typer CLI + PySide6 GUI。",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "downloads-organizer",
          "desc": "Safe Windows Downloads folder organizer with Typer CLI and PySide6 GUI",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "downloads-organizer",
          "desc": "안전한 Windows 다운로드 폴더 정리 도구, Typer CLI + PySide6 GUI.",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "downloads-organizer",
          "desc": "Organizador seguro de la carpeta Descargas de Windows con CLI Typer y GUI PySide6.",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/alanchan-io/downloads-organizer",
      "detail": "detail.html?id=downloads-organizer",
      "download": "https://github.com/alanchan-io/downloads-organizer/archive/refs/heads/main.zip"
    },
    {
      "repo": "KeyVault",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "KeyVault",
          "desc": "本地密钥保管工具。",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "KeyVault",
          "desc": "本地金鑰保管工具。",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "KeyVault",
          "desc": "ローカル鍵保管ツール。",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "KeyVault",
          "desc": "KeyVault",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "KeyVault",
          "desc": "로컬 키 보관 도구.",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "KeyVault",
          "desc": "Herramienta local de custodia de claves.",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/alanchan-io/KeyVault",
      "detail": "detail.html?id=KeyVault",
      "download": "https://github.com/alanchan-io/KeyVault/archive/refs/heads/main.zip"
    },
    {
      "repo": "LocalPicPress",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "LocalPicPress",
          "desc": "本地图片压缩工具。",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "LocalPicPress",
          "desc": "本地圖片壓縮工具。",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "LocalPicPress",
          "desc": "ローカル画像圧縮ツール。",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "LocalPicPress",
          "desc": "LocalPicPress",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "LocalPicPress",
          "desc": "로컬 이미지 압축 도구.",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "LocalPicPress",
          "desc": "Herramienta local de compresión de imágenes.",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/alanchan-io/LocalPicPress",
      "detail": "detail.html?id=LocalPicPress",
      "download": "https://github.com/alanchan-io/LocalPicPress/archive/refs/heads/main.zip"
    },
    {
      "repo": "CoreFactory",
      "tag": "v0.4.0",
      "file": "CoreFactory2D.exe",
      "i18n": {
        "zh-CN": {
          "title": "星核工厂：无尽深空",
          "desc": "2D 俯视角异星自动化工厂 × 虫潮生存游戏。采矿、传送带物流、熔炼组装、电力网与逻辑电路，建造自动运转的工厂；定时虫潮来袭时用炮塔防守，向五颗星球与无尽深空扩张。",
          "tags": [
            "C#",
            "自动化",
            "生存"
          ]
        },
        "zh-TW": {
          "title": "星核工廠：無盡深空",
          "desc": "2D 俯視角異星自動化工廠 × 蟲潮生存遊戲。採礦、輸送帶物流、冶煉組裝、電力網與邏輯電路，建造自動運轉的工廠；定時蟲潮來襲時用砲塔防守，向五顆星球與無盡深空擴張。",
          "tags": [
            "C#",
            "自動化",
            "生存"
          ]
        },
        "ja": {
          "title": "コアファクトリー：無限の深宇宙",
          "desc": "2D 見下ろし型の異星自動化ファクトリー × 虫潮サバイバルゲーム。採掘、ベルト輸送、製錬・組み立て、電力網と論理回路で自動工場を築き、定期的な虫の襲来はタレットで防ぎながら五つの惑星へ拡大する。",
          "tags": [
            "C#",
            "自動化",
            "サバイバル"
          ]
        },
        "en": {
          "title": "Core Factory: Infinite Horizon",
          "desc": "A top-down 2D alien automation factory × bug-swarm survival game. Mine ore, build conveyor logistics, smelting and assembly lines, power grids and logic circuits, then defend your empire against timed bug waves across five planets.",
          "tags": [
            "C#",
            "Automation",
            "Survival"
          ]
        },
        "ko": {
          "title": "Core Factory: 무한 심우주",
          "desc": "2D 탑다운 외계 자동화 공장 × 벌레 떼 생존 게임. 채굴, 컨베이어 물류, 제련·조립, 전력망과 논리 회로로 자동 공장을 만들고, 주기적인 벌레 습격을 포탑으로 방어하며 다섯 행성과 무한 심우주로 확장합니다.",
          "tags": [
            "C#",
            "자동화",
            "생존"
          ]
        },
        "es": {
          "title": "Core Factory: Infinite Horizon",
          "desc": "Una fábrica alienígena automatizada × supervivencia de enjambres, en vista cenital 2D. Mina mineral, construye cintas transportadoras, fundición y ensamblaje, redes eléctricas y circuitos lógicos, y defiende tu imperio de oleadas de insectos en cinco planetas.",
          "tags": [
            "C#",
            "Automatización",
            "Supervivencia"
          ]
        }
      },
      "github": "https://github.com/alanchan-io/CoreFactory",
      "detail": "detail.html?id=CoreFactory",
      "download": "https://github.com/alanchan-io/CoreFactory/releases/download/v0.4.0/CoreFactory2D.exe"
    },
    {
      "repo": "TopMostPin",
      "tag": "window",
      "file": "TopMostPin.exe",
      "i18n": {
        "zh-CN": {
          "title": "TopMostPin",
          "desc": "Windows 托盘小工具：Ctrl+Alt+L 一键把指定窗口锁定置顶，并带高亮边框。",
          "tags": [
            "C#",
            "Windows",
            "效率"
          ]
        },
        "zh-TW": {
          "title": "TopMostPin",
          "desc": "Windows 托盤小工具：Ctrl+Alt+L 一鍵把指定視窗鎖定置頂，並帶高亮框線。",
          "tags": [
            "C#",
            "Windows",
            "效率"
          ]
        },
        "ja": {
          "title": "TopMostPin",
          "desc": "Windows トレイユーティリティ。Ctrl+Alt+L で指定ウィンドウを最前面に固定し、ハイライト枠を表示します。",
          "tags": [
            "C#",
            "Windows",
            "生産性"
          ]
        },
        "en": {
          "title": "TopMostPin",
          "desc": "A Windows tray utility: press Ctrl+Alt+L to pin a chosen window on top, with a highlighted border.",
          "tags": [
            "C#",
            "Windows",
            "Productivity"
          ]
        },
        "ko": {
          "title": "TopMostPin",
          "desc": "Windows 트레이 유틸리티: Ctrl+Alt+L로 지정한 창을 한 번에 맨 위에 고정하고 강조 테두리를 표시합니다.",
          "tags": [
            "C#",
            "Windows",
            "생산성"
          ]
        },
        "es": {
          "title": "TopMostPin",
          "desc": "Una utilidad de bandeja para Windows: pulsa Ctrl+Alt+L para fijar una ventana elegida en primer plano, con un borde resaltado.",
          "tags": [
            "C#",
            "Windows",
            "Productividad"
          ]
        }
      },
      "github": "https://github.com/alanchan-io/TopMostPin",
      "detail": "detail.html?id=TopMostPin",
      "download": "https://github.com/alanchan-io/TopMostPin/releases/download/window/TopMostPin.exe"
    },
    {
      "repo": "Axima-DOCS",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "Axima-DOCS",
          "desc": "Axima 项目文档 / Documentation for the Axima open-source project series",
          "tags": [
            "HTML"
          ]
        },
        "zh-TW": {
          "title": "Axima-DOCS",
          "desc": "Axima 项目文档 / Documentation for the Axima open-source project series",
          "tags": [
            "HTML"
          ]
        },
        "ja": {
          "title": "Axima-DOCS",
          "desc": "Axima 项目文档 / Documentation for the Axima open-source project series",
          "tags": [
            "HTML"
          ]
        },
        "en": {
          "title": "Axima-DOCS",
          "desc": "Axima 项目文档 / Documentation for the Axima open-source project series",
          "tags": [
            "HTML"
          ]
        },
        "ko": {
          "title": "Axima-DOCS",
          "desc": "Axima 项目文档 / Documentation for the Axima open-source project series",
          "tags": [
            "HTML"
          ]
        },
        "es": {
          "title": "Axima-DOCS",
          "desc": "Axima 项目文档 / Documentation for the Axima open-source project series",
          "tags": [
            "HTML"
          ]
        }
      },
      "github": "https://github.com/axima-io/Axima-DOCS",
      "detail": "detail.html?id=Axima-DOCS",
      "download": "https://github.com/axima-io/Axima-DOCS/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-workflow",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-workflow",
          "desc": "Verifiable workflow engine: hash-chained receipts and atomic rollback",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-workflow",
          "desc": "Verifiable workflow engine: hash-chained receipts and atomic rollback",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-workflow",
          "desc": "Verifiable workflow engine: hash-chained receipts and atomic rollback",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-workflow",
          "desc": "Verifiable workflow engine: hash-chained receipts and atomic rollback",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-workflow",
          "desc": "Verifiable workflow engine: hash-chained receipts and atomic rollback",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-workflow",
          "desc": "Verifiable workflow engine: hash-chained receipts and atomic rollback",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-workflow",
      "detail": "detail.html?id=axima-workflow",
      "download": "https://github.com/axima-io/axima-workflow/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-suite",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-suite",
          "desc": "End-to-end reproducible benchmark for all Axima compression modules",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-suite",
          "desc": "End-to-end reproducible benchmark for all Axima compression modules",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-suite",
          "desc": "End-to-end reproducible benchmark for all Axima compression modules",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-suite",
          "desc": "End-to-end reproducible benchmark for all Axima compression modules",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-suite",
          "desc": "End-to-end reproducible benchmark for all Axima compression modules",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-suite",
          "desc": "End-to-end reproducible benchmark for all Axima compression modules",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-suite",
      "detail": "detail.html?id=axima-suite",
      "download": "https://github.com/axima-io/axima-suite/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-stream",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-stream",
          "desc": "Axima 流式可验证压缩",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-stream",
          "desc": "Axima 流式可验证压缩",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-stream",
          "desc": "Axima 流式可验证压缩",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-stream",
          "desc": "Axima 流式可验证压缩",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-stream",
          "desc": "Axima 流式可验证压缩",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-stream",
          "desc": "Axima 流式可验证压缩",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-stream",
      "detail": "detail.html?id=axima-stream",
      "download": "https://github.com/axima-io/axima-stream/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-standard",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-standard",
          "desc": "Axima 可验证压缩标准：契约、评分规范、兼容性检查、证书",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-standard",
          "desc": "Axima 可验证压缩标准：契约、评分规范、兼容性检查、证书",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-standard",
          "desc": "Axima 可验证压缩标准：契约、评分规范、兼容性检查、证书",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-standard",
          "desc": "Axima 可验证压缩标准：契约、评分规范、兼容性检查、证书",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-standard",
          "desc": "Axima 可验证压缩标准：契约、评分规范、兼容性检查、证书",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-standard",
          "desc": "Axima 可验证压缩标准：契约、评分规范、兼容性检查、证书",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-standard",
      "detail": "detail.html?id=axima-standard",
      "download": "https://github.com/axima-io/axima-standard/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-reversible",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-reversible",
          "desc": "字典编码 + 差分编码 + varint，压缩后 100% 还原——逐字可验证，零信息损失。",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-reversible",
          "desc": "字典编码 + 差分编码 + varint，压缩后 100% 还原——逐字可验证，零信息损失。",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-reversible",
          "desc": "字典编码 + 差分编码 + varint，压缩后 100% 还原——逐字可验证，零信息损失。",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-reversible",
          "desc": "字典编码 + 差分编码 + varint，压缩后 100% 还原——逐字可验证，零信息损失。",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-reversible",
          "desc": "字典编码 + 差分编码 + varint，压缩后 100% 还原——逐字可验证，零信息损失。",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-reversible",
          "desc": "字典编码 + 差分编码 + varint，压缩后 100% 还原——逐字可验证，零信息损失。",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-reversible",
      "detail": "detail.html?id=axima-reversible",
      "download": "https://github.com/axima-io/axima-reversible/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-rag",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rag",
          "desc": "Axima 核心技术 - 零成本可验证检索（BM25、文档切块、可解释贡献、无 embedding）",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-rag",
          "desc": "Axima 核心技术 - 零成本可验证检索（BM25、文档切块、可解释贡献、无 embedding）",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-rag",
          "desc": "Axima 核心技术 - 零成本可验证检索（BM25、文档切块、可解释贡献、无 embedding）",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-rag",
          "desc": "Axima 核心技术 - 零成本可验证检索（BM25、文档切块、可解释贡献、无 embedding）",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-rag",
          "desc": "Axima 核心技术 - 零成本可验证检索（BM25、文档切块、可解释贡献、无 embedding）",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-rag",
          "desc": "Axima 核心技术 - 零成本可验证检索（BM25、文档切块、可解释贡献、无 embedding）",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-rag",
      "detail": "detail.html?id=axima-rag",
      "download": "https://github.com/axima-io/axima-rag/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-proof",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-proof",
          "desc": "Axima 可验证证据链：hash 承诺+语料/算法指纹+Merkle 链，防篡改",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-proof",
          "desc": "Axima 可验证证据链：hash 承诺+语料/算法指纹+Merkle 链，防篡改",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-proof",
          "desc": "Axima 可验证证据链：hash 承诺+语料/算法指纹+Merkle 链，防篡改",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-proof",
          "desc": "Axima 可验证证据链：hash 承诺+语料/算法指纹+Merkle 链，防篡改",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-proof",
          "desc": "Axima 可验证证据链：hash 承诺+语料/算法指纹+Merkle 链，防篡改",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-proof",
          "desc": "Axima 可验证证据链：hash 承诺+语料/算法指纹+Merkle 链，防篡改",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-proof",
      "detail": "detail.html?id=axima-proof",
      "download": "https://github.com/axima-io/axima-proof/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-os",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-os",
          "desc": "OS core and Agent task scheduler with real workflow data",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-os",
          "desc": "OS core and Agent task scheduler with real workflow data",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-os",
          "desc": "OS core and Agent task scheduler with real workflow data",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-os",
          "desc": "OS core and Agent task scheduler with real workflow data",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-os",
          "desc": "OS core and Agent task scheduler with real workflow data",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-os",
          "desc": "OS core and Agent task scheduler with real workflow data",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-os",
      "detail": "detail.html?id=axima-os",
      "download": "https://github.com/axima-io/axima-os/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-opt",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-opt",
          "desc": "梯度下降/模拟退火/遗传算法/贪心+动态规划——AI 嘅「求解」引擎，纯标准库自研。",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-opt",
          "desc": "梯度下降/模拟退火/遗传算法/贪心+动态规划——AI 嘅「求解」引擎，纯标准库自研。",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-opt",
          "desc": "梯度下降/模拟退火/遗传算法/贪心+动态规划——AI 嘅「求解」引擎，纯标准库自研。",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-opt",
          "desc": "梯度下降/模拟退火/遗传算法/贪心+动态规划——AI 嘅「求解」引擎，纯标准库自研。",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-opt",
          "desc": "梯度下降/模拟退火/遗传算法/贪心+动态规划——AI 嘅「求解」引擎，纯标准库自研。",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-opt",
          "desc": "梯度下降/模拟退火/遗传算法/贪心+动态规划——AI 嘅「求解」引擎，纯标准库自研。",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-opt",
      "detail": "detail.html?id=axima-opt",
      "download": "https://github.com/axima-io/axima-opt/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-mcp",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-mcp",
          "desc": "Axima MCP server: compression as a service over Model Context Protocol",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-mcp",
          "desc": "Axima MCP server: compression as a service over Model Context Protocol",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-mcp",
          "desc": "Axima MCP server: compression as a service over Model Context Protocol",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-mcp",
          "desc": "Axima MCP server: compression as a service over Model Context Protocol",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-mcp",
          "desc": "Axima MCP server: compression as a service over Model Context Protocol",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-mcp",
          "desc": "Axima MCP server: compression as a service over Model Context Protocol",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-mcp",
      "detail": "detail.html?id=axima-mcp",
      "download": "https://github.com/axima-io/axima-mcp/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-linalg",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-linalg",
          "desc": "向量/矩阵运算 + TF-IDF 向量化，纯标准库自研，支撑检索同相似度计算。",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-linalg",
          "desc": "向量/矩阵运算 + TF-IDF 向量化，纯标准库自研，支撑检索同相似度计算。",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-linalg",
          "desc": "向量/矩阵运算 + TF-IDF 向量化，纯标准库自研，支撑检索同相似度计算。",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-linalg",
          "desc": "向量/矩阵运算 + TF-IDF 向量化，纯标准库自研，支撑检索同相似度计算。",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-linalg",
          "desc": "向量/矩阵运算 + TF-IDF 向量化，纯标准库自研，支撑检索同相似度计算。",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-linalg",
          "desc": "向量/矩阵运算 + TF-IDF 向量化，纯标准库自研，支撑检索同相似度计算。",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-linalg",
      "detail": "detail.html?id=axima-linalg",
      "download": "https://github.com/axima-io/axima-linalg/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-kb",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-kb",
          "desc": "实体识别 + 关系抽取 + 三元组图谱 + 图查询，纯标准库自研，无需模型/API。",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-kb",
          "desc": "实体识别 + 关系抽取 + 三元组图谱 + 图查询，纯标准库自研，无需模型/API。",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-kb",
          "desc": "实体识别 + 关系抽取 + 三元组图谱 + 图查询，纯标准库自研，无需模型/API。",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-kb",
          "desc": "实体识别 + 关系抽取 + 三元组图谱 + 图查询，纯标准库自研，无需模型/API。",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-kb",
          "desc": "实体识别 + 关系抽取 + 三元组图谱 + 图查询，纯标准库自研，无需模型/API。",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-kb",
          "desc": "实体识别 + 关系抽取 + 三元组图谱 + 图查询，纯标准库自研，无需模型/API。",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-kb",
      "detail": "detail.html?id=axima-kb",
      "download": "https://github.com/axima-io/axima-kb/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-hierarchical",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-hierarchical",
          "desc": "按重要性分层（骨架→要点→细节），budget 决定展开到哪一层。",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-hierarchical",
          "desc": "按重要性分层（骨架→要点→细节），budget 决定展开到哪一层。",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-hierarchical",
          "desc": "按重要性分层（骨架→要点→细节），budget 决定展开到哪一层。",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-hierarchical",
          "desc": "按重要性分层（骨架→要点→细节），budget 决定展开到哪一层。",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-hierarchical",
          "desc": "按重要性分层（骨架→要点→细节），budget 决定展开到哪一层。",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-hierarchical",
          "desc": "按重要性分层（骨架→要点→细节），budget 决定展开到哪一层。",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-hierarchical",
      "detail": "detail.html?id=axima-hierarchical",
      "download": "https://github.com/axima-io/axima-hierarchical/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-ds",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-ds",
          "desc": "四个计算机科学经典数据结构，纯标准库自研：Merkle Tree / Bloom Filter / 一致性哈希 / HyperLogLog。",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-ds",
          "desc": "四个计算机科学经典数据结构，纯标准库自研：Merkle Tree / Bloom Filter / 一致性哈希 / HyperLogLog。",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-ds",
          "desc": "四个计算机科学经典数据结构，纯标准库自研：Merkle Tree / Bloom Filter / 一致性哈希 / HyperLogLog。",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-ds",
          "desc": "四个计算机科学经典数据结构，纯标准库自研：Merkle Tree / Bloom Filter / 一致性哈希 / HyperLogLog。",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-ds",
          "desc": "四个计算机科学经典数据结构，纯标准库自研：Merkle Tree / Bloom Filter / 一致性哈希 / HyperLogLog。",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-ds",
          "desc": "四个计算机科学经典数据结构，纯标准库自研：Merkle Tree / Bloom Filter / 一致性哈希 / HyperLogLog。",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-ds",
      "detail": "detail.html?id=axima-ds",
      "download": "https://github.com/axima-io/axima-ds/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-diff",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-diff",
          "desc": "Myers 最少编辑脚本 + 可验证 patch——代码/文档版本对比，纯标准库自研。",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-diff",
          "desc": "Myers 最少编辑脚本 + 可验证 patch——代码/文档版本对比，纯标准库自研。",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-diff",
          "desc": "Myers 最少编辑脚本 + 可验证 patch——代码/文档版本对比，纯标准库自研。",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-diff",
          "desc": "Myers 最少编辑脚本 + 可验证 patch——代码/文档版本对比，纯标准库自研。",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-diff",
          "desc": "Myers 最少编辑脚本 + 可验证 patch——代码/文档版本对比，纯标准库自研。",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-diff",
          "desc": "Myers 最少编辑脚本 + 可验证 patch——代码/文档版本对比，纯标准库自研。",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-diff",
      "detail": "detail.html?id=axima-diff",
      "download": "https://github.com/axima-io/axima-diff/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-db",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-db",
          "desc": "B+树索引 + 表存储 + 查询 + 事务 + 持久化——「再高一层」嘅系统级技术，纯标准库自研。",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-db",
          "desc": "B+树索引 + 表存储 + 查询 + 事务 + 持久化——「再高一层」嘅系统级技术，纯标准库自研。",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-db",
          "desc": "B+树索引 + 表存储 + 查询 + 事务 + 持久化——「再高一层」嘅系统级技术，纯标准库自研。",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-db",
          "desc": "B+树索引 + 表存储 + 查询 + 事务 + 持久化——「再高一层」嘅系统级技术，纯标准库自研。",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-db",
          "desc": "B+树索引 + 表存储 + 查询 + 事务 + 持久化——「再高一层」嘅系统级技术，纯标准库自研。",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-db",
          "desc": "B+树索引 + 表存储 + 查询 + 事务 + 持久化——「再高一层」嘅系统级技术，纯标准库自研。",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-db",
      "detail": "detail.html?id=axima-db",
      "download": "https://github.com/axima-io/axima-db/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-corpus",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-corpus",
          "desc": "固定真实语料（分场景）+ 跨模块对比协议：所有压缩模块用同一份语料、同一把尺，数字真正可比。",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-corpus",
          "desc": "固定真实语料（分场景）+ 跨模块对比协议：所有压缩模块用同一份语料、同一把尺，数字真正可比。",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-corpus",
          "desc": "固定真实语料（分场景）+ 跨模块对比协议：所有压缩模块用同一份语料、同一把尺，数字真正可比。",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-corpus",
          "desc": "固定真实语料（分场景）+ 跨模块对比协议：所有压缩模块用同一份语料、同一把尺，数字真正可比。",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-corpus",
          "desc": "固定真实语料（分场景）+ 跨模块对比协议：所有压缩模块用同一份语料、同一把尺，数字真正可比。",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-corpus",
          "desc": "固定真实语料（分场景）+ 跨模块对比协议：所有压缩模块用同一份语料、同一把尺，数字真正可比。",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-corpus",
      "detail": "detail.html?id=axima-corpus",
      "download": "https://github.com/axima-io/axima-corpus/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-compress-quality",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-compress-quality",
          "desc": "用确定性算法提高保真度：语义去重 + 贪心最大覆盖，真实对比、数字不虚报。",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-compress-quality",
          "desc": "用确定性算法提高保真度：语义去重 + 贪心最大覆盖，真实对比、数字不虚报。",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-compress-quality",
          "desc": "用确定性算法提高保真度：语义去重 + 贪心最大覆盖，真实对比、数字不虚报。",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-compress-quality",
          "desc": "用确定性算法提高保真度：语义去重 + 贪心最大覆盖，真实对比、数字不虚报。",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-compress-quality",
          "desc": "用确定性算法提高保真度：语义去重 + 贪心最大覆盖，真实对比、数字不虚报。",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-compress-quality",
          "desc": "用确定性算法提高保真度：语义去重 + 贪心最大覆盖，真实对比、数字不虚报。",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-compress-quality",
      "detail": "detail.html?id=axima-compress-quality",
      "download": "https://github.com/axima-io/axima-compress-quality/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-compress-doc",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-compress-doc",
          "desc": "Axima 结构感知文档压缩：保留标题/列表，丢弃正文",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-compress-doc",
          "desc": "Axima 结构感知文档压缩：保留标题/列表，丢弃正文",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-compress-doc",
          "desc": "Axima 结构感知文档压缩：保留标题/列表，丢弃正文",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-compress-doc",
          "desc": "Axima 结构感知文档压缩：保留标题/列表，丢弃正文",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-compress-doc",
          "desc": "Axima 结构感知文档压缩：保留标题/列表，丢弃正文",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-compress-doc",
          "desc": "Axima 结构感知文档压缩：保留标题/列表，丢弃正文",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-compress-doc",
      "detail": "detail.html?id=axima-compress-doc",
      "download": "https://github.com/axima-io/axima-compress-doc/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-compress-data",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-compress-data",
          "desc": "Axima 类型保真结构化数据压缩：list 不变 dict 键",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-compress-data",
          "desc": "Axima 类型保真结构化数据压缩：list 不变 dict 键",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-compress-data",
          "desc": "Axima 类型保真结构化数据压缩：list 不变 dict 键",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-compress-data",
          "desc": "Axima 类型保真结构化数据压缩：list 不变 dict 键",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-compress-data",
          "desc": "Axima 类型保真结构化数据压缩：list 不变 dict 键",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-compress-data",
          "desc": "Axima 类型保真结构化数据压缩：list 不变 dict 键",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-compress-data",
      "detail": "detail.html?id=axima-compress-data",
      "download": "https://github.com/axima-io/axima-compress-data/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-compress-code",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-compress-code",
          "desc": "Axima 符号感知代码压缩：保留签名/依赖，函数体用 ... 替代",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-compress-code",
          "desc": "Axima 符号感知代码压缩：保留签名/依赖，函数体用 ... 替代",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-compress-code",
          "desc": "Axima 符号感知代码压缩：保留签名/依赖，函数体用 ... 替代",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-compress-code",
          "desc": "Axima 符号感知代码压缩：保留签名/依赖，函数体用 ... 替代",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-compress-code",
          "desc": "Axima 符号感知代码压缩：保留签名/依赖，函数体用 ... 替代",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-compress-code",
          "desc": "Axima 符号感知代码压缩：保留签名/依赖，函数体用 ... 替代",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-compress-code",
      "detail": "detail.html?id=axima-compress-code",
      "download": "https://github.com/axima-io/axima-compress-code/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-compress",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-compress",
          "desc": "Axima 统一可验证压缩：Flux 机制 + 代码/文档/数据适配器",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-compress",
          "desc": "Axima 统一可验证压缩：Flux 机制 + 代码/文档/数据适配器",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-compress",
          "desc": "Axima 统一可验证压缩：Flux 机制 + 代码/文档/数据适配器",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-compress",
          "desc": "Axima 统一可验证压缩：Flux 机制 + 代码/文档/数据适配器",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-compress",
          "desc": "Axima 统一可验证压缩：Flux 机制 + 代码/文档/数据适配器",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-compress",
          "desc": "Axima 统一可验证压缩：Flux 机制 + 代码/文档/数据适配器",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-compress",
      "detail": "detail.html?id=axima-compress",
      "download": "https://github.com/axima-io/axima-compress/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-compiler",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-compiler",
          "desc": "词法分析 → Pratt 解析 → AST → 字节码 → 栈式 VM——跳出 AI 嘅编译原理核心，纯标准库自研。",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-compiler",
          "desc": "词法分析 → Pratt 解析 → AST → 字节码 → 栈式 VM——跳出 AI 嘅编译原理核心，纯标准库自研。",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-compiler",
          "desc": "词法分析 → Pratt 解析 → AST → 字节码 → 栈式 VM——跳出 AI 嘅编译原理核心，纯标准库自研。",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-compiler",
          "desc": "词法分析 → Pratt 解析 → AST → 字节码 → 栈式 VM——跳出 AI 嘅编译原理核心，纯标准库自研。",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-compiler",
          "desc": "词法分析 → Pratt 解析 → AST → 字节码 → 栈式 VM——跳出 AI 嘅编译原理核心，纯标准库自研。",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-compiler",
          "desc": "词法分析 → Pratt 解析 → AST → 字节码 → 栈式 VM——跳出 AI 嘅编译原理核心，纯标准库自研。",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-compiler",
      "detail": "detail.html?id=axima-compiler",
      "download": "https://github.com/axima-io/axima-compiler/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-cli",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-cli",
          "desc": "Axima 统一命令行入口（命令注册表、分发、内置命令、插件发现）",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-cli",
          "desc": "Axima 统一命令行入口（命令注册表、分发、内置命令、插件发现）",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-cli",
          "desc": "Axima 统一命令行入口（命令注册表、分发、内置命令、插件发现）",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-cli",
          "desc": "Axima 统一命令行入口（命令注册表、分发、内置命令、插件发现）",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-cli",
          "desc": "Axima 统一命令行入口（命令注册表、分发、内置命令、插件发现）",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-cli",
          "desc": "Axima 统一命令行入口（命令注册表、分发、内置命令、插件发现）",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-cli",
      "detail": "detail.html?id=axima-cli",
      "download": "https://github.com/axima-io/axima-cli/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-cjk",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-cjk",
          "desc": "Axima 核心技术 - CJK 分词与压缩优化（词典分词、n-gram、频率统计、CJK 切分）",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-cjk",
          "desc": "Axima 核心技术 - CJK 分词与压缩优化（词典分词、n-gram、频率统计、CJK 切分）",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-cjk",
          "desc": "Axima 核心技术 - CJK 分词与压缩优化（词典分词、n-gram、频率统计、CJK 切分）",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-cjk",
          "desc": "Axima 核心技术 - CJK 分词与压缩优化（词典分词、n-gram、频率统计、CJK 切分）",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-cjk",
          "desc": "Axima 核心技术 - CJK 分词与压缩优化（词典分词、n-gram、频率统计、CJK 切分）",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-cjk",
          "desc": "Axima 核心技术 - CJK 分词与压缩优化（词典分词、n-gram、频率统计、CJK 切分）",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-cjk",
      "detail": "detail.html?id=axima-cjk",
      "download": "https://github.com/axima-io/axima-cjk/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-bpe",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-bpe",
          "desc": "真正的 Byte-Pair Encoding：从语料学合并规则，encode/decode 100% 可逆。",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-bpe",
          "desc": "真正的 Byte-Pair Encoding：从语料学合并规则，encode/decode 100% 可逆。",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-bpe",
          "desc": "真正的 Byte-Pair Encoding：从语料学合并规则，encode/decode 100% 可逆。",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-bpe",
          "desc": "真正的 Byte-Pair Encoding：从语料学合并规则，encode/decode 100% 可逆。",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-bpe",
          "desc": "真正的 Byte-Pair Encoding：从语料学合并规则，encode/decode 100% 可逆。",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-bpe",
          "desc": "真正的 Byte-Pair Encoding：从语料学合并规则，encode/decode 100% 可逆。",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-bpe",
      "detail": "detail.html?id=axima-bpe",
      "download": "https://github.com/axima-io/axima-bpe/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-benchmark",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-benchmark",
          "desc": "Axima 真实可复现压缩基准：独立计算保真率、不接受自报数字",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-benchmark",
          "desc": "Axima 真实可复现压缩基准：独立计算保真率、不接受自报数字",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-benchmark",
          "desc": "Axima 真实可复现压缩基准：独立计算保真率、不接受自报数字",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-benchmark",
          "desc": "Axima 真实可复现压缩基准：独立计算保真率、不接受自报数字",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-benchmark",
          "desc": "Axima 真实可复现压缩基准：独立计算保真率、不接受自报数字",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-benchmark",
          "desc": "Axima 真实可复现压缩基准：独立计算保真率、不接受自报数字",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-benchmark",
      "detail": "detail.html?id=axima-benchmark",
      "download": "https://github.com/axima-io/axima-benchmark/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-automata",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-automata",
          "desc": "Axima 自动机引擎：DFA/NFA/子集构造/最小化",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-automata",
          "desc": "Axima 自动机引擎：DFA/NFA/子集构造/最小化",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-automata",
          "desc": "Axima 自动机引擎：DFA/NFA/子集构造/最小化",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-automata",
          "desc": "Axima 自动机引擎：DFA/NFA/子集构造/最小化",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-automata",
          "desc": "Axima 自动机引擎：DFA/NFA/子集构造/最小化",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-automata",
          "desc": "Axima 自动机引擎：DFA/NFA/子集构造/最小化",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-automata",
      "detail": "detail.html?id=axima-automata",
      "download": "https://github.com/axima-io/axima-automata/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-audit",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-audit",
          "desc": "append-only 事件日志：每条 Agent 行为带 hash 链，篡改或删除都会断链。",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-audit",
          "desc": "append-only 事件日志：每条 Agent 行为带 hash 链，篡改或删除都会断链。",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-audit",
          "desc": "append-only 事件日志：每条 Agent 行为带 hash 链，篡改或删除都会断链。",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-audit",
          "desc": "append-only 事件日志：每条 Agent 行为带 hash 链，篡改或删除都会断链。",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-audit",
          "desc": "append-only 事件日志：每条 Agent 行为带 hash 链，篡改或删除都会断链。",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-audit",
          "desc": "append-only 事件日志：每条 Agent 行为带 hash 链，篡改或删除都会断链。",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-audit",
      "detail": "detail.html?id=axima-audit",
      "download": "https://github.com/axima-io/axima-audit/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-agent-trace",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-agent-trace",
          "desc": "Axima 系列 - Agent 执行轨迹记录（LLM/工具调用、token、耗时、JSONL 导出）",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-agent-trace",
          "desc": "Axima 系列 - Agent 执行轨迹记录（LLM/工具调用、token、耗时、JSONL 导出）",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-agent-trace",
          "desc": "Axima 系列 - Agent 执行轨迹记录（LLM/工具调用、token、耗时、JSONL 导出）",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-agent-trace",
          "desc": "Axima 系列 - Agent 执行轨迹记录（LLM/工具调用、token、耗时、JSONL 导出）",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-agent-trace",
          "desc": "Axima 系列 - Agent 执行轨迹记录（LLM/工具调用、token、耗时、JSONL 导出）",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-agent-trace",
          "desc": "Axima 系列 - Agent 执行轨迹记录（LLM/工具调用、token、耗时、JSONL 导出）",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-agent-trace",
      "detail": "detail.html?id=axima-agent-trace",
      "download": "https://github.com/axima-io/axima-agent-trace/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-agent-redact",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-agent-redact",
          "desc": "Axima 确定性脱敏：送 LLM 前脱敏密钥/token/PII，可验证",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-agent-redact",
          "desc": "Axima 确定性脱敏：送 LLM 前脱敏密钥/token/PII，可验证",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-agent-redact",
          "desc": "Axima 确定性脱敏：送 LLM 前脱敏密钥/token/PII，可验证",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-agent-redact",
          "desc": "Axima 确定性脱敏：送 LLM 前脱敏密钥/token/PII，可验证",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-agent-redact",
          "desc": "Axima 确定性脱敏：送 LLM 前脱敏密钥/token/PII，可验证",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-agent-redact",
          "desc": "Axima 确定性脱敏：送 LLM 前脱敏密钥/token/PII，可验证",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-agent-redact",
      "detail": "detail.html?id=axima-agent-redact",
      "download": "https://github.com/axima-io/axima-agent-redact/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-agent-prompt",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-agent-prompt",
          "desc": "Axima 系列 - 提示词管理（版本化、变量插值、A/B 分流、JSON 持久化）",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-agent-prompt",
          "desc": "Axima 系列 - 提示词管理（版本化、变量插值、A/B 分流、JSON 持久化）",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-agent-prompt",
          "desc": "Axima 系列 - 提示词管理（版本化、变量插值、A/B 分流、JSON 持久化）",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-agent-prompt",
          "desc": "Axima 系列 - 提示词管理（版本化、变量插值、A/B 分流、JSON 持久化）",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-agent-prompt",
          "desc": "Axima 系列 - 提示词管理（版本化、变量插值、A/B 分流、JSON 持久化）",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-agent-prompt",
          "desc": "Axima 系列 - 提示词管理（版本化、变量插值、A/B 分流、JSON 持久化）",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-agent-prompt",
      "detail": "detail.html?id=axima-agent-prompt",
      "download": "https://github.com/axima-io/axima-agent-prompt/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-agent-plan",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-agent-plan",
          "desc": "Axima 系列 - 任务分解与规划（DAG、拓扑排序、环检测、就绪步骤、JSON 持久化）",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-agent-plan",
          "desc": "Axima 系列 - 任务分解与规划（DAG、拓扑排序、环检测、就绪步骤、JSON 持久化）",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-agent-plan",
          "desc": "Axima 系列 - 任务分解与规划（DAG、拓扑排序、环检测、就绪步骤、JSON 持久化）",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-agent-plan",
          "desc": "Axima 系列 - 任务分解与规划（DAG、拓扑排序、环检测、就绪步骤、JSON 持久化）",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-agent-plan",
          "desc": "Axima 系列 - 任务分解与规划（DAG、拓扑排序、环检测、就绪步骤、JSON 持久化）",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-agent-plan",
          "desc": "Axima 系列 - 任务分解与规划（DAG、拓扑排序、环检测、就绪步骤、JSON 持久化）",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-agent-plan",
      "detail": "detail.html?id=axima-agent-plan",
      "download": "https://github.com/axima-io/axima-agent-plan/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-agent-harness",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-agent-harness",
          "desc": "补现有 `eval_harness.py` 两个真实缺口：CJK 感知 token 计数 + 可验证评测结果。",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-agent-harness",
          "desc": "补现有 `eval_harness.py` 两个真实缺口：CJK 感知 token 计数 + 可验证评测结果。",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-agent-harness",
          "desc": "补现有 `eval_harness.py` 两个真实缺口：CJK 感知 token 计数 + 可验证评测结果。",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-agent-harness",
          "desc": "补现有 `eval_harness.py` 两个真实缺口：CJK 感知 token 计数 + 可验证评测结果。",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-agent-harness",
          "desc": "补现有 `eval_harness.py` 两个真实缺口：CJK 感知 token 计数 + 可验证评测结果。",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-agent-harness",
          "desc": "补现有 `eval_harness.py` 两个真实缺口：CJK 感知 token 计数 + 可验证评测结果。",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-agent-harness",
      "detail": "detail.html?id=axima-agent-harness",
      "download": "https://github.com/axima-io/axima-agent-harness/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-agent-flow",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-agent-flow",
          "desc": "Axima 系列 - 工作流编排（顺序执行、失败停止、检查点、断点续跑）",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-agent-flow",
          "desc": "Axima 系列 - 工作流编排（顺序执行、失败停止、检查点、断点续跑）",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-agent-flow",
          "desc": "Axima 系列 - 工作流编排（顺序执行、失败停止、检查点、断点续跑）",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-agent-flow",
          "desc": "Axima 系列 - 工作流编排（顺序执行、失败停止、检查点、断点续跑）",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-agent-flow",
          "desc": "Axima 系列 - 工作流编排（顺序执行、失败停止、检查点、断点续跑）",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-agent-flow",
          "desc": "Axima 系列 - 工作流编排（顺序执行、失败停止、检查点、断点续跑）",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-agent-flow",
      "detail": "detail.html?id=axima-agent-flow",
      "download": "https://github.com/axima-io/axima-agent-flow/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-agent-eval",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-agent-eval",
          "desc": "Axima 系列 - 在线评估与质量门禁（规则化输出检查、结构化结果）",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-agent-eval",
          "desc": "Axima 系列 - 在线评估与质量门禁（规则化输出检查、结构化结果）",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-agent-eval",
          "desc": "Axima 系列 - 在线评估与质量门禁（规则化输出检查、结构化结果）",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-agent-eval",
          "desc": "Axima 系列 - 在线评估与质量门禁（规则化输出检查、结构化结果）",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-agent-eval",
          "desc": "Axima 系列 - 在线评估与质量门禁（规则化输出检查、结构化结果）",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-agent-eval",
          "desc": "Axima 系列 - 在线评估与质量门禁（规则化输出检查、结构化结果）",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-agent-eval",
      "detail": "detail.html?id=axima-agent-eval",
      "download": "https://github.com/axima-io/axima-agent-eval/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-agent-cost",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-agent-cost",
          "desc": "Axima 系列 - Token 成本预算控制（模型定价、用量跟踪、预算限额）",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-agent-cost",
          "desc": "Axima 系列 - Token 成本预算控制（模型定价、用量跟踪、预算限额）",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-agent-cost",
          "desc": "Axima 系列 - Token 成本预算控制（模型定价、用量跟踪、预算限额）",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-agent-cost",
          "desc": "Axima 系列 - Token 成本预算控制（模型定价、用量跟踪、预算限额）",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-agent-cost",
          "desc": "Axima 系列 - Token 成本预算控制（模型定价、用量跟踪、预算限额）",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-agent-cost",
          "desc": "Axima 系列 - Token 成本预算控制（模型定价、用量跟踪、预算限额）",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-agent-cost",
      "detail": "detail.html?id=axima-agent-cost",
      "download": "https://github.com/axima-io/axima-agent-cost/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-agent-cache",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-agent-cache",
          "desc": "Axima 系列 - LLM 响应缓存（确定性 key、TTL、内存/文件缓存、无 pickle）",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-agent-cache",
          "desc": "Axima 系列 - LLM 响应缓存（确定性 key、TTL、内存/文件缓存、无 pickle）",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-agent-cache",
          "desc": "Axima 系列 - LLM 响应缓存（确定性 key、TTL、内存/文件缓存、无 pickle）",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-agent-cache",
          "desc": "Axima 系列 - LLM 响应缓存（确定性 key、TTL、内存/文件缓存、无 pickle）",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-agent-cache",
          "desc": "Axima 系列 - LLM 响应缓存（确定性 key、TTL、内存/文件缓存、无 pickle）",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-agent-cache",
          "desc": "Axima 系列 - LLM 响应缓存（确定性 key、TTL、内存/文件缓存、无 pickle）",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-agent-cache",
      "detail": "detail.html?id=axima-agent-cache",
      "download": "https://github.com/axima-io/axima-agent-cache/archive/refs/heads/main.zip"
    },
    {
      "repo": "axima-info",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-info",
          "desc": "熵/互信息/KL 散度/交叉熵——Axima「可验证压缩」嘅数学根基，纯标准库自研。",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-info",
          "desc": "熵/互信息/KL 散度/交叉熵——Axima「可验证压缩」嘅数学根基，纯标准库自研。",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-info",
          "desc": "熵/互信息/KL 散度/交叉熵——Axima「可验证压缩」嘅数学根基，纯标准库自研。",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-info",
          "desc": "熵/互信息/KL 散度/交叉熵——Axima「可验证压缩」嘅数学根基，纯标准库自研。",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-info",
          "desc": "熵/互信息/KL 散度/交叉熵——Axima「可验证压缩」嘅数学根基，纯标准库自研。",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-info",
          "desc": "熵/互信息/KL 散度/交叉熵——Axima「可验证压缩」嘅数学根基，纯标准库自研。",
          "tags": [
            "Python"
          ]
        }
      },
      "github": "https://github.com/axima-io/axima-info",
      "detail": "detail.html?id=axima-info",
      "download": "https://github.com/axima-io/axima-info/archive/refs/heads/main.zip"
    }
  ],
  "articles": [
    {
      "date": "2026-12-22",
      "cat": "tutorial",
      "detail": "articles/ai-agent-projects.html",
      "i18n": {
        "zh-CN": {
          "title": "怎样用 AI agent 做项目不失控：实用守则",
          "excerpt": "拆细任务、讲清限制、Git 做安全网、自己验证：用 AI 帮忙写 code 而不失控的守则。",
          "content": "<p>完整内容见文章页。</p>"
        },
        "zh-TW": {
          "title": "如何使用 AI agent 做項目而不失控：實用守則",
          "excerpt": "拆小任務、講清限制、Git 做安全網、自己驗證：用 AI 幫手寫 code 而不失控的守則。",
          "content": "<p>完整內容見文章頁。</p>"
        },
        "ja": {
          "title": "AIエージェントでプロジェクトを進めて暴走させないための実用ルール",
          "excerpt": "タスクを小さく分け、制限を明確にし、Gitを安全網にして、自分で検証する：AIにコードを手伝わせても制御を失わないためのルール。",
          "content": "<p>全文は記事ページをご覧ください。</p>"
        },
        "en": {
          "title": "Using AI agents on projects without losing control",
          "excerpt": "Small tasks, clear limits, Git as a safety net, and verifying everything yourself.",
          "content": "<p>See the article page for the full text.</p>"
        },
        "ko": {
          "title": "AI 에이전트로 프로젝트를 진행하며 통제력을 잃지 않는 실용 수칙",
          "excerpt": "작업을 작게 나누고, 제한을 명확히 하고, Git을 안전망으로 삼고, 직접 검증하기: AI의 코딩 도움을 받으면서도 통제력을 잃지 않는 수칙.",
          "content": "<p>전체 내용은 기사 페이지를 참조하세요.</p>"
        },
        "es": {
          "title": "Usar agentes de IA en proyectos sin perder el control: reglas prácticas",
          "excerpt": "Tareas pequeñas, límites claros, Git como red de seguridad y verificarlo todo uno mismo.",
          "content": "<p>Consulta la página del artículo para ver el texto completo.</p>"
        }
      }
    },
    {
      "date": "2026-12-22",
      "cat": "tutorial",
      "detail": "articles/git-and-github.html",
      "i18n": {
        "zh-CN": {
          "title": "如何用好 Git 和 GitHub：初学者实用教学",
          "excerpt": "Git 和 GitHub 的分别、日常流程、commit 习惯、branch 和 PR、.gitignore、README、Actions 和 Pages。",
          "content": "<p>完整内容见文章页。</p>"
        },
        "zh-TW": {
          "title": "如何用好 Git 和 GitHub：初學者實用教學",
          "excerpt": "Git 和 GitHub 的分別、日常流程、commit 習慣、branch 和 PR、.gitignore、README、Actions 和 Pages。",
          "content": "<p>完整內容見文章頁。</p>"
        },
        "ja": {
          "title": "GitとGitHubを使いこなす：初心者向け実用チュートリアル",
          "excerpt": "GitとGitHubの違い、日常のワークフロー、commitの習慣、branchとPR、.gitignore、README、Actions、Pages。",
          "content": "<p>全文は記事ページをご覧ください。</p>"
        },
        "en": {
          "title": "Using Git and GitHub well: a practical beginner tutorial",
          "excerpt": "Git vs GitHub, the daily workflow, commit habits, branches and PRs, .gitignore, README, Actions and Pages.",
          "content": "<p>See the article page for the full text.</p>"
        },
        "ko": {
          "title": "Git과 GitHub 잘 쓰기: 초보자를 위한 실용 튜토리얼",
          "excerpt": "Git과 GitHub의 차이, 일상 워크플로, commit 습관, branch와 PR, .gitignore, README, Actions, Pages.",
          "content": "<p>전체 내용은 기사 페이지를 참조하세요.</p>"
        },
        "es": {
          "title": "Usar bien Git y GitHub: tutorial práctico para principiantes",
          "excerpt": "Git frente a GitHub, el flujo de trabajo diario, hábitos de commit, ramas y PR, .gitignore, README, Actions y Pages.",
          "content": "<p>Consulta la página del artículo para ver el texto completo.</p>"
        }
      }
    },
    {
      "date": "2026-12-22",
      "cat": "notes",
      "detail": "articles/about-alan-chan.html",
      "i18n": {
        "zh-CN": {
          "title": "开源小工具怎样开始：由一个小问题做起",
          "excerpt": "由一个小问题开始做本地优先小工具、学习项目和 AI/WebGPU 实验的笔记。",
          "content": "<p>完整内容见文章页。</p>"
        },
        "zh-TW": {
          "title": "開源小工具如何開始：從一個小問題做起",
          "excerpt": "由一個小問題開始做本地優先小工具、學習項目和 AI/WebGPU 實驗的筆記。",
          "content": "<p>完整內容見文章頁。</p>"
        },
        "ja": {
          "title": "オープンソースの小さなツールの始め方：小さな問題から",
          "excerpt": "小さな問題からローカル優先ツール、学習プロジェクト、AI/WebGPU実験を始めるメモ。",
          "content": "<p>全文は記事ページをご覧ください。</p>"
        },
        "en": {
          "title": "Starting an open-source tool from one small problem",
          "excerpt": "Notes on starting local-first tools, learning projects and AI/WebGPU experiments from one small problem.",
          "content": "<p>See the article page for the full text.</p>"
        },
        "ko": {
          "title": "오픈소스 작은 도구 시작하기: 작은 문제 하나에서",
          "excerpt": "작은 문제 하나에서 로컬 우선 도구, 학습 프로젝트, AI/WebGPU 실험을 시작하는 메모.",
          "content": "<p>전체 내용은 기사 페이지를 참조하세요.</p>"
        },
        "es": {
          "title": "Cómo empezar una herramienta de código abierto: desde un problema pequeño",
          "excerpt": "Notas sobre empezar herramientas locales, proyectos de aprendizaje y experimentos de IA/WebGPU desde un problema pequeño.",
          "content": "<p>Consulta la página del artículo para ver el texto completo.</p>"
        }
      }
    },
    {
      "date": "2026-12-22",
      "cat": "notes",
      "detail": "articles/webgpu-notes.html",
      "i18n": {
        "zh-CN": {
          "title": "WebGPU 入门笔记：浏览器里面的即时图形",
          "excerpt": "WGSL、compute shader 和浏览器即时图形的基础概念笔记。",
          "content": "<p>完整内容见文章页。</p>"
        },
        "zh-TW": {
          "title": "WebGPU 入門筆記：瀏覽器中的即時圖形",
          "excerpt": "WGSL、compute shader 和瀏覽器即時圖形的基礎概念筆記。",
          "content": "<p>完整內容見文章頁。</p>"
        },
        "ja": {
          "title": "WebGPU入門ノート：ブラウザ内のリアルタイムグラフィックス",
          "excerpt": "WGSL、compute shader、ブラウザ内リアルタイムグラフィックスの基礎概念メモ。",
          "content": "<p>全文は記事ページをご覧ください。</p>"
        },
        "en": {
          "title": "WebGPU notes: real-time graphics in the browser",
          "excerpt": "Notes on WGSL, compute shaders and real-time graphics basics in the browser.",
          "content": "<p>See the article page for the full text.</p>"
        },
        "ko": {
          "title": "WebGPU 입문 노트: 브라우저 속 실시간 그래픽",
          "excerpt": "WGSL, compute shader, 브라우저 실시간 그래픽의 기초 개념 메모.",
          "content": "<p>전체 내용은 기사 페이지를 참조하세요.</p>"
        },
        "es": {
          "title": "Notas introductorias sobre WebGPU: gráficos en tiempo real en el navegador",
          "excerpt": "Notas sobre conceptos básicos de WGSL, compute shaders y gráficos en tiempo real en el navegador.",
          "content": "<p>Consulta la página del artículo para ver el texto completo.</p>"
        }
      }
    },
    {
      "date": "2026-12-22",
      "cat": "notes",
      "detail": "articles/what-is-axima.html",
      "i18n": {
        "zh-CN": {
          "title": "Axima 是什么？上下文压缩、AI agent 和 WebGPU 实验",
          "excerpt": "Axima 是上下文压缩、AI agent 和 PrismRT WebGPU 渲染的实验，只是我众多项目其中一个。",
          "content": "<p>完整内容见文章页。</p>"
        },
        "zh-TW": {
          "title": "Axima 是什麼？上下文壓縮、AI agent 與 WebGPU 實驗",
          "excerpt": "Axima 是上下文壓縮、AI agent 和 PrismRT WebGPU 渲染的實驗，只是我眾多項目其中一個。",
          "content": "<p>完整內容見文章頁。</p>"
        },
        "ja": {
          "title": "Aximaとは？コンテキスト圧縮、AIエージェント、WebGPUの実験",
          "excerpt": "Aximaはコンテキスト圧縮、AIエージェント、PrismRT WebGPUレンダリングの実験で、数あるプロジェクトの一つです。",
          "content": "<p>全文は記事ページをご覧ください。</p>"
        },
        "en": {
          "title": "What is Axima? Context compression, AI agents and WebGPU experiments",
          "excerpt": "Axima is my experiment in context compression, AI agents and PrismRT WebGPU rendering — one project among many.",
          "content": "<p>See the article page for the full text.</p>"
        },
        "ko": {
          "title": "Axima란 무엇인가? 컨텍스트 압축, AI 에이전트, WebGPU 실험",
          "excerpt": "Axima는 컨텍스트 압축, AI 에이전트, PrismRT WebGPU 렌더링 실험으로, 여러 프로젝트 중 하나입니다.",
          "content": "<p>전체 내용은 기사 페이지를 참조하세요.</p>"
        },
        "es": {
          "title": "¿Qué es Axima? Compresión de contexto, agentes de IA y experimentos WebGPU",
          "excerpt": "Axima es un experimento de compresión de contexto, agentes de IA y renderizado WebGPU PrismRT, uno entre muchos proyectos.",
          "content": "<p>Consulta la página del artículo para ver el texto completo.</p>"
        }
      }
    }
  ],
  "projectCount": 97
};
DATA.projects.forEach(p => {
  /* Axima 系列已搬入 axima-io 團體，其餘項目仍在個人帳號 */
  const owner = /^axima/i.test(p.repo) ? "https://github.com/axima-io" : G;
  p.github = owner + "/" + p.repo;
  p.detail = "detail.html?id=" + encodeURIComponent(p.repo);
  p.download = p.tag
    ? owner + "/" + p.repo + "/releases/download/" + p.tag + "/" + p.file
    : owner + "/" + p.repo + "/archive/refs/heads/main.zip";
});
DATA.articles.forEach((a, i) => { if (!a.detail) a.detail = "article.html?i=" + i; });
