/* =========================================================================
   OAB 48 — Etapa 4: Gerador do Cronograma Intensivo (30/11/2026 → 10/01/2027)
   Fonte: Especificação, Tabela 3 (rotina semanal) e Tabela 4 (macro 6 semanas)
   Geração determinística — não requer arquivo de dados externo.
   ========================================================================= */

(function (global) {
  "use strict";

  var INICIO = "2026-11-30";
  var FIM = "2027-01-09";
  var PROVA = "2027-01-10";

  var NOMES_DIA = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];

  /* ---- helpers de data (UTC para não sofrer com fuso) ---- */
  function parse(s) {
    var p = s.split("-");
    return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2]));
  }
  function iso(d) {
    return d.toISOString().slice(0, 10);
  }
  function addDays(s, n) {
    var d = parse(s);
    d.setUTCDate(d.getUTCDate() + n);
    return iso(d);
  }
  function dow(s) { return parse(s).getUTCDay(); }        // 0=Dom
  function ddmm(s) { var p = s.split("-"); return p[2] + "/" + p[1]; }
  function ddmmfull(s) { var p = s.split("-"); return p[2] + "/" + p[1] + "/" + p[0]; }
  function between(s, a, b) { return s >= a && s <= b; }

  /* ---- estrutura macro: 6 semanas (Tabela 4) ---- */
  var SEMANAS = [
    {
      n: 1, inicio: "2026-11-30", fim: "2026-12-06",
      fase: "Base de Maior Peso (Parte I)",
      disciplinas: ["constitucional", "civil", "penal", "proc-civil"],
      simulado: { data: "2026-12-05", label: "Simulado Real #1" },
      pausas: ["2026-12-06"],
      nota: "Núcleo de maior incidência + leitura dirigida de lei seca."
    },
    {
      n: 2, inicio: "2026-12-07", fim: "2026-12-13",
      fase: "Base de Maior Peso (Parte II)",
      disciplinas: ["proc-penal", "administrativo", "trabalho", "proc-trabalho"],
      simulado: { data: "2026-12-12", label: "Simulado Real #2" },
      pausas: ["2026-12-13"],
      nota: "Aulas do acervo + baterias de 10 questões por assunto estudado."
    },
    {
      n: 3, inicio: "2026-12-14", fim: "2026-12-20",
      fase: "Fechamento do Ciclo das 12 Matérias",
      disciplinas: ["tributario", "empresarial", "eca", "consumidor"],
      simulado: { data: "2026-12-19", label: "Simulado Real #3" },
      pausas: ["2026-12-20"],
      nota: "Inclui reforço dos temas de Faixa A de Direito Civil e Direito Penal."
    },
    {
      n: 4, inicio: "2026-12-21", fim: "2026-12-27",
      fase: "Aprofundamento Dirigido (Ciclo 2)",
      disciplinas: ["constitucional", "administrativo", "proc-civil", "proc-penal"],
      simulado: { data: "2026-12-26", label: "Simulado Real #4" },
      pausas: ["2026-12-25", "2026-12-27"],
      reduzidos: ["2026-12-24"],
      nota: "Revisão de altíssima incidência + correção de lacunas. 24/12 com jornada reduzida."
    },
    {
      n: 5, inicio: "2026-12-28", fim: "2027-01-03",
      fase: "Reta Final de Alta Retenção",
      disciplinas: ["trabalho", "proc-trabalho", "tributario", "empresarial"],
      simulado: { data: "2027-01-02", label: "Simulado Real #5" },
      pausas: ["2027-01-01", "2027-01-03"],
      reduzidos: ["2026-12-31"],
      nota: "Reforço dirigido nas 4 disciplinas de menor desempenho nos simulados. 31/12 com jornada reduzida."
    },
    {
      n: 6, inicio: "2027-01-04", fim: "2027-01-09",
      fase: "Revisão Geral e Calibração Final",
      disciplinas: ["constitucional", "civil", "penal", "proc-civil", "proc-penal", "administrativo", "trabalho", "proc-trabalho", "tributario", "empresarial", "eca", "consumidor"],
      simulado: { data: "2027-01-07", label: "Simulado Final" },
      pausas: ["2027-01-09"],
      nota: "Varredura de 100% dos temas de Faixa A nas 12 matérias + Caderno de Erros + mini-simulados cronometrados."
    }
  ];

  /* pares diários de disciplinas (manhã = A, tarde = B) */
  var PARES = [
    [0, 1], // Segunda
    [2, 3], // Terça
    [0, 2], // Quarta
    [1, 3], // Quinta
    [0, 3]  // Sexta
  ];

  function turnosEstudo(disciplinas, semana, dataISO) {
    if (semana.n === 6) {
      var idx = (parse(dataISO).getUTCDate() - 4) % 4;
      var trio = [disciplinas[idx], disciplinas[(idx + 4) % 12], disciplinas[(idx + 8) % 12]];
      return [
        {
          id: "manha", rotulo: "Manhã", hora: "3h – 3h30", titulo: "Revisão de Faixa A — Bloco Teórico",
          duracaoMin: 195,
          atividades: [
            "Revisão ativa dos temas de Faixa A em: " + trio.map(nomeCurto).join(", "),
            "Leitura grifada da legislação destacada dos assuntos revistos",
            "Marcar no checklist os subtemas dominados e reabrir os pendentes"
          ]
        },
        {
          id: "tarde", rotulo: "Tarde", hora: "3h00", titulo: "Caderno Misto de Retas Finais",
          duracaoMin: 180,
          atividades: [
            "Bateria de 10 questões — Faixa A (matéria 1 do trio)",
            "Bateria de 10 questões — Faixa A (matéria 2 do trio)",
            "Bateria de 10 questões — Faixa A (matéria 3 do trio)",
            "Correção fundamentada artigo a artigo (45 min)"
          ]
        },
        {
          id: "noite", rotulo: "Noite", hora: "2h00", titulo: "Varredura e Calibração",
          duracaoMin: 120,
          atividades: [
            "Varredura integral do Caderno de Erros das 12 matérias (60 min)",
            "Leitura dirigida de legislação destacada de altíssima incidência (40 min)",
            "Mini-simulado cronometrado de 10 questões mistas (20 min)"
          ]
        }
      ];
    }

    var d = dow(dataISO);
    var par = PARES[d - 1] || PARES[0];
    var a = disciplinas[par[0]], b = disciplinas[par[1]];
    var ref = semana.n === 3 ? " + reforço dos temas de Faixa A de Civil e Penal" : "";
    return [
      {
        id: "manha", rotulo: "Manhã", hora: "3h – 3h30", titulo: "Bloco Teórico Principal (Disciplina A)",
        duracaoMin: 200, foco: a,
        atividades: [
          "Aulas do acervo sobre assuntos de Faixa A/B de " + nome(a),
          "Leitura ativa e grifada da legislação destacada do tema",
          "Anotar subtemas e base normativa no bloco de anotações"
        ]
      },
      {
        id: "tarde", rotulo: "Tarde", hora: "3h00", titulo: "Bloco Secundário + Prática Dirigida (Disciplina B)",
        duracaoMin: 180, foco: b,
        atividades: [
          "Aulas do acervo de " + nome(b) + " (1h45)",
          "Bateria de 10 questões do assunto da manhã — correção fundamentada (35 min)",
          "Bateria de 10 questões do assunto da tarde — correção fundamentada (40 min)"
        ]
      },
      {
        id: "noite", rotulo: "Noite", hora: "2h00", titulo: "Consolidação e Revisão Ativa",
        duracaoMin: 120,
        atividades: [
          "Revisão do Caderno de Erros do dia e da semana (45 min)",
          "Leitura dirigida de lei seca de alta incidência (45 min)",
          "Bateria rápida de 10 questões mistas das 12 matérias (30 min)" + ref
        ]
      }
    ];
  }

  function nome(id) {
    var arr = (global.OAB_DISCIPLINAS || []);
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i].nome;
    return id;
  }
  function nomeCurto(id) {
    var arr = (global.OAB_DISCIPLINAS || []);
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i].abrev;
    return id;
  }

  function diaSimulado(label) {
    return {
      tipo: "simulado",
      turnos: [
        {
          id: "manha", rotulo: "Manhã/Tarde", hora: "5h cronometradas", titulo: label,
          duracaoMin: 300,
          atividades: [
            "Aplicação integral de prova oficial anterior em condições reais de exame",
            "Cartão-resposta com navegação livre e marcação de dúvida",
            "Apuração frente ao corte de 40 acertos em 80 questões"
          ]
        },
        {
          id: "tarde", rotulo: "Correção", hora: "2h00", titulo: "Correção Diagnóstica",
          duracaoMin: 120,
          atividades: [
            "Correção item a item com fundamentação legal",
            "Relatório de acertos por disciplina e tempo médio por questão",
            "Envio automático de todas as questões erradas para o Caderno de Erros"
          ]
        }
      ],
      obs: "Noite livre — pausa obrigatória após a correção."
    };
  }

  /* ---------------- montagem do cronograma ---------------- */
  function gerar() {
    var saida = { inicio: INICIO, fim: FIM, prova: PROVA, semanas: [], dias: {} };
    var atual = INICIO;
    var contadorProvas = 0;

    while (between(atual, INICIO, FIM)) {
      var sem = null;
      for (var i = 0; i < SEMANAS.length; i++) {
        if (between(atual, SEMANAS[i].inicio, SEMANAS[i].fim)) { sem = SEMANAS[i]; break; }
      }
      if (!sem) { atual = addDays(atual, 1); continue; }

      var d = dow(atual);
      var dia = { data: atual, dataTexto: ddmmfull(atual), diaSemana: NOMES_DIA[d], numeroSemana: sem.n, tipo: "estudo", turnos: [], obs: "" };
      var fimSemana = parse(sem.fim);

      /* --- SÁBADO --- */
      if (d === 6) {
        if (sem.simulado && sem.simulado.data === atual) {
          dia.tipo = "simulado";
          dia.turnos = diaSimulado(sem.simulado.label).turnos;
          dia.obs = sem.simulado.label + " — noite livre após a correção.";
        } else {
          dia.tipo = "simulado";
          dia.turnos = diaSimulado("Simulado Semanal (prova real completa)").turnos;
          dia.obs = "Noite livre.";
        }
      }
      /* --- DOMINGO --- */
      else if (d === 0) {
        dia.tipo = "pausa";
        dia.obs = "Folga integral programada — descanso mental obrigatório, sem metas de estudo.";
        dia.turnos = [];
      }
      /* --- DIA ESPECÍFICO --- */
      else if (atual === "2026-12-24") {
        dia.tipo = "reduzido";
        dia.turnos = [turnosEstudo(sem.disciplinas, sem, atual)[0]];
        dia.obs = "Véspera de Natal — apenas o turno da manhã (3h). Tarde e noite livres.";
      }
      else if (atual === "2026-12-31") {
        dia.tipo = "reduzido";
        dia.turnos = [turnosEstudo(sem.disciplinas, sem, atual)[0]];
        dia.obs = "Véspera de Ano-Novo — apenas o turno da manhã (3h). Tarde e noite livres.";
      }
      else if (atual === "2026-12-25" || atual === "2027-01-01") {
        dia.tipo = "pausa";
        dia.obs = atual === "2026-12-25" ? "Folga integral de Natal." : "Folga integral de Ano-Novo.";
        dia.turnos = [];
      }
      else if (atual === "2027-01-07") {
        dia.tipo = "simulado";
        dia.turnos = diaSimulado("Simulado Final").turnos;
        dia.obs = "Simulado Final — calibração antes da semana da prova.";
      }
      else {
        dia.turnos = turnosEstudo(sem.disciplinas, sem, atual);
      }

      /* semana já terminou mas o dia caiu nela? ok */
      saida.dias[atual] = dia;
      if (!saida.semanas.length || saida.semanas[saida.semanas.length - 1].n !== sem.n) {
        saida.semanas.push({
          n: sem.n, inicio: sem.inicio, fim: sem.fim, fase: sem.fase,
          disciplinas: sem.disciplinas, simulado: sem.simulado,
          pausas: sem.pausas, reduzidos: sem.reduzidos || [], nota: sem.nota
        });
      }
      atual = addDays(atual, 1);
    }

    /* --- dia da véspera da prova (09/01/2027) --- */
    var v = saida.dias["2027-01-09"];
    if (v) {
      v.tipo = "reduzido";
      v.turnos = [{
        id: "manha", rotulo: "Manhã", hora: "até 3h", titulo: "Revisão Leve Pré-Prova",
        duracaoMin: 180,
        atividades: [
          "Revisão leve de súmulas e legislação destacada",
          "Reabertura do Caderno de Erros — apenas erros repetidos",
          "Sem conteúdo novo"
        ]
      }];
      v.obs = "Véspera da OAB 48 — tarde e noite de descanso absoluto.";
    }

    /* --- dia da prova --- */
    saida.dias[PROVA] = {
      data: PROVA, dataTexto: "10/01/2027", diaSemana: "Domingo", tipo: "prova", numeroSemana: 7,
      turnos: [], obs: "48º Exame de Ordem Unificado — 1ª Fase (80 questões, 5 horas de duração)."
    };

    return saida;
  }

  global.OAB_Cronograma = { gerar: gerar, SEMANAS: SEMANAS };
})(window);
