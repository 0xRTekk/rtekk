export interface ProjectContent {
  slug: string
  featured: boolean
  tags: string[]
  titleFR: string
  titleEN: string
  summaryFR: string
  summaryEN: string
  // Full detail — only required for featured project
  descriptionFR?: string
  descriptionEN?: string
  bulletsFR?: string[]
  bulletsEN?: string[]
  techStack?: string[]
  impact?: { labelFR: string; labelEN: string; value: string }[]
  link?: string
}

export const projects: ProjectContent[] = [
  {
    slug: 'ai-network-watch',
    featured: true,
    tags: ['Python', 'FastAPI', 'LLM', 'RAG', 'PostgreSQL'],
    titleFR: "Système de veille réseau assisté par IA",
    titleEN: "AI-Assisted Network Watch System",
    summaryFR: "Backend distribué et workflows RAG pour automatiser l'analyse d'incidents réseau SD-WAN en environnement enterprise.",
    summaryEN: "Distributed backend and RAG workflows to automate SD-WAN network incident analysis in an enterprise environment.",
    descriptionFR: "Dans le cadre d'un projet enterprise pour Orange Business Services, j'ai conçu et livré un système de veille réseau augmenté par IA, destiné à réduire le temps d'analyse des incidents et à capitaliser sur la connaissance technique existante.",
    descriptionEN: "As part of an enterprise project for Orange Business Services, I designed and delivered an AI-augmented network watch system, aimed at reducing incident analysis time and leveraging existing technical knowledge.",
    bulletsFR: [
      "Architecture backend distribuée et API-first (Python, FastAPI) — traitement de flux d'incidents réseau en temps quasi-réel",
      "Pipeline RAG (Retrieval-Augmented Generation) sur documentation technique interne — résumés et recommandations contextualisés",
      "Intégration LLM avec gestion de prompts, chunking sémantique et retrieval vectoriel",
      "Réduction ~40% du temps d'analyse technique mesuré sur les incidents traités",
      "Product ownership du composant : backlog, priorisation, communication stakeholders",
    ],
    bulletsEN: [
      "Distributed, API-first backend architecture (Python, FastAPI) — near-real-time processing of network incident streams",
      "RAG pipeline (Retrieval-Augmented Generation) over internal technical documentation — contextualized summaries and recommendations",
      "LLM integration with prompt management, semantic chunking and vector retrieval",
      "~40% reduction in technical analysis time measured on processed incidents",
      "Component product ownership: backlog, prioritization, stakeholder communication",
    ],
    techStack: ['Python', 'FastAPI', 'PostgreSQL', 'LLM / RAG', 'Vector Search', 'Docker'],
    impact: [
      { labelFR: "Réduction temps d'analyse", labelEN: "Analysis time reduction", value: "~40%" },
      { labelFR: "Environnement", labelEN: "Environment", value: "Enterprise" },
      { labelFR: "Scope", labelEN: "Scope", value: "Backend + Product" },
    ],
  },
  {
    slug: 'sdwan-management',
    featured: false,
    tags: ['Python', 'FastAPI', 'React', 'TypeScript'],
    titleFR: "Plateforme de gestion SD-WAN",
    titleEN: "SD-WAN Management Platform",
    summaryFR: "APIs backend et interfaces de gestion pour une infrastructure réseau SD-WAN enterprise, en environnement distribué multi-équipes.",
    summaryEN: "Backend APIs and management interfaces for an enterprise SD-WAN network infrastructure, in a distributed multi-team environment.",
    bulletsFR: [
      "Services Python / FastAPI pour la gestion de configuration réseau et supervision",
      "Interfaces React pour opérateurs réseau — tableaux de bord et actions de configuration",
      "Collaboration dans un environnement international à plusieurs équipes",
    ],
    bulletsEN: [
      "Python / FastAPI services for network configuration management and supervision",
      "React interfaces for network operators — dashboards and configuration actions",
      "Collaboration in an international multi-team environment",
    ],
    techStack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Docker'],
  },
  {
    slug: 'confluence-assistant',
    featured: false,
    tags: ['LLM', 'RAG', 'Node.js', 'Confluence'],
    titleFR: "Assistant de connaissance Confluence",
    titleEN: "Confluence Knowledge Assistant",
    summaryFR: "Outil interne permettant d'interroger et de synthétiser la documentation Confluence d'une équipe via un assistant LLM contextualisé.",
    summaryEN: "Internal tool enabling teams to query and synthesize Confluence documentation via a contextualized LLM assistant.",
    bulletsFR: [
      "Ingestion et indexation de la documentation Confluence existante",
      "Interface de questions/réponses avec retrieval sémantique et génération augmentée",
      "Réduction de la friction d'accès à la connaissance technique distribuée",
    ],
    bulletsEN: [
      "Ingestion and indexing of existing Confluence documentation",
      "Q&A interface with semantic retrieval and augmented generation",
      "Reduced friction in accessing distributed technical knowledge",
    ],
    techStack: ['Node.js', 'LLM', 'RAG', 'Confluence API', 'Vector Search'],
  },
  {
    slug: 'dev-skills-platform',
    featured: false,
    tags: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
    titleFR: "Plateforme de progression développeurs",
    titleEN: "Developer Skills Platform",
    summaryFR: "Plateforme fullstack de suivi de progression et d'exercices pratiques pour développeurs juniors, construite et utilisée en contexte de formation.",
    summaryEN: "Fullstack platform for tracking progress and practical exercises for junior developers, built and used in a training context.",
    bulletsFR: [
      "Application fullstack React + Node.js + PostgreSQL avec auth, exercices et suivi",
      "Utilisée dans le cadre de la formation de 500+ développeurs chez O'clock",
      "Contribution à une plateforme de classe virtuelle temps réel (WebSocket)",
    ],
    bulletsEN: [
      "Fullstack React + Node.js + PostgreSQL app with auth, exercises and progress tracking",
      "Used as part of training 500+ developers at O'clock",
      "Contribution to a real-time virtual classroom platform (WebSocket)",
    ],
    techStack: ['React', 'Node.js', 'PostgreSQL', 'WebSocket', 'Docker'],
  },
]
