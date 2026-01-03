// Internationalization system with auto language detection

export type Language = 'pt' | 'en';

export interface Translations {
  // Navigation
  nav: {
    home: string;
    features: string;
    gallery: string;
    pricing: string;
    admin: string;
    login: string;
    logout: string;
  };
  // Hero Section
  hero: {
    title: string;
    subtitle: string;
    cta: string;
    ctaSecondary: string;
  };
  // Features
  features: {
    title: string;
    subtitle: string;
    feature1: {
      title: string;
      description: string;
    };
    feature2: {
      title: string;
      description: string;
    };
    feature3: {
      title: string;
      description: string;
    };
    feature4: {
      title: string;
      description: string;
    };
  };
  // Character Builder
  builder: {
    title: string;
    subtitle: string;
    step1: string;
    step2: string;
    step3: string;
    step4: string;
  };
  // Gallery
  gallery: {
    title: string;
    subtitle: string;
    viewAll: string;
  };
  // Pricing
  pricing: {
    title: string;
    subtitle: string;
    free: {
      name: string;
      price: string;
      features: string[];
      cta: string;
    };
    pro: {
      name: string;
      price: string;
      features: string[];
      cta: string;
    };
    enterprise: {
      name: string;
      price: string;
      features: string[];
      cta: string;
    };
  };
  // Footer
  footer: {
    description: string;
    links: string;
    social: string;
    copyright: string;
  };
  // Admin
  admin: {
    title: string;
    dashboard: string;
    users: string;
    characters: string;
    settings: string;
    stats: {
      totalUsers: string;
      totalCharacters: string;
      activeToday: string;
      revenue: string;
    };
    login: {
      title: string;
      email: string;
      password: string;
      submit: string;
      error: string;
    };
  };
  // Common
  common: {
    loading: string;
    error: string;
    success: string;
    save: string;
    cancel: string;
    delete: string;
    edit: string;
    create: string;
  };
}

const translations: Record<Language, Translations> = {
  pt: {
    nav: {
      home: 'Início',
      features: 'Recursos',
      gallery: 'Galeria',
      pricing: 'Preços',
      admin: 'Admin',
      login: 'Entrar',
      logout: 'Sair',
    },
    hero: {
      title: 'Crie Personagens Épicos',
      subtitle: 'A plataforma definitiva para criar personagens únicos para seus jogos. Texturas profissionais, customização infinita.',
      cta: 'Começar Agora',
      ctaSecondary: 'Ver Galeria',
    },
    features: {
      title: 'Recursos Poderosos',
      subtitle: 'Tudo que você precisa para criar personagens incríveis',
      feature1: {
        title: 'Editor 3D Avançado',
        description: 'Modele seus personagens em tempo real com nosso editor 3D intuitivo e poderoso.',
      },
      feature2: {
        title: 'Texturas HD',
        description: 'Biblioteca com milhares de texturas em alta definição para dar vida aos seus personagens.',
      },
      feature3: {
        title: 'Exportação Universal',
        description: 'Exporte para qualquer engine: Unity, Unreal, Godot e muito mais.',
      },
      feature4: {
        title: 'IA Generativa',
        description: 'Use inteligência artificial para gerar variações únicas automaticamente.',
      },
    },
    builder: {
      title: 'Construtor de Personagens',
      subtitle: 'Crie seu herói em 4 passos simples',
      step1: 'Escolha a Base',
      step2: 'Customize o Corpo',
      step3: 'Adicione Equipamentos',
      step4: 'Finalize e Exporte',
    },
    gallery: {
      title: 'Galeria de Criações',
      subtitle: 'Veja o que nossa comunidade está criando',
      viewAll: 'Ver Todos',
    },
    pricing: {
      title: 'Planos e Preços',
      subtitle: 'Escolha o plano ideal para você',
      free: {
        name: 'Grátis',
        price: 'R$ 0',
        features: ['5 personagens/mês', 'Texturas básicas', 'Exportação PNG', 'Suporte por email'],
        cta: 'Começar Grátis',
      },
      pro: {
        name: 'Pro',
        price: 'R$ 49',
        features: ['Personagens ilimitados', 'Todas as texturas HD', 'Todos os formatos', 'Suporte prioritário', 'IA Generativa'],
        cta: 'Assinar Pro',
      },
      enterprise: {
        name: 'Enterprise',
        price: 'Personalizado',
        features: ['Tudo do Pro', 'API dedicada', 'White-label', 'Suporte 24/7', 'Treinamento'],
        cta: 'Falar com Vendas',
      },
    },
    footer: {
      description: 'A plataforma líder em criação de personagens para games.',
      links: 'Links Úteis',
      social: 'Redes Sociais',
      copyright: '© 2024 CharacterForge. Todos os direitos reservados.',
    },
    admin: {
      title: 'Painel Administrativo',
      dashboard: 'Dashboard',
      users: 'Usuários',
      characters: 'Personagens',
      settings: 'Configurações',
      stats: {
        totalUsers: 'Total de Usuários',
        totalCharacters: 'Total de Personagens',
        activeToday: 'Ativos Hoje',
        revenue: 'Receita Mensal',
      },
      login: {
        title: 'Login Admin',
        email: 'Email',
        password: 'Senha',
        submit: 'Entrar',
        error: 'Email ou senha inválidos',
      },
    },
    common: {
      loading: 'Carregando...',
      error: 'Ocorreu um erro',
      success: 'Sucesso!',
      save: 'Salvar',
      cancel: 'Cancelar',
      delete: 'Excluir',
      edit: 'Editar',
      create: 'Criar',
    },
  },
  en: {
    nav: {
      home: 'Home',
      features: 'Features',
      gallery: 'Gallery',
      pricing: 'Pricing',
      admin: 'Admin',
      login: 'Login',
      logout: 'Logout',
    },
    hero: {
      title: 'Create Epic Characters',
      subtitle: 'The ultimate platform for creating unique characters for your games. Professional textures, infinite customization.',
      cta: 'Get Started',
      ctaSecondary: 'View Gallery',
    },
    features: {
      title: 'Powerful Features',
      subtitle: 'Everything you need to create amazing characters',
      feature1: {
        title: 'Advanced 3D Editor',
        description: 'Model your characters in real-time with our intuitive and powerful 3D editor.',
      },
      feature2: {
        title: 'HD Textures',
        description: 'Library with thousands of high-definition textures to bring your characters to life.',
      },
      feature3: {
        title: 'Universal Export',
        description: 'Export to any engine: Unity, Unreal, Godot and more.',
      },
      feature4: {
        title: 'Generative AI',
        description: 'Use artificial intelligence to automatically generate unique variations.',
      },
    },
    builder: {
      title: 'Character Builder',
      subtitle: 'Create your hero in 4 simple steps',
      step1: 'Choose Base',
      step2: 'Customize Body',
      step3: 'Add Equipment',
      step4: 'Finalize & Export',
    },
    gallery: {
      title: 'Creation Gallery',
      subtitle: 'See what our community is creating',
      viewAll: 'View All',
    },
    pricing: {
      title: 'Plans & Pricing',
      subtitle: 'Choose the ideal plan for you',
      free: {
        name: 'Free',
        price: '$0',
        features: ['5 characters/month', 'Basic textures', 'PNG export', 'Email support'],
        cta: 'Start Free',
      },
      pro: {
        name: 'Pro',
        price: '$9.99',
        features: ['Unlimited characters', 'All HD textures', 'All formats', 'Priority support', 'Generative AI'],
        cta: 'Subscribe Pro',
      },
      enterprise: {
        name: 'Enterprise',
        price: 'Custom',
        features: ['Everything in Pro', 'Dedicated API', 'White-label', '24/7 support', 'Training'],
        cta: 'Contact Sales',
      },
    },
    footer: {
      description: 'The leading platform for game character creation.',
      links: 'Useful Links',
      social: 'Social Media',
      copyright: '© 2024 CharacterForge. All rights reserved.',
    },
    admin: {
      title: 'Admin Panel',
      dashboard: 'Dashboard',
      users: 'Users',
      characters: 'Characters',
      settings: 'Settings',
      stats: {
        totalUsers: 'Total Users',
        totalCharacters: 'Total Characters',
        activeToday: 'Active Today',
        revenue: 'Monthly Revenue',
      },
      login: {
        title: 'Admin Login',
        email: 'Email',
        password: 'Password',
        submit: 'Login',
        error: 'Invalid email or password',
      },
    },
    common: {
      loading: 'Loading...',
      error: 'An error occurred',
      success: 'Success!',
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit',
      create: 'Create',
    },
  },
};

// Detect user's language based on browser/location
export function detectLanguage(): Language {
  // Check browser language
  const browserLang = navigator.language.toLowerCase();
  
  // If Portuguese (Brazil or Portugal)
  if (browserLang.startsWith('pt')) {
    return 'pt';
  }
  
  // Default to English for all other languages
  return 'en';
}

// Get translations for a specific language
export function getTranslations(lang: Language): Translations {
  return translations[lang];
}

// Create a hook-friendly translation function
export function createT(lang: Language) {
  const t = translations[lang];
  return t;
}
