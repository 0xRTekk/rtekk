export interface NoteContent {
  slug: string
  date: string
  readingTimeFR: string
  readingTimeEN: string
  titleFR: string
  titleEN: string
  summaryFR: string
  summaryEN: string
  tags: string[]
  // Full markdown-like body — only for published notes
  bodyFR?: string
  bodyEN?: string
}

export const notes: NoteContent[] = [
  {
    slug: 'rag-is-not-magic',
    date: '2025-03-12',
    readingTimeFR: '6',
    readingTimeEN: '6',
    titleFR: 'RAG n\'est pas de la magie — c\'est de la plomberie',
    titleEN: 'RAG is not magic — it\'s plumbing',
    summaryFR: "Tout le monde parle de Retrieval-Augmented Generation comme d'une solution miracle. Voici ce que j'ai appris en en construisant un en production.",
    summaryEN: "Everyone talks about Retrieval-Augmented Generation as if it's a silver bullet. Here's what I learned building one in production.",
    tags: ['IA', 'RAG', 'Backend'],
    bodyFR: `## Ce que RAG promet

Retrieval-Augmented Generation semble magique sur le papier : tu connectes un LLM à une base de connaissances, et il répond à des questions précises en citant ses sources. Fin du problème des hallucinations. Documentation toujours à jour. Zéro friction.

En pratique, c'est de la plomberie. Et comme toute plomberie, les problèmes sont invisibles jusqu'à ce qu'ils fuient.

## Le vrai pipeline

Un système RAG production ressemble à ça :

1. **Ingestion** — extraire, découper (chunking), nettoyer le contenu source
2. **Indexation** — encoder les chunks en embeddings vectoriels, les stocker
3. **Retrieval** — à chaque question, encoder la requête, chercher les chunks proches
4. **Génération** — construire un prompt avec les chunks récupérés, appeler le LLM
5. **Post-traitement** — filtrer, formatter, citer les sources

Chaque étape peut silencieusement dégrader la qualité sans déclencher d'erreur.

## Les vrais problèmes

**Le chunking est sous-estimé.** Si tu coupes un document au mauvais endroit, le chunk récupéré manque de contexte. Une procédure en 5 étapes découpée au milieu de l'étape 3 ne répond à aucune question correctement. J'ai passé plus de temps sur la stratégie de chunking que sur l'intégration LLM.

**Le retrieval ne garantit pas la pertinence.** La similarité vectorielle mesure la proximité sémantique, pas l'utilité pour la question posée. Un chunk très similaire en surface peut être hors sujet en profondeur. Les seuils de score sont empiriques et fragiles.

**La qualité des sources détermine tout.** Documentation mal structurée, non maintenue, ou contradictoire → réponses confuses. Le LLM ne corrige pas les défauts de la base de connaissances, il les amplifie.

**L'évaluation est le vrai problème non résolu.** Comment sais-tu que ton système répond bien ? Tu as besoin d'un dataset de questions/réponses de référence, d'une logique d'évaluation automatique, et d'un suivi dans le temps. Sans ça, tu voles à l'aveugle.

## Ce que j'ai fait en pratique

Sur le projet de veille réseau chez Orange Business Services :

- Chunking sémantique par section de document (pas par taille fixe)
- Métadonnées enrichies sur chaque chunk (source, date, type de document)
- Filtrage hybride : similarité vectorielle + filtres structurés (type de document, équipement concerné)
- Évaluation manuelle sur un set de cas réels avant mise en production

Le résultat : ~40% de réduction du temps d'analyse des incidents. Pas parce que le LLM est intelligent, mais parce que la plomberie tient.

## Conclusion

RAG fonctionne. Mais la magie est dans les détails opérationnels, pas dans l'appel à l'API. Si tu envisages de construire un système RAG, investis 80% de ton temps sur la qualité des données et l'évaluation. Le reste vient après.`,
    bodyEN: `## What RAG promises

Retrieval-Augmented Generation sounds magical on paper: you connect an LLM to a knowledge base, and it answers precise questions while citing its sources. Hallucination problem solved. Always up-to-date documentation. Zero friction.

In practice, it's plumbing. And like all plumbing, problems are invisible until something leaks.

## The real pipeline

A production RAG system looks like this:

1. **Ingestion** — extract, chunk, clean source content
2. **Indexing** — encode chunks as vector embeddings, store them
3. **Retrieval** — for each question, encode the query, find similar chunks
4. **Generation** — build a prompt with retrieved chunks, call the LLM
5. **Post-processing** — filter, format, cite sources

Each step can silently degrade quality without throwing an error.

## The real problems

**Chunking is underestimated.** If you cut a document at the wrong place, the retrieved chunk lacks context. A 5-step procedure split in the middle of step 3 doesn't answer any question correctly. I spent more time on chunking strategy than on LLM integration.

**Retrieval doesn't guarantee relevance.** Vector similarity measures semantic proximity, not usefulness for the question asked. A very similar chunk on the surface can be completely off-topic in depth. Score thresholds are empirical and brittle.

**Source quality determines everything.** Poorly structured, unmaintained, or contradictory documentation → confusing answers. The LLM doesn't fix knowledge base defects, it amplifies them.

**Evaluation is the real unsolved problem.** How do you know your system is answering well? You need a reference question/answer dataset, automatic evaluation logic, and time-based tracking. Without it, you're flying blind.

## What I did in practice

On the network watch project at Orange Business Services:

- Semantic chunking by document section (not fixed size)
- Enriched metadata on each chunk (source, date, document type)
- Hybrid filtering: vector similarity + structured filters (document type, relevant equipment)
- Manual evaluation on a set of real cases before production deployment

The result: ~40% reduction in incident analysis time. Not because the LLM is smart, but because the plumbing holds.

## Conclusion

RAG works. But the magic is in the operational details, not in the API call. If you're planning to build a RAG system, invest 80% of your time on data quality and evaluation. The rest comes after.`,
  },
  {
    slug: 'product-owner-engineer',
    date: '2025-01-20',
    readingTimeFR: '4',
    readingTimeEN: '4',
    titleFR: 'Ce que j\'ai appris en devenant Product Owner technique',
    titleEN: 'What I learned becoming a technical Product Owner',
    summaryFR: "Passer de l'implémentation à la priorisation change ta façon de voir le code — et les problèmes que le code est censé résoudre.",
    summaryEN: "Moving from implementation to prioritization changes how you see code — and the problems code is meant to solve.",
    tags: ['Produit', 'Ingénierie', 'Réflexion'],
  },
  {
    slug: 'teaching-made-me-better',
    date: '2024-11-05',
    readingTimeFR: '3',
    readingTimeEN: '3',
    titleFR: 'Enseigner m\'a rendu meilleur développeur',
    titleEN: 'Teaching made me a better developer',
    summaryFR: "500 développeurs formés. Voici ce que j'en retire — pas sur la pédagogie, mais sur la façon dont ça change ta propre pratique.",
    summaryEN: "500 developers trained. Here's what I take from it — not about pedagogy, but about how it changes your own practice.",
    tags: ['Formation', 'Réflexion'],
  },
  {
    slug: 'useful-ai-tools',
    date: '2024-09-14',
    readingTimeFR: '5',
    readingTimeEN: '5',
    titleFR: 'Ce qui rend un outil IA vraiment utile',
    titleEN: 'What makes an AI tool actually useful',
    summaryFR: "Beaucoup d'outils IA impressionnent en démo et déçoivent en usage quotidien. La différence tient à quelques principes simples.",
    summaryEN: "Many AI tools impress in demos and disappoint in daily use. The difference comes down to a few simple principles.",
    tags: ['IA', 'Produit', 'Design'],
  },
  {
    slug: 'fullstack-to-product',
    date: '2024-07-30',
    readingTimeFR: '4',
    readingTimeEN: '4',
    titleFR: 'Du fullstack au produit : comment ma vision a changé',
    titleEN: 'From fullstack to product: how my perspective shifted',
    summaryFR: "Je construis du logiciel depuis 7 ans. À un moment, j'ai commencé à poser d'autres questions — pas \"comment\", mais \"pourquoi\" et \"pour qui\".",
    summaryEN: "I've been building software for 7 years. At some point, I started asking different questions — not 'how', but 'why' and 'for whom'.",
    tags: ['Produit', 'Carrière', 'Réflexion'],
  },
]
