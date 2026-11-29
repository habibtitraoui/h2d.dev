'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export type Language = 'en' | 'fr' | 'ar';

const copy = {
  en: {
    meta: {
      title: 'H2D.dev — Habib Titraoui, independent software engineer',
      description:
        'Habib Titraoui builds useful web apps, e-commerce and business automation for real workflows. Independent engineer, based in Algeria, working in English, French and Arabic.',
    },
    nav: {
      work: 'Work',
      process: 'Process',
      about: 'About',
      talk: "Let's talk",
      skip: 'Skip to content',
      mainNav: 'Main navigation',
      openNav: 'Open navigation',
      closeNav: 'Close navigation',
      language: 'Language',
      theme: 'Colour theme',
      themeLight: 'Switch to light theme',
      themeDark: 'Switch to dark theme',
      available: 'Available for selected projects',
    },
    hero: {
      title: 'I make useful|software|real.',
      intro:
        "I'm Habib — an independent software engineer who turns rough ideas and everyday business friction into working software.",
      primary: "Let's talk",
      secondary: 'See what I build',
      proofProjects: 'projects',
      proofLead: 'faster lead-to-close',
      proofConversion: 'conversion lift',
      proofNote: 'Metrics from live client projects, not projections.',
      visualLabel: 'Selected project screens',
      slide: 'Screen',
      of: 'of',
      prevScreen: 'Previous screen',
      nextScreen: 'Next screen',
      pause: 'Pause rotation',
      play: 'Play rotation',
      footnote: 'Small, considered software. Built for the people using it.',
    },
    services: {
      label: 'What I can help with',
      strip: ['Web apps & SaaS', 'E-commerce', 'Business automation', 'Product design'],
    },
    work: {
      eyebrow: 'Selected work',
      title: 'Useful, not|just pretty.',
      aside:
        'A small selection of products and systems built around real workflows, clear decisions and a better experience for the people using them.',
      filters: 'Project filters',
      all: 'All',
      product: 'Product',
      commerce: 'Commerce',
      systems: 'Systems',
      featured: 'Featured',
      result: 'Result',
      visit: 'Visit project',
      source: 'Source',
      viewProject: 'View project',
      empty: 'No projects in this filter yet.',
      countOne: 'project',
      countMany: 'projects',
      shown: 'shown',
      screenshotAlt: 'screenshot',
      mobileAlt: 'mobile view',
      productPhotoAlt: 'product photography',
      live: 'Live',
      caseStudy: 'Case study',
      localFirst: 'Local-first',
      mockupNote: 'Capture in production — open the live project to see it.',
      noCapture: 'No capture yet',
      types: {
        1: 'Corporate learning platform',
        2: 'Internal tool',
        3: 'E-commerce',
        4: 'AI-powered SaaS platform',
        5: 'Real estate lead management',
        6: 'Print-on-demand e-commerce',
        7: 'Corporate & commerce website',
        8: 'Dental clinic website',
        9: 'E-commerce',
        10: 'Mobile accessories store',
        11: 'Brand landing page',
        12: 'Outreach operations dashboard',
        13: 'Workshop management app',
      },
      descriptions: {
        1: 'A platform bringing course discovery, learning paths, live events, learner progress and administration into one focused workspace.',
        2: 'A human-in-the-loop workflow for importing leads, preparing tailored emails and reviewing every message before it is sent.',
        3: 'An Arabic, right-to-left single-product storefront built around a clear offer, delivery choices and a straightforward order form.',
        4: 'An AI-driven SaaS experience for customer support, order confirmation, lead qualification and automated follow-ups.',
        5: 'An Airtable CRM spanning the sales pipeline with role-based interfaces, lead scoring, tasks and operational reporting.',
        6: 'A branded Shopify store for illustrated apparel, with a product journey for choosing garment, size, colour and design.',
        7: 'An Arabic corporate website with structured service pages, enterprise-aligned branding and an integrated WooCommerce shop.',
        8: 'A responsive clinic website with service and doctor profiles, before-and-after galleries, testimonials and appointment booking.',
        9: 'A French-language premium hijab storefront with colour selection, wishlists and an animated cart with quantity controls, totals and free-shipping progress.',
        10: 'An Algerian e-commerce platform for mobile accessories with three price tiers, roles for staff and customers, order lifecycle tracking and invoices generated in French.',
        11: 'A brand landing page that presents the EduFormation platform and invites academies and companies to request their own tailored version.',
        12: 'A protected, read-only web snapshot of the outreach workspace: the lead list, search, filters and generated email previews, decoupled from the local sending tool.',
        13: 'A workshop management application for a garage: repair request intake, customer and vehicle records, and day-to-day job tracking for the team.',
      },
      outcomes: {
        4: '30% faster new-feature delivery · 15+ modular UI components',
        5: '30% faster lead-to-close time · 10+ agents supported · 8 pipeline stages',
        6: '15% increase in storefront conversion rate',
        7: 'Delivered production-ready website in 4 weeks',
      },
    },
    process: {
      eyebrow: 'A calm, clear process',
      title: 'Start with the|actual problem.',
      text:
        'Good software starts before the first line of code. I get clear on what is getting in the way, then build the smallest useful thing that fixes it.',
      fit: 'Sound like your kind of project?',
      steps: {
        1: ['Understand the friction', 'We get specific about the people, workflow and outcome that matter.'],
        2: ['Shape the useful version', 'We prioritize what creates value now and make the scope easy to follow.'],
        3: ['Build in the open', 'You see real progress early, test it and steer the important decisions.'],
        4: ['Ship with confidence', 'Deployment, handover and a practical plan for what comes next.'],
      },
    },
    about: {
      eyebrow: 'Who I am',
      title: 'One engineer.|Clear communication.|No agency theatre.',
      text1:
        "I'm Habib Titraoui, an independent software engineer. I work across the product — from figuring out the flow to building the interface and making the moving parts behave.",
      text2:
        'I care about useful details: a checkout that makes sense, an admin screen that saves someone time, and an app that holds up when real people use it.',
      speak: 'We can talk in',
      stamp: 'Independent|by design',
      languages: 'English · Français · العربية',
    },
    testimonials: {
      eyebrow: 'What clients say',
      title: 'Words from|the people I build for.',
      placeholderBadge: 'Placeholder',
      placeholderNote:
        'Placeholder content — these are not real client quotes. Replace them with two or three verified testimonials before launch.',
      items: {
        1: {
          quote:
            '[Placeholder] Describe the problem in the client’s own words, then the outcome they can point to. Two sentences is plenty.',
          name: '[Client name]',
          role: '[Role, company]',
        },
        2: {
          quote:
            '[Placeholder] A short line about how it felt to work together — communication, speed, follow-through.',
          name: '[Client name]',
          role: '[Role, company]',
        },
        3: {
          quote: '[Placeholder] One concrete result, with a number if the client is comfortable sharing it.',
          name: '[Client name]',
          role: '[Role, company]',
        },
      },
    },
    contact: {
      eyebrow: 'Have something in mind?',
      title: "Let's make it|work.",
      text:
        "Tell me what you're trying to fix, build or get off your plate. You don't need a perfect brief — a few honest sentences are enough to start.",
      directEmail: 'Or email me directly',
      whatsapp: 'Message on WhatsApp',
      formTitle: 'Send a message',
      formNote: 'Opens your email app with everything filled in. No account, no tracking.',
      name: 'Name',
      email: 'Email',
      message: 'Message',
      namePlaceholder: 'Your name',
      emailPlaceholder: 'you@company.com',
      messagePlaceholder: 'What are you trying to build or fix?',
      required: 'required',
      optional: 'optional',
      submit: 'Send message',
      sending: 'Opening your email app…',
      success: 'Thanks — your email app should be open with the message ready to send.',
      successHint: 'Nothing happened? Write to the address above instead.',
      errorName: 'Please tell me your name.',
      errorEmail: 'Please enter a valid email address.',
      errorMessage: 'A sentence or two is enough to get started.',
      yourMessage: 'Message from',
      subject: 'Project enquiry',
      stickyTalk: "Let's talk",
    },
    footer: {
      tagline: 'From idea to working software.',
      built: 'Designed and built by Habib Titraoui.',
      rights: 'All rights reserved.',
      social: { github: 'GitHub', instagram: 'Instagram', whatsapp: 'WhatsApp', email: 'Email' },
    },
    common: {
      screens: 'screens',
      carousel: 'carousel',
      showScreen: 'Show screen',
      realScreen: 'Real product screen',
      newTab: 'opens in a new tab',
      close: 'Close',
    },
  },
  fr: {
    meta: {
      title: 'H2D.dev — Habib Titraoui, ingénieur logiciel indépendant',
      description:
        'Habib Titraoui conçoit des applications web, du e-commerce et de l’automatisation métier autour de vrais usages. Ingénieur indépendant, en anglais, français et arabe.',
    },
    nav: {
      work: 'Projets',
      process: 'Méthode',
      about: 'À propos',
      talk: 'Parlons-en',
      skip: 'Aller au contenu',
      mainNav: 'Navigation principale',
      openNav: 'Ouvrir la navigation',
      closeNav: 'Fermer la navigation',
      language: 'Langue',
      theme: 'Thème',
      themeLight: 'Passer au thème clair',
      themeDark: 'Passer au thème sombre',
      available: 'Disponible pour une sélection de projets',
    },
    hero: {
      title: 'Je transforme des|idées en|logiciels utiles.',
      intro:
        'Je suis Habib — ingénieur logiciel indépendant. Je transforme les idées brutes et les frictions du quotidien en logiciels qui fonctionnent.',
      primary: 'Parlons-en',
      secondary: 'Voir mes réalisations',
      proofProjects: 'projets',
      proofLead: 'de délai prospect → client',
      proofConversion: 'de conversion',
      proofNote: 'Chiffres issus de projets clients livrés, pas de projections.',
      visualLabel: 'Écrans de projets sélectionnés',
      slide: 'Écran',
      of: 'sur',
      prevScreen: 'Écran précédent',
      nextScreen: 'Écran suivant',
      pause: 'Mettre la rotation en pause',
      play: 'Reprendre la rotation',
      footnote: 'Des logiciels simples et réfléchis, conçus pour celles et ceux qui les utilisent.',
    },
    services: {
      label: 'Ce que je peux vous apporter',
      strip: ['Applications web & SaaS', 'E-commerce', 'Automatisation métier', 'Design produit'],
    },
    work: {
      eyebrow: 'Projets sélectionnés',
      title: 'Utile, pas|seulement joli.',
      aside:
        'Une sélection de produits et de systèmes conçus autour de vrais usages, de décisions claires et d’une meilleure expérience.',
      filters: 'Filtres de projets',
      all: 'Tous',
      product: 'Produit',
      commerce: 'Commerce',
      systems: 'Systèmes',
      featured: 'À la une',
      result: 'Résultat',
      visit: 'Voir le projet',
      source: 'Code source',
      viewProject: 'Voir le projet',
      empty: 'Aucun projet dans ce filtre pour le moment.',
      countOne: 'projet',
      countMany: 'projets',
      shown: 'affichés',
      screenshotAlt: 'capture d’écran',
      mobileAlt: 'vue mobile',
      productPhotoAlt: 'photographie produit',
      live: 'En ligne',
      caseStudy: 'Étude de cas',
      localFirst: 'En local',
      mockupNote: 'Capture en cours — ouvrez le projet en ligne pour le voir.',
      noCapture: 'Pas de capture',
      types: {
        1: 'Plateforme de formation',
        2: 'Outil interne',
        3: 'E-commerce',
        4: 'Plateforme SaaS augmentée par l’IA',
        5: 'Gestion de prospects immobiliers',
        6: 'E-commerce en impression à la demande',
        7: 'Site institutionnel et commercial',
        8: 'Site de cabinet dentaire',
        9: 'E-commerce',
        10: 'Boutique d’accessoires mobiles',
        11: 'Page d’accueil de marque',
        12: 'Tableau de bord de prospection',
        13: 'Application de gestion d’atelier',
      },
      descriptions: {
        1: 'Une plateforme qui réunit la découverte de cours, les parcours, les événements en direct, la progression des apprenants et l’administration dans un espace unique.',
        2: 'Un processus avec validation humaine pour importer des prospects, préparer des e-mails personnalisés et les relire avant envoi.',
        3: 'Une boutique arabe de droite à gauche, pensée autour d’une offre claire, des options de livraison et d’un formulaire de commande simple.',
        4: 'Une expérience SaaS pilotée par l’IA pour le support client, la confirmation de commandes, la qualification des prospects et les relances.',
        5: 'Un CRM Airtable couvrant le pipeline commercial, avec interfaces par rôle, scoring des prospects, tâches et rapports.',
        6: 'Une boutique Shopify de vêtements illustrés, avec un parcours de choix du vêtement, de la taille, de la couleur et du motif.',
        7: 'Un site institutionnel arabe avec des pages de services structurées, une identité professionnelle et une boutique WooCommerce intégrée.',
        8: 'Un site responsive de cabinet dentaire avec services, profils des praticiens, galeries avant/après, témoignages et prise de rendez-vous.',
        9: 'Une boutique française de hijabs premium avec choix des couleurs, favoris et panier animé avec quantités, totaux et suivi de la livraison gratuite.',
        10: 'Une plateforme e-commerce algérienne d’accessoires mobiles : trois paliers tarifaires, rôles personnel et clients, suivi du cycle de commande et factures générées en français.',
        11: 'Une page de marque qui présente la plateforme EduFormation et invite les académies et entreprises à demander leur propre version sur mesure.',
        12: 'Un instantané web protégé et en lecture seule de l’espace de prospection : liste de prospects, recherche, filtres et aperçus d’e-mails générés, séparé de l’outil d’envoi local.',
        13: 'Une application de gestion d’atelier pour un garage : réception des demandes de réparation, fiches clients et véhicules, et suivi quotidien des interventions.',
      },
      outcomes: {
        4: '30 % de livraison plus rapide des fonctionnalités · 15+ composants d’interface modulaires',
        5: '30 % de réduction du délai prospect → client · 10+ commerciaux · 8 étapes de vente',
        6: '+15 % de conversion de la boutique',
        7: 'Site prêt pour la production livré en 4 semaines',
      },
    },
    process: {
      eyebrow: 'Une méthode calme et claire',
      title: 'Partir du|vrai problème.',
      text:
        'Un bon logiciel commence avant la première ligne de code. Je clarifie ce qui bloque, puis je construis la plus petite solution utile pour y remédier.',
      fit: 'Cela ressemble à votre projet ?',
      steps: {
        1: ['Comprendre les frictions', 'Nous précisons les personnes, le flux de travail et le résultat qui comptent.'],
        2: ['Définir la version utile', 'Nous priorisons ce qui crée de la valeur maintenant et rendons le périmètre lisible.'],
        3: ['Construire à découvert', 'Vous voyez de vrais progrès tôt, vous testez et arbitrez les décisions importantes.'],
        4: ['Livrer sereinement', 'Mise en production, transfert et plan concret pour la suite.'],
      },
    },
    about: {
      eyebrow: 'Qui je suis',
      title: 'Un ingénieur.|Une communication claire.|Pas de théâtre d’agence.',
      text1:
        'Je suis Habib Titraoui, ingénieur logiciel indépendant. Je travaille sur l’ensemble du produit : du parcours utilisateur à l’interface et aux éléments qui le font fonctionner.',
      text2:
        'J’accorde de l’importance aux détails utiles : un paiement évident, un écran d’administration qui fait gagner du temps et une application solide en conditions réelles.',
      speak: 'Nous pouvons échanger en',
      stamp: 'Indépendant|par choix',
      languages: 'English · Français · العربية',
    },
    testimonials: {
      eyebrow: 'Ce que disent les clients',
      title: 'Des mots|de ceux pour qui je construis.',
      placeholderBadge: 'À remplacer',
      placeholderNote:
        'Contenu provisoire — ce ne sont pas de vrais témoignages. Remplacez-les par deux ou trois avis vérifiés avant la mise en ligne.',
      items: {
        1: {
          quote:
            '[À remplacer] Décrivez le problème avec les mots du client, puis le résultat concret obtenu. Deux phrases suffisent.',
          name: '[Nom du client]',
          role: '[Fonction, entreprise]',
        },
        2: {
          quote:
            '[À remplacer] Une phrase courte sur la collaboration : communication, réactivité, suivi.',
          name: '[Nom du client]',
          role: '[Fonction, entreprise]',
        },
        3: {
          quote: '[À remplacer] Un résultat précis, avec un chiffre si le client accepte de le partager.',
          name: '[Nom du client]',
          role: '[Fonction, entreprise]',
        },
      },
    },
    contact: {
      eyebrow: 'Un projet en tête ?',
      title: 'Faisons en sorte|que ça fonctionne.',
      text:
        'Dites-moi ce que vous cherchez à corriger, à créer ou à déléguer. Pas besoin d’un brief parfait : quelques phrases sincères suffisent pour commencer.',
      directEmail: 'Ou écrivez-moi directement',
      whatsapp: 'Écrire sur WhatsApp',
      formTitle: 'Envoyer un message',
      formNote: 'Ouvre votre application e-mail avec le message prérempli. Sans compte, sans suivi.',
      name: 'Nom',
      email: 'E-mail',
      message: 'Message',
      namePlaceholder: 'Votre nom',
      emailPlaceholder: 'vous@entreprise.com',
      messagePlaceholder: 'Que cherchez-vous à construire ou à corriger ?',
      required: 'obligatoire',
      optional: 'facultatif',
      submit: 'Envoyer le message',
      sending: 'Ouverture de votre application e-mail…',
      success: 'Merci — votre application e-mail est ouverte avec le message prêt à envoyer.',
      successHint: 'Rien ne s’est passé ? Écrivez plutôt à l’adresse ci-dessus.',
      errorName: 'Indiquez votre nom, s’il vous plaît.',
      errorEmail: 'Entrez une adresse e-mail valide.',
      errorMessage: 'Une ou deux phrases suffisent pour commencer.',
      yourMessage: 'Message de',
      subject: 'Demande de projet',
      stickyTalk: 'Parlons-en',
    },
    footer: {
      tagline: 'De l’idée au logiciel opérationnel.',
      built: 'Conçu et développé par Habib Titraoui.',
      rights: 'Tous droits réservés.',
      social: { github: 'GitHub', instagram: 'Instagram', whatsapp: 'WhatsApp', email: 'E-mail' },
    },
    common: {
      screens: 'écrans',
      carousel: 'carrousel',
      showScreen: 'Afficher l’écran',
      realScreen: 'Vrai écran produit',
      newTab: 's’ouvre dans un nouvel onglet',
      close: 'Fermer',
    },
  },
  ar: {
    meta: {
      title: 'H2D.dev — حبيب تطراوي، مهندس برمجيات مستقل',
      description:
        'حبيب تطراوي يبني تطبيقات ويب ومتاجر إلكترونية وأتمتة أعمال حول احتياجات حقيقية. مهندس مستقل يعمل بالإنجليزية والفرنسية والعربية.',
    },
    nav: {
      work: 'الأعمال',
      process: 'المنهجية',
      about: 'من أنا',
      talk: 'لنتحدث',
      skip: 'انتقل إلى المحتوى',
      mainNav: 'التنقل الرئيسي',
      openNav: 'فتح التنقل',
      closeNav: 'إغلاق التنقل',
      language: 'اللغة',
      theme: 'المظهر',
      themeLight: 'التبديل إلى المظهر الفاتح',
      themeDark: 'التبديل إلى المظهر الداكن',
      available: 'متاح لمشاريع مختارة',
    },
    hero: {
      title: 'أحوّل الأفكار|إلى برمجيات|مفيدة.',
      intro:
        'أنا حبيب، مهندس برمجيات مستقل أحول الأفكار الأولية ومشكلات العمل اليومية إلى برمجيات عملية.',
      primary: 'لنتحدث',
      secondary: 'شاهد ما أبنيه',
      proofProjects: 'مشروعاً',
      proofLead: 'أسرع من عميل محتمل إلى صفقة',
      proofConversion: 'زيادة في التحويل',
      proofNote: 'أرقام من مشاريع عملاء فعلية، وليست تقديرات.',
      visualLabel: 'شاشات مشاريع مختارة',
      slide: 'شاشة',
      of: 'من',
      prevScreen: 'الشاشة السابقة',
      nextScreen: 'الشاشة التالية',
      pause: 'إيقاف التبديل التلقائي',
      play: 'تشغيل التبديل التلقائي',
      footnote: 'برمجيات بسيطة ومدروسة، صُممت لمن يستخدمها.',
    },
    services: {
      label: 'كيف يمكنني المساعدة',
      strip: ['تطبيقات الويب والبرمجيات كخدمة', 'التجارة الإلكترونية', 'أتمتة الأعمال', 'تصميم المنتجات'],
    },
    work: {
      eyebrow: 'أعمال مختارة',
      title: 'مفيد، وليس|مجرد تصميم جميل.',
      aside:
        'مجموعة مختارة من المنتجات والأنظمة المبنية حول سير عمل حقيقي وقرارات واضحة وتجربة أفضل للمستخدمين.',
      filters: 'تصفية المشاريع',
      all: 'الكل',
      product: 'منتجات',
      commerce: 'تجارة',
      systems: 'أنظمة',
      featured: 'مميّز',
      result: 'النتيجة',
      visit: 'زيارة المشروع',
      source: 'المصدر',
      viewProject: 'عرض المشروع',
      empty: 'لا توجد مشاريع في هذه التصفية حالياً.',
      countOne: 'مشروع',
      countMany: 'مشاريع',
      shown: 'معروضة',
      screenshotAlt: 'لقطة شاشة',
      mobileAlt: 'واجهة الهاتف',
      productPhotoAlt: 'تصوير المنتج',
      live: 'مباشر',
      caseStudy: 'دراسة حالة',
      localFirst: 'محلي',
      mockupNote: 'اللقطة قيد الإنتاج — افتح المشروع المباشر لمشاهدته.',
      noCapture: 'لا لقطة بعد',
      types: {
        1: 'منصة تعليم وتدريب',
        2: 'أداة داخلية',
        3: 'تجارة إلكترونية',
        4: 'منصة برمجيات كخدمة بالذكاء الاصطناعي',
        5: 'إدارة عملاء العقارات المحتملين',
        6: 'متجر طباعة حسب الطلب',
        7: 'موقع مؤسسي وتجاري',
        8: 'موقع عيادة أسنان',
        9: 'تجارة إلكترونية',
        10: 'متجر إكسسوارات الهواتف',
        11: 'صفحة تعريفية للعلامة',
        12: 'لوحة إدارة التواصل',
        13: 'تطبيق إدارة ورشة',
      },
      descriptions: {
        1: 'منصة تجمع اكتشاف الدورات والمسارات التعليمية والفعاليات المباشرة ومتابعة المتعلمين والإدارة في مساحة واحدة.',
        2: 'سير عمل بمراجعة بشرية لاستيراد العملاء المحتملين وإعداد رسائل مخصصة ومراجعتها قبل الإرسال.',
        3: 'متجر عربي من اليمين إلى اليسار لمنتج واحد، مبني حول عرض واضح وخيارات توصيل ونموذج طلب بسيط.',
        4: 'تجربة برمجيات كخدمة مدعومة بالذكاء الاصطناعي لدعم العملاء وتأكيد الطلبات وتأهيل العملاء والمتابعة.',
        5: 'نظام Airtable لإدارة مسار المبيعات مع واجهات حسب الدور وتقييم العملاء والمهام والتقارير.',
        6: 'متجر Shopify لملابس برسومات مميزة، مع تجربة لاختيار القطعة والمقاس واللون والتصميم.',
        7: 'موقع مؤسسي عربي بصفحات خدمات منظمة وهوية احترافية ومتجر WooCommerce مدمج.',
        8: 'موقع متجاوب لعيادة أسنان يعرض الخدمات والأطباء وصور قبل وبعد وآراء المرضى وحجز المواعيد.',
        9: 'متجر فرنسي لأوشحة حجاب فاخرة مع اختيار الألوان والمفضلة وسلة تفاعلية للكميات والإجمالي ومؤشر الشحن المجاني.',
        10: 'منصة تجارة إلكترونية جزائرية لإكسسوارات الهواتف: ثلاث فئات للسعر، وأدوار للموظفين والعملاء، وتتبع دورة الطلب، وفواتير بالفرنسية.',
        11: 'صفحة تعريفية بالعلامة تعرض منصة EduFormation وتدعو الأكاديميات والشركات إلى طلب نسختها المخصصة.',
        12: 'نسخة ويب محمية للقراءة فقط من مساحة التواصل: قائمة العملاء المحتملين والبحث والتصفية ومعاينات الرسائل، منفصلة عن أداة الإرسال المحلية.',
        13: 'تطبيق إدارة ورشة لمركز صيانة: استقبال طلبات الإصلاح وسجلات العملاء والمركبات ومتابعة الأعمال اليومية للفريق.',
      },
      outcomes: {
        4: 'تسليم الميزات الجديدة أسرع بنسبة 30٪ · أكثر من 15 مكوناً قابلاً لإعادة الاستخدام',
        5: 'تقليل مدة التحويل إلى صفقة بنسبة 30٪ · أكثر من 10 مندوبين · 8 مراحل للمبيعات',
        6: 'زيادة تحويل المتجر بنسبة 15٪',
        7: 'تسليم موقع جاهز للإنتاج خلال 4 أسابيع',
      },
    },
    process: {
      eyebrow: 'منهجية هادئة وواضحة',
      title: 'نبدأ من|المشكلة الفعلية.',
      text:
        'تبدأ البرمجيات الجيدة قبل السطر الأول من الكود. أحدد ما يسبب العائق، ثم أبني أصغر حل مفيد يعالجه.',
      fit: 'هل يشبه هذا مشروعك؟',
      steps: {
        1: ['فهم العوائق', 'نحدد الأشخاص وسير العمل والنتيجة الأهم.'],
        2: ['صياغة الحل المفيد', 'نركز على القيمة الحالية ونحدد نطاق العمل بوضوح.'],
        3: ['البناء بشفافية', 'ترى التقدم مبكراً، وتختبره، وتوجه القرارات المهمة.'],
        4: ['الإطلاق بثقة', 'النشر والتسليم وخطة عملية للخطوة التالية.'],
      },
    },
    about: {
      eyebrow: 'من أنا',
      title: 'مهندس واحد.|تواصل واضح.|بلا تعقيد الوكالات.',
      text1:
        'أنا حبيب تطراوي، مهندس برمجيات مستقل. أعمل على المنتج كاملاً، من فهم التدفق إلى بناء الواجهة وجعل كل الأجزاء تعمل معاً.',
      text2:
        'أهتم بالتفاصيل المفيدة: عملية دفع مفهومة، وشاشة إدارة توفر الوقت، وتطبيق يصمد عندما يستخدمه الناس فعلاً.',
      speak: 'نتحدث بـ',
      stamp: 'مستقل|عن قناعة',
      languages: 'English · Français · العربية',
    },
    testimonials: {
      eyebrow: 'ما يقوله العملاء',
      title: 'كلمات|من أمّن لهم البناء.',
      placeholderBadge: 'محتوى مؤقت',
      placeholderNote:
        'محتوى مؤقت — هذه ليست آراء عملاء حقيقية. استبدلها بشهادتين أو ثلاث موثّقة قبل النشر.',
      items: {
        1: {
          quote: '[مؤقت] صِف المشكلة بكلمات العميل، ثم النتيجة الملموسة التي تحققت. جملتان تكفيان.',
          name: '[اسم العميل]',
          role: '[الوظيفة، الشركة]',
        },
        2: {
          quote: '[مؤقت] سطر قصير عن تجربة العمل معاً: التواصل والسرعة والمتابعة.',
          name: '[اسم العميل]',
          role: '[الوظيفة، الشركة]',
        },
        3: {
          quote: '[مؤقت] نتيجة محددة، مع رقم إن كان العميل مرتاحاً لمشاركته.',
          name: '[اسم العميل]',
          role: '[الوظيفة، الشركة]',
        },
      },
    },
    contact: {
      eyebrow: 'لديك فكرة؟',
      title: 'لنجعلها|تعمل.',
      text:
        'أخبرني بما تريد إصلاحه أو بناءه أو إنجازه. لست بحاجة إلى موجز مثالي؛ بضع جمل صادقة تكفي للبدء.',
      directEmail: 'أو راسلني مباشرةً',
      whatsapp: 'مراسلة على واتساب',
      formTitle: 'إرسال رسالة',
      formNote: 'يفتح تطبيق البريد لديك مع الرسالة معبأة. بلا حساب وبلا تتبع.',
      name: 'الاسم',
      email: 'البريد الإلكتروني',
      message: 'الرسالة',
      namePlaceholder: 'اسمك',
      emailPlaceholder: 'you@company.com',
      messagePlaceholder: 'ما الذي تريد بناءه أو إصلاحه؟',
      required: 'مطلوب',
      optional: 'اختياري',
      submit: 'إرسال الرسالة',
      sending: 'جارٍ فتح تطبيق البريد…',
      success: 'شكراً — تم فتح تطبيق البريد لديك والرسالة جاهزة للإرسال.',
      successHint: 'لم يحدث شيء؟ راسلني على العنوان أعلاه.',
      errorName: 'يرجى كتابة اسمك.',
      errorEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
      errorMessage: 'جملة أو جملتان تكفيان للبدء.',
      yourMessage: 'رسالة من',
      subject: 'استفسار عن مشروع',
      stickyTalk: 'لنتحدث',
    },
    footer: {
      tagline: 'من الفكرة إلى برمجيات تعمل.',
      built: 'تصميم وتطوير حبيب تطراوي.',
      rights: 'جميع الحقوق محفوظة.',
      social: { github: 'GitHub', instagram: 'Instagram', whatsapp: 'واتساب', email: 'البريد' },
    },
    common: {
      screens: 'الشاشات',
      carousel: 'معرض دوار',
      showScreen: 'عرض الشاشة',
      realScreen: 'شاشة منتج حقيقية',
      newTab: 'يفتح في تبويب جديد',
      close: 'إغلاق',
    },
  },
} as const;

export const languages: Language[] = ['en', 'fr', 'ar'];
export const languageNames: Record<Language, string> = { en: 'English', fr: 'Français', ar: 'العربية' };
export const languageShort: Record<Language, string> = { en: 'EN', fr: 'FR', ar: 'AR' };

/** Deep readonly lookup helpers — every string above is reachable with a typed path. */
type Copy = (typeof copy)['en'];
type Keys<T> = keyof T & (string | number);
type Leaves<T, Prefix extends string = ''> = {
  [K in Keys<T>]: T[K] extends readonly unknown[]
    ? `${Prefix}${K}`
    : T[K] extends object
      ? Leaves<T[K], `${Prefix}${K}.`>
      : `${Prefix}${K}`;
}[Keys<T>];

export type CopyKey = Leaves<Copy>;

type I18n = {
  language: Language;
  setLanguage: (language: Language) => void;
  /** Typed path into the copy object, e.g. `t('work.title')`. */
  t: (key: CopyKey) => string;
  /** Same lookup for values that are arrays (footer strips, steps, social labels). */
  list: (key: CopyKey) => readonly string[];
  dir: 'ltr' | 'rtl';
  /** Replaces `|` markers with a line breakable span. */
  lines: (value: string) => string[];
};

const I18nContext = createContext<I18n | null>(null);

/** Runs before paint (see layout.tsx) so a saved language never flashes English first. */
export const LANGUAGE_BOOTSTRAP = `
(function(){try{
  var l=localStorage.getItem('h2d-language');
  if(l!=='en'&&l!=='fr'&&l!=='ar')l='en';
  var d=document.documentElement;
  d.lang=l;d.dir=l==='ar'?'rtl':'ltr';
}catch(e){}})();
`;

function read(source: unknown, path: string): unknown {
  return path.split('.').reduce<unknown>((value, part) => {
    if (value && typeof value === 'object') return (value as Record<string, unknown>)[part];
    return undefined;
  }, source);
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    const saved = window.localStorage.getItem('h2d-language');
    if (saved === 'fr' || saved === 'ar' || saved === 'en') setLanguageState(saved);
  }, []);

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next);
    try {
      window.localStorage.setItem('h2d-language', next);
    } catch {
      /* storage can be blocked; the language still applies for this visit */
    }
    const root = document.documentElement;
    root.lang = next;
    root.dir = next === 'ar' ? 'rtl' : 'ltr';
  }, []);

  const value = useMemo<I18n>(() => {
    const dictionary = copy[language];
    return {
      language,
      setLanguage,
      dir: language === 'ar' ? 'rtl' : 'ltr',
      t: (key) => {
        const found = read(dictionary, key);
        return typeof found === 'string' ? found : (read(copy.en, key) as string | undefined) ?? key;
      },
      list: (key) => {
        const found = read(dictionary, key);
        return Array.isArray(found) ? (found as readonly string[]) : [];
      },
      lines: (text) => text.split('|'),
    };
  }, [language, setLanguage]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) throw new Error('useI18n must be used inside LanguageProvider');
  return context;
}

/** Language metadata for the static shell (metadata, JSON-LD, html attributes). */
export function metaFor(language: Language) {
  return copy[language].meta;
}
