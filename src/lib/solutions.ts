// Plans from Documentacao/products.json. Prices are deliberately left out of the site:
// scope and price are defined in the business analysis conversation.

/** Plan level shared by both categories: 1 bronze, 2 gold, 3 diamond, 4 bespoke. */
export type Tier = 1 | 2 | 3 | 4;

export type Plan = {
  id: string;
  name: string;
  tier: Tier;
  tagline: string;
  estimate?: string;
  services: string[];
  highlight?: boolean;
};

export type SolutionCategory = {
  id: string;
  label: string;
  title: string;
  summary: string;
  plans: Plan[];
};

export const SOLUTIONS: SolutionCategory[] = [
  {
    id: "presenca",
    label: "Presença digital",
    title: "Ser encontrado, entendido e procurado.",
    summary:
      "Site, Google e identidade organizados para que quem procura por você encontre uma marca clara e um caminho simples até o contato.",
    plans: [
      {
        id: "web-1",
        tier: 1,
        name: "Basic",
        estimate: "1 a 2 semanas",
        tagline: "Para quem já tem uma empresa ou produto e quer ser encontrado(a) no Google.",
        services: ["Site estático (domínio + SEO)", "Configuração da página no Google Business"],
      },
      {
        id: "web-2",
        tier: 2,
        name: "Premium",
        estimate: "2 a 4 semanas",
        highlight: true,
        tagline:
          "Para quem não tem uma marca ou quer fortalecê-la para estabelecer presença digital.",
        services: [
          "Site estático (domínio + SEO)",
          "Configuração da página no Google Business",
          "Elaboração de guia de estilo da marca",
          "Agendamento e organização de links",
        ],
      },
      {
        id: "web-3",
        tier: 3,
        name: "Deluxe",
        estimate: "4 a 8 semanas",
        tagline: "Para quem deseja construir um negócio online de venda de produtos físicos ou digitais.",
        services: [
          "E-commerce (+10 produtos cadastrados)",
          "Elaboração de guia de estilo da marca",
          "Configuração da página no Google Business",
          "Agendamento e organização de links",
          "Criação de cartões de visita (50 cartões)",
        ],
      },
      {
        id: "web-4",
        tier: 4,
        name: "Unlimited",
        estimate: "A consultar",
        tagline: "Para quem gostaria de uma assessoria personalizada para a construção de uma marca.",
        services: ["Escopo desenhado a partir do diagnóstico", "Assessoria personalizada de marca"],
      },
    ],
  },
  {
    id: "conteudo",
    label: "Geração de conteúdo",
    title: "Conteúdo com intenção, do roteiro à publicação.",
    summary:
      "Da captação à estratégia completa: escolha quanto da produção e da operação de conteúdo você quer colocar nas nossas mãos.",
    plans: [
      {
        id: "content-1",
        tier: 1,
        name: "Produção",
        tagline: "Para quem já sabe o que quer comunicar e precisa de alguém para executar.",
        services: [
          "5 vídeos editados",
          "Uma diária de gravação de até 3 horas",
          "Direção durante a captação",
          "Edição e legendagem",
          "Cliente fornece ideias e referências",
        ],
      },
      {
        id: "content-2",
        tier: 2,
        name: "Estratégico",
        highlight: true,
        tagline: "Para empresas que precisam de direcionamento e produção profissional.",
        services: [
          "Planejamento de conteúdo",
          "5 roteiros personalizados",
          "Uma diária de gravação de até 3 horas",
          "Direção e captação profissional",
          "Edição dos 5 vídeos",
          "Legendas e identidade visual dos conteúdos",
          "Sugestões de publicação",
        ],
      },
      {
        id: "content-3",
        tier: 3,
        name: "Diretor de Conteúdo",
        tagline:
          "Para empresas que querem terceirizar boa parte da produção e operação de conteúdo.",
        services: [
          "Diagnóstico e planejamento estratégico",
          "Calendário mensal de conteúdo",
          "5 roteiros personalizados",
          "Uma diária de gravação de até 3 horas",
          "Direção e captação profissional",
          "Edição dos 5 vídeos",
          "Legendas, identidade visual e CTAs",
          "Organização dos conteúdos para publicação",
          "Publicação no Instagram",
          "Análise básica de desempenho",
        ],
      },
    ],
  },
];

export type PlanEntry = Plan & { category: SolutionCategory };

/**
 * All plans in one list, alternating categories level by level:
 * web 1, content 1, web 2, content 2, ... so both fronts read side by side.
 */
export const PLANS_BY_TIER: PlanEntry[] = ([1, 2, 3, 4] as Tier[]).flatMap((tier) =>
  SOLUTIONS.flatMap((category) =>
    category.plans.filter((p) => p.tier === tier).map((p) => ({ ...p, category })),
  ),
);
