/* =========================================================================
   OAB 48 — Base de dados: disciplinas-alvo
   Especificação: Projeto de Rotina e Plataforma de Estudos OAB 48
   Tabela 1 — Escopo das 12 disciplinas-alvo + módulo opcional de Ética
   ========================================================================= */

window.OAB_DISCIPLINAS = [
  {
    id: "civil",
    nome: "Direito Civil",
    abrev: "Civil",
    cor: "#2563eb",
    questoes: 6,
    opcional: false,
    eixos: [
      "Personalidade e capacidade",
      "Negócios jurídicos e atos jurídicos",
      "Obrigações",
      "Contratos em espécie",
      "Responsabilidade civil",
      "Direitos reais",
      "Família e sucessões"
    ],
    legislacao: [
      "Código Civil (Lei nº 10.406/2002)",
      "Estatuto da Pessoa com Deficiência (Lei nº 13.146/2015)",
      "Lei do Inquilinato (Lei nº 8.245/1991)"
    ]
  },
  {
    id: "proc-civil",
    nome: "Processo Civil",
    abrev: "Proc. Civil",
    cor: "#0891b2",
    questoes: 6,
    opcional: false,
    eixos: [
      "Sujeitos, competência e prazos",
      "Tutelas provisórias",
      "Petição inicial e resposta",
      "Procedimentos especiais",
      "Cumprimento de sentença e execução",
      "Recursos"
    ],
    legislacao: [
      "Código de Processo Civil (Lei nº 13.105/2015)",
      "Lei dos Juizados Especiais Cíveis (Lei nº 9.099/1995)"
    ]
  },
  {
    id: "penal",
    nome: "Direito Penal",
    abrev: "Penal",
    cor: "#dc2626",
    questoes: 6,
    opcional: false,
    eixos: [
      "Teoria do crime (tipicidade, causalidade, erro, ilicitude, culpabilidade)",
      "Concurso de pessoas e de crimes",
      "Penas e prescrição",
      "Crimes contra a vida, patrimônio e administração"
    ],
    legislacao: [
      "Código Penal (Decreto-Lei nº 2.848/1940)",
      "Lei de Drogas (Lei nº 11.343/2006)",
      "Lei Maria da Penha (Lei nº 11.340/2006)",
      "Lei dos Crimes Hediondos (Lei nº 8.072/1990)"
    ]
  },
  {
    id: "proc-penal",
    nome: "Processo Penal",
    abrev: "Proc. Penal",
    cor: "#b45309",
    questoes: 6,
    opcional: false,
    eixos: [
      "Inquérito policial e ANPP",
      "Ação penal",
      "Competência",
      "Provas e nulidades",
      "Prisões, medidas cautelares e liberdade provisória",
      "Rito do júri",
      "Recursos criminais"
    ],
    legislacao: [
      "Código de Processo Penal (Decreto-Lei nº 3.689/1941)",
      "Lei de Execução Penal (Lei nº 7.210/1984)",
      "Lei nº 9.099/1995 (JECRIM)"
    ]
  },
  {
    id: "constitucional",
    nome: "Direito Constitucional",
    abrev: "Constitucional",
    cor: "#7c3aed",
    questoes: 6,
    opcional: false,
    eixos: [
      "Direitos e garantias fundamentais",
      "Remédios constitucionais",
      "Organização do Estado e repartição de competências",
      "Processo legislativo",
      "Poder Judiciário",
      "Controle de constitucionalidade"
    ],
    legislacao: [
      "Constituição Federal de 1988 (especialmente arts. 5º a 17, 18 a 33, 59 a 69, 92 a 109)",
      "Lei nº 9.868/1999",
      "Lei nº 9.882/1999"
    ]
  },
  {
    id: "administrativo",
    nome: "Direito Administrativo",
    abrev: "Administrativo",
    cor: "#059669",
    questoes: 5,
    opcional: false,
    eixos: [
      "Organização administrativa",
      "Atos e poderes administrativos",
      "Agentes públicos",
      "Serviços públicos e concessões",
      "Licitações e contratos",
      "Improbidade",
      "Intervenção na propriedade"
    ],
    legislacao: [
      "CF/88 (arts. 37 a 41)",
      "Lei nº 14.133/2021 (Licitações)",
      "Lei nº 8.429/1992 (Improbidade)",
      "Lei nº 8.987/1995",
      "Lei nº 9.784/1999"
    ]
  },
  {
    id: "trabalho",
    nome: "Direito do Trabalho",
    abrev: "Trabalho",
    cor: "#ca8a04",
    questoes: 5,
    opcional: false,
    eixos: [
      "Relação de emprego e contrato de trabalho",
      "Alteração, suspensão e interrupção",
      "Jornada e intervalos",
      "Remuneração e salário",
      "Estabilidade",
      "Extinção contratual e verbas rescisórias",
      "Direito coletivo"
    ],
    legislacao: [
      "CLT (Decreto-Lei nº 5.452/1943)",
      "CF/88 (art. 7º)",
      "Lei do FGTS (Lei nº 8.036/1990)",
      "Súmulas e OJs do TST"
    ]
  },
  {
    id: "proc-trabalho",
    nome: "Processo do Trabalho",
    abrev: "Proc. Trabalho",
    cor: "#a16207",
    questoes: 5,
    opcional: false,
    eixos: [
      "Competência da Justiça do Trabalho",
      "Atos, termos e prazos",
      "Audiência e provas",
      "Ritos (ordinário e sumaríssimo)",
      "Recursos trabalhistas",
      "Execução trabalhista e embargos"
    ],
    legislacao: [
      "CLT (arts. 643 a 910, com destaque para arts. 763 a 899)",
      "CF/88 (art. 114)",
      "Instruções Normativas e Súmulas do TST"
    ]
  },
  {
    id: "tributario",
    nome: "Direito Tributário",
    abrev: "Tributário",
    cor: "#db2777",
    questoes: 5,
    opcional: false,
    eixos: [
      "Limitações constitucionais ao poder de tributar (princípios e imunidades)",
      "Competência e espécies tributárias",
      "Obrigação, responsabilidade e lançamento",
      "Suspensão, extinção e exclusão do crédito",
      "Impostos em espécie"
    ],
    legislacao: [
      "CF/88 (arts. 145 a 162)",
      "Código Tributário Nacional (Lei nº 5.172/1966)",
      "Lei de Execução Fiscal (Lei nº 6.830/1980)"
    ]
  },
  {
    id: "empresarial",
    nome: "Direito Empresarial",
    abrev: "Empresarial",
    cor: "#0d9488",
    questoes: 4,
    opcional: false,
    eixos: [
      "Teoria geral da empresa e estabelecimento",
      "Direito societário (LTDA, S/A e desconsideração)",
      "Títulos de crédito",
      "Contratos empresariais",
      "Falência e recuperação judicial"
    ],
    legislacao: [
      "Código Civil (arts. 966 a 1.195)",
      "Lei nº 11.101/2005 (Falências e Recuperação)",
      "Lei das S/A (Lei nº 6.404/1976)",
      "Leis Cambiárias (Decreto-Lei nº 576/1969 e Lei nº 5.764/1971)"
    ]
  },
  {
    id: "eca",
    nome: "ECA",
    abrev: "ECA",
    cor: "#e11d48",
    questoes: 2,
    opcional: false,
    eixos: [
      "Direitos fundamentais e autorização para viajar",
      "Família natural e substituta (guarda, tutela e adoção)",
      "Medidas de proteção",
      "Ato infracional e medidas socioeducativas",
      "Conselho Tutelar"
    ],
    legislacao: [
      "Estatuto da Criança e do Adolescente (Lei nº 8.069/1990)",
      "Lei do SINASE (Lei nº 12.594/2012)"
    ]
  },
  {
    id: "consumidor",
    nome: "Direito do Consumidor",
    abrev: "Consumidor",
    cor: "#4f46e5",
    questoes: 2,
    opcional: false,
    eixos: [
      "Conceito de consumidor e fornecedor",
      "Direitos básicos e inversão do ônus da prova",
      "Responsabilidade pelo fato (defeito) e pelo vício",
      "Práticas abusivas",
      "Proteção contratual e superendividamento"
    ],
    legislacao: [
      "Código de Defesa do Consumidor (Lei nº 8.078/1990)",
      "Lei do Superendividamento (Lei nº 14.181/2021)"
    ]
  },
  {
    id: "etica",
    nome: "Ética Profissional",
    abrev: "Ética",
    cor: "#9333ea",
    questoes: 8,
    opcional: true, // módulo complementar opcional — fora do núcleo obrigatório
    eixos: [
      "Estatuto da Advocacia e órgãos de gestão",
      "Advogado empregado, estagiário e atividade privativa",
      "Deveres, prerrogativas e responsabilidade",
      "Publicidade e captação de clientela",
      "Honorários e advocacia pro bono",
      "Infrações e sanções disciplinares"
    ],
    legislacao: [
      "Estatuto da Advocacia (Lei nº 8.906/1994)",
      "Código de Ética e Disciplina da OAB (Resolução nº 205/2016)",
      "Provimentos e Súmulas do Conselho Federal da OAB"
    ]
  }
];

/* Disciplinas que compõem o núcleo obrigatório (12 matérias = 58/80 questões) */
window.OAB_NUCLEO = window.OAB_DISCIPLINAS.filter(function (d) { return !d.opcional; });

/* Parâmetros gerais da prova */
window.OAB_PROVA = {
  data: "2027-01-10",
  dataTexto: "10 de janeiro de 2027 (domingo)",
  edicao: "48º Exame de Ordem Unificado — 1ª Fase",
  banca: "FGV",
  totalQuestoes: 80,
  corte: 40,
  duracaoMin: 300,
  questoesNucleo: 58,
  questoesComEtica: 66
};
