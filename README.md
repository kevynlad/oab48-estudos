# OAB 48 — Rotina Inteligente e Plataforma de Estudos

Site estático (HTML + JS puro, sem build, sem servidor) para a **1ª Fase do 48º Exame
de Ordem Unificado (OAB/FGV)**, prova em **10 de janeiro de 2027**.

Abra `index.html` direto no navegador. Tudo roda em `file://`.

---

## Como usar

1. Abra `index.html` (duplo clique).
2. **Painel da Rotina** — contagem regressiva, agenda dia a dia dos 3 turnos,
   checklist de conclusão, alertas de dias de pausa e % de cumprimento
   (do dia, da semana e do ciclo inteiro).
3. **Raio-X e Leis** — ranking de incidência das 10 últimas provas (38º–47º EOU),
   curva ABC, subtemas e checklist de leitura da legislação por tema.
4. **Configurações** — horários de início de cada turno, interruptor da Ética
   (opcional) e **Exportar/Importar Backup** em JSON.

O progresso fica no `localStorage` do navegador. Use **Exportar backup** com frequência.

---

## Estrutura

```
oab48-estudos/
├─ index.html            shell + carga dos scripts
├─ css/styles.css        tema único, responsivo
├─ data/
│  ├─ disciplinas.js     13 matérias (12 núcleo + Ética opcional), eixos e legislação
│  └─ estatistica.js     Etapa 1 — taxonomia de 4 níveis, curva ABC e frequências
└─ js/
   ├─ store.js           localStorage + resumos + backup
   ├─ cronograma.js      Etapa 4 — gerador do ciclo 30/11/2026 → 10/01/2027
   ├─ painel.js          Módulo 1 — rotina diária
   ├─ raiox.js           Módulo 3 — raio-x estatístico e legislação
   └─ app.js             roteador, navegação, configurações
```

Não há `fetch` nem módulos ES — os dados são arquivos JS que atribuem a
`window.OAB_*`, por isso o site abre sem servidor.

---

## Cronograma gerado (regras da especificação, Tabelas 3 e 4)

| | |
|---|---|
| Início | 30/11/2026 (segunda) |
| Prova | 10/01/2027 (domingo) |
| Dias | 42 (25 de estudo, 6 de simulado, 7 de pausa, 3 reduzidos, 1 prova) |
| Carga média/dia de estudo | ~8h20 (manhã 3h–3h30, tarde 3h, noite 2h) |
| Semana 1 | Constitucional, Civil, Penal, Processo Civil — Simulado #1 05/12 |
| Semana 2 | Processo Penal, Administrativo, Trabalho, Processo do Trabalho — Simulado #2 12/12 |
| Semana 3 | Tributário, Empresarial, ECA, Consumidor + reforço Civil/Penal — Simulado #3 19/12 |
| Semana 4 | Ciclo 2 dirigido (Constit., Admin., Proc. Civil, Proc. Penal) — 24/12 reduzido, 25/12 folga, Simulado #4 26/12 |
| Semana 5 | Reta final Trabalho, Proc. Trabalho, Tributário, Empresarial — 31/12 reduzido, 01/01 folga, Simulado #5 02/01 |
| Semana 6 | Revisão geral de Faixa A nas 12 matérias — **Simulado Final 07/01**, véspera leve 09/01 |

Domingos sempre de folga: 06/12, 13/12, 20/12, 27/12, 03/01.

Para mudar datas ou disciplinas, edite a constante `SEMANAS` em `js/cronograma.js`.

---

## ⚠ Origem dos números do Raio-X

`data/estatistica.js` está em **modo preliminar**.

- A **estrutura** (87 assuntos, subtemas, base normativa e faixas A/B/C) é definitiva
  e segue a taxonomia de 4 níveis da especificação.
- O campo `freq` é uma **estimativa** calibrada pelos pesos históricos por matéria
  (Tabela 1 da especificação). Os totais fecham exatamente com
  `questões por prova × 10` em todas as disciplinas.
- O banner de aviso no topo da página some sozinho quando você trocar
  `EST.auditavel` para `false`.

**Como calibrar:** quando as 800 questões oficiais (38º–47º EOU) forem tabuladas,
substitua apenas os valores de `freq` em `data/estatistica.js` e desligue o banner.
A interface recalcula sozinha os percentuais, o ranking e a curva ABC.

---

## Módulos pendentes

| Módulo | Status | O que falta |
|---|---|---|
| 1. Painel da Rotina | pronto | — |
| 2. Trilha de Aulas | estrutura vazia | link/listagem do acervo de aulas (Google Drive ou portal Ceisc) |
| 3. Raio-X e Leis | pronto (frequências preliminares) | tabulação oficial das 10 provas |
| 4. Banco de Questões | estrutura vazia | 800 questões oficiais + gabaritos + questões inéditas padrão FGV |
| 5. Simulados Reais | estrutura vazia | cadernos completos das edições 38ª–47ª |
| 6. Caderno de Erros | estrutura vazia | depende dos módulos 4 e 5 |
| Configurações | pronto | — |
