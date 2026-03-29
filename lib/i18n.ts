export type Locale = "en" | "ja" | "zh";

export interface Translations {
  companyName: string;
  nav: {
    about: string;
    projects: string;
    contact: string;
    sayHi: string;
  };
  hero: {
    badge: string;
    tagline1: string;
    tagline2: string;
    description: string;
    viewProjects: string;
    getInTouch: string;
    scroll: string;
  };
  about: {
    label: string;
    title1: string;
    title2: string;
    p1: string;
    p2: string;
    highlights: {
      focusLabel: string;
      focusValue: string;
      locationLabel: string;
      locationValue: string;
      statusLabel: string;
      statusValue: string;
    };
    companyLabel: string;
    companySubtitle: string;
  };
  projects: {
    label: string;
    title1: string;
    title2: string;
    description: string;
    githubBefore: string;
    githubAfter: string;
    statusLabels: {
      released: string;
      live: string;
      comingSoon: string;
    };
    items: {
      atsusamu: { description: string; category: string };
      thoughtArticulator: { description: string; category: string };
      nemuke: { description: string; category: string };
      japanSeasons: { description: string; category: string };
    };
  };
  contact: {
    label: string;
    title1: string;
    title2: string;
    description: string;
    copyEmail: string;
    copied: string;
    basedIn: string;
    available: string;
    socialLabels: {
      twitter: string;
      email: string;
      github: string;
    };
  };
  footer: {
    legal: string;
    privacy: string;
  };
  legal: {
    title: string;
    description: string;
    back: string;
  };
  privacy: {
    title: string;
    description: string;
    back: string;
  };
  notFound: {
    title: string;
    description: string;
    backHome: string;
  };
}

export const translations: Record<Locale, Translations> = {
  en: {
    companyName: "KoS LLC",
    nav: {
      about: "About",
      projects: "Projects",
      contact: "Contact",
      sayHi: "Say Hi →",
    },
    hero: {
      badge: "AI Software Engineer & Founder · Japan",
      tagline1: "Ship fast.",
      tagline2: "Solve real problems.",
      description:
        "Japan-based software engineer building AI-powered apps and multi-agent systems. From React Native mobile apps to Next.js web platforms — turning ideas into products people actually use.",
      viewProjects: "View Projects",
      getInTouch: "Get in Touch",
      scroll: "Scroll",
    },
    about: {
      label: "About",
      title1: "Building things",
      title2: "that matter.",
      p1: "Software Engineer and founder of KoS LLC. I build AI-powered products and design multi-agent systems that automate real workflows — not demos, but tools people actually use every day.",
      p2: "Passionate about AI agents, LLM orchestration, and bringing autonomous systems into production. From mobile apps to AI-driven platforms, I ship fast and iterate with real users. Currently focused on AI adoption strategy and building the next generation of intelligent tools.",
      highlights: {
        focusLabel: "Focus",
        focusValue: "AI Agents & Apps",
        locationLabel: "Location",
        locationValue: "Japan",
        statusLabel: "Status",
        statusValue: "Building",
      },
      companyLabel: "Company",
      companySubtitle: "KoS LLC · dokos.dev",
    },
    projects: {
      label: "Projects",
      title1: "Things I've",
      title2: "built.",
      description:
        "From weather apps to AI journaling tools — real products shipped to real users.",
      githubBefore: "More projects on",
      githubAfter: "",
      statusLabels: {
        released: "App Store",
        live: "Live",
        comingSoon: "Coming Soon",
      },
      items: {
        atsusamu: {
          description:
            "A weather app that suggests daily outfits based on feels-like temperature and your personal cold/heat sensitivity. Uses AI to learn your preferences over time.",
          category: "Weather / Lifestyle",
        },
        thoughtArticulator: {
          description:
            "An AI-powered journaling app that helps you articulate your thoughts clearly through conversational prompts. Think better. Write better.",
          category: "Productivity / AI",
        },
        nemuke: {
          description: "Something new is in the works. Stay tuned.",
          category: "Coming Soon",
        },
        japanSeasons: {
          description:
            "REST API for Japanese seasonal data: cherry blossom forecasts, autumn foliage tracking, and festival listings. Built for AI agents and developers.",
          category: "API / SaaS",
        },
      },
    },
    contact: {
      label: "Contact",
      title1: "Let's",
      title2: "connect.",
      description:
        "Have an idea, a question, or just want to say hi? I'm always open to conversations about interesting problems.",
      copyEmail: "Copy Email Address",
      copied: "✓ Copied!",
      basedIn: "Based in Japan",
      available: "Available for collaboration",
      socialLabels: {
        twitter: "X / Twitter",
        email: "Email",
        github: "GitHub",
      },
    },
    footer: {
      legal: "Legal",
      privacy: "Privacy",
    },
    legal: {
      title: "Legal",
      description: "Legal information for KoS LLC. Content coming soon.",
      back: "← Back",
    },
    privacy: {
      title: "Privacy Policy",
      description: "Privacy policy for KoS LLC. Content coming soon.",
      back: "← Back",
    },
    notFound: {
      title: "You found the void.",
      description: "This page doesn't exist. Maybe it ships in the next version.",
      backHome: "← Back to Home",
    },
  },

  ja: {
    companyName: "合同会社ＫｏＳ",
    nav: {
      about: "私について",
      projects: "プロジェクト",
      contact: "連絡先",
      sayHi: "話しかける →",
    },
    hero: {
      badge: "ソフトウェアエンジニア & 創業者 · 日本",
      tagline1: "速く届ける。",
      tagline2: "本当の課題を解決する。",
      description:
        "モバイルからウェブまで、意味のあるアプリを作る。アイデアを実際に使われるプロダクトへ。",
      viewProjects: "プロジェクトを見る",
      getInTouch: "連絡する",
      scroll: "スクロール",
    },
    about: {
      label: "私について",
      title1: "意味のあるものを",
      title2: "作り続ける。",
      p1: "合同会社ＫｏＳの代表ソフトウェアエンジニア。AIを活用したプロダクトを開発し、実際のワークフローを自動化するマルチエージェントシステムを設計しています。デモではなく、毎日使われるツールを作ります。",
      p2: "AIエージェント、LLMオーケストレーション、自律システムの実用化に情熱を持っています。モバイルアプリからAI駆動プラットフォームまで、素早く出荷し実ユーザーとともに改善します。現在はAI導入戦略と次世代インテリジェントツールの開発に注力しています。",
      highlights: {
        focusLabel: "フォーカス",
        focusValue: "AIエージェント & アプリ",
        locationLabel: "所在地",
        locationValue: "日本",
        statusLabel: "ステータス",
        statusValue: "開発中",
      },
      companyLabel: "会社",
      companySubtitle: "合同会社ＫｏＳ · dokos.dev",
    },
    projects: {
      label: "プロジェクト",
      title1: "これまでに",
      title2: "作ったもの。",
      description:
        "天気アプリからAIジャーナリングツールまで — 実際のユーザーに届けたプロダクト。",
      githubBefore: "GitHub",
      githubAfter: "でもっとプロジェクトを見る",
      statusLabels: {
        released: "App Store",
        live: "公開中",
        comingSoon: "近日公開",
      },
      items: {
        atsusamu: {
          description:
            "体感温度と個人の寒暑感に基づいてコーディネートを提案する天気アプリ。AIが好みを学習して提案を最適化します。",
          category: "天気 / ライフスタイル",
        },
        thoughtArticulator: {
          description:
            "会話形式のプロンプトで思考を明確に言語化するAIジャーナリングアプリ。より深く考え、より上手に書く。",
          category: "生産性 / AI",
        },
        nemuke: {
          description: "新しいものを作っています。お楽しみに。",
          category: "近日公開",
        },
        japanSeasons: {
          description:
            "桜の開花予測、紅葉追跡、祭り検索など日本の季節データを提供するREST API。AIエージェントと開発者向け。",
          category: "API / SaaS",
        },
      },
    },
    contact: {
      label: "連絡先",
      title1: "つながり",
      title2: "ましょう。",
      description:
        "アイデアや質問、気軽な挨拶でも歓迎です。面白い課題についていつでも話し合います。",
      copyEmail: "メールアドレスをコピー",
      copied: "✓ コピーしました！",
      basedIn: "日本在住",
      available: "コラボレーション受付中",
      socialLabels: {
        twitter: "X / Twitter",
        email: "メール",
        github: "GitHub",
      },
    },
    footer: {
      legal: "法的情報",
      privacy: "プライバシー",
    },
    legal: {
      title: "法的情報",
      description: "合同会社ＫｏＳの法的情報。近日公開予定。",
      back: "← 戻る",
    },
    privacy: {
      title: "プライバシーポリシー",
      description: "合同会社ＫｏＳのプライバシーポリシー。近日公開予定。",
      back: "← 戻る",
    },
    notFound: {
      title: "虚空を見つけた。",
      description: "このページは存在しません。次のバージョンでリリースされるかも。",
      backHome: "← ホームに戻る",
    },
  },

  zh: {
    companyName: "KoS LLC",
    nav: {
      about: "关于",
      projects: "项目",
      contact: "联系",
      sayHi: "打招呼 →",
    },
    hero: {
      badge: "软件工程师 & 创始人 · 日本",
      tagline1: "快速交付。",
      tagline2: "解决真正的问题。",
      description:
        "从移动端到网页，构建有意义的应用。将想法转化为人们真正使用的产品。",
      viewProjects: "查看项目",
      getInTouch: "联系我",
      scroll: "滚动",
    },
    about: {
      label: "关于",
      title1: "构建",
      title2: "有意义的事。",
      p1: "软件工程师兼 KoS LLC 创始人。我构建 AI 驱动的产品，设计能自动化真实工作流程的多智能体系统——不是演示，而是人们每天都在使用的工具。",
      p2: "热衷于 AI 智能体、LLM 编排以及将自治系统投入生产。从移动应用到 AI 驱动平台，我快速交付并与真实用户共同迭代。目前专注于 AI 落地策略和下一代智能工具的构建。",
      highlights: {
        focusLabel: "专注领域",
        focusValue: "AI 智能体 & 应用",
        locationLabel: "所在地",
        locationValue: "日本",
        statusLabel: "状态",
        statusValue: "构建中",
      },
      companyLabel: "公司",
      companySubtitle: "KoS LLC · dokos.dev",
    },
    projects: {
      label: "项目",
      title1: "我构建的",
      title2: "作品。",
      description:
        "从天气应用到 AI 日记工具——真实产品，交付给真实用户。",
      githubBefore: "更多项目在",
      githubAfter: "",
      statusLabels: {
        released: "App Store",
        live: "已上线",
        comingSoon: "即将推出",
      },
      items: {
        atsusamu: {
          description:
            "一款根据体感温度和个人冷热敏感度推荐每日穿搭的天气应用。AI 随时间学习您的偏好。",
          category: "天气 / 生活",
        },
        thoughtArticulator: {
          description:
            "一款 AI 驱动的日记应用，通过对话式提示帮助您清晰表达思想。思考更深，写作更好。",
          category: "效率 / AI",
        },
        nemuke: {
          description: "新项目正在开发中，敬请期待。",
          category: "即将推出",
        },
        japanSeasons: {
          description:
            "提供日本季节数据的REST API：樱花开花预测、红叶追踪、节日搜索。专为AI代理和开发者打造。",
          category: "API / SaaS",
        },
      },
    },
    contact: {
      label: "联系",
      title1: "保持",
      title2: "联系。",
      description:
        "有想法、有问题，或只是想打个招呼？我随时欢迎关于有趣问题的交流。",
      copyEmail: "复制邮箱地址",
      copied: "✓ 已复制！",
      basedIn: "位于日本",
      available: "欢迎合作",
      socialLabels: {
        twitter: "X / Twitter",
        email: "邮件",
        github: "GitHub",
      },
    },
    footer: {
      legal: "法律信息",
      privacy: "隐私",
    },
    legal: {
      title: "法律信息",
      description: "KoS LLC 的法律信息。内容即将上线。",
      back: "← 返回",
    },
    privacy: {
      title: "隐私政策",
      description: "KoS LLC 的隐私政策。内容即将上线。",
      back: "← 返回",
    },
    notFound: {
      title: "你发现了虚空。",
      description: "这个页面不存在。也许会在下个版本发布。",
      backHome: "← 返回首页",
    },
  },
};
