/* =========================================================================
   OAB 48 — Módulo 1: Painel da Rotina Diária
   Contagem regressiva • 3 turnos • checklist • alertas de pausa • % de cumprimento
   ========================================================================= */

(function (global) {
  "use strict";

  var S = global.OAB_Store;
  var PROVA = "2027-01-10";
  var hojeISO;
  var dataSel;
  var crono;

  /* data local (não UTC): às 21h+ no Brasil o toISOString() já devolve amanhã */
  function isoHoje() {
    var d = new Date();
    var m = String(d.getMonth() + 1); if (m.length < 2) m = "0" + m;
    var b = String(d.getDate()); if (b.length < 2) b = "0" + b;
    return d.getFullYear() + "-" + m + "-" + b;
  }

  function clamp(d) {
    if (d < "2026-11-30") return "2026-11-30";
    if (d > "2027-01-10") return "2027-01-10";
    return d;
  }

  function diasAte(de, ate) {
    var a = new Date(de + "T00:00:00Z"), b = new Date(ate + "T00:00:00Z");
    return Math.round((b - a) / 86400000);
  }

  function nomeDisc(id) {
    var arr = global.OAB_DISCIPLINAS || [];
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i];
    return { nome: id, cor: "#64748b", abrev: id };
  }

  function tipoLabel(t) {
    return { estudo: "Estudo intensivo", simulado: "Simulado real", pausa: "Dia de pausa", reduzido: "Jornada reduzida", prova: "Dia da Prova" }[t] || t;
  }

  /* ------------------------------------------------------------------ */
  function render() {
    hojeISO = isoHoje();
    dataSel = clamp(dataSel || (hojeISO >= "2026-11-30" && hojeISO <= "2027-01-10" ? hojeISO : "2026-11-30"));
    crono = global.OAB_Cronograma.gerar();
    var root = document.getElementById("painel-root");
    if (!root) return;

    var restam = diasAte(hojeISO > PROVA ? PROVA : hojeISO, PROVA);
    var dia = crono.dias[dataSel];
    var resumo = S.resumoDia(dataSel, dia.turnos || []);
    var semana = crono.semanas.find(function (s) { return s.n === dia.numeroSemana; });
    var resSemana = semana ? S.resumoPeriodo(crono, semana.inicio, semana.fim > "2027-01-10" ? "2027-01-10" : semana.fim) : null;
    var resGeral = S.resumoPeriodo(crono, "2026-11-30", "2027-01-09");
    var hor = S.horarios();

    /* durações configuradas pelo usuário (null se não interpretadas) */
    var usaCfg = dia.tipo === "estudo" || dia.tipo === "reduzido";
    var cfgDur = {};
    ["manha", "tarde", "noite"].forEach(function (k) { cfgDur[k] = S.duracaoMin(hor[k] ? hor[k].duracao : null); });

    /* carga do dia: turnos seguem a duração configurada; simulado/prova usam a planejada */
    var cargaDia = 0;
    (dia.turnos || []).forEach(function (t) {
      cargaDia += (usaCfg && cfgDur[t.id] != null) ? cfgDur[t.id] : (t.duracaoMin || 0);
    });
    var cargaTxt = (dia.turnos && dia.turnos.length) ? S.fmtDur(cargaDia) : "—";
    var cargaSub = dia.tipo === "estudo" ? "meta 8h–8h30 da spec"
      : dia.tipo === "simulado" ? "prova 5h + correção"
      : dia.tipo === "reduzido" ? "jornada reduzida"
      : dia.tipo === "pausa" ? "folga programada" : "dia da prova";

    var isPausa = dia.tipo === "pausa" || dia.tipo === "prova";
    var alerta = "";

    if (dia.tipo === "pausa") {
      alerta = '<div class="alert alert-pausa"><strong>Dia de pausa programado.</strong> ' + esc(dia.obs || "Descanso integral sem metas de estudo.") + '</div>';
    } else if (dia.tipo === "reduzido") {
      alerta = '<div class="alert alert-atencao"><strong>Jornada reduzida.</strong> ' + esc(dia.obs || "") + '</div>';
    } else if (dia.tipo === "simulado") {
      alerta = '<div class="alert alert-simulado"><strong>' + esc(dia.obs || "Simulado real.") + '</strong> Prova cronometrada em condições de exame.</div>';
    } else if (dia.tipo === "prova") {
      alerta = '<div class="alert alert-prova"><strong>Dia da Prova — 48º EOU.</strong> ' + esc(dia.obs) + '</div>';
    } else {
      alerta = '<div class="alert alert-info"><strong>' + esc(semana ? semana.fase : '') + '</strong> ' + esc(semana ? semana.nota : '') + '</div>';
    }

    /* alerta de carga: só em dia de estudo (pausas/reduzidos/simulados têm lógica própria) */
    var alertaCfg = "";
    if (dia.tipo === "estudo" && (cargaDia < 480 || cargaDia > 510)) {
      alertaCfg = '<div class="alert alert-atencao"><strong>Carga fora da meta.</strong> ' +
        'Sua configuração totaliza <strong>' + esc(S.fmtDur(cargaDia)) + '</strong> por dia — ' +
        (cargaDia < 480 ? 'abaixo' : 'acima') + ' da faixa de 8h a 8h30 líquidas prevista na especificação. ' +
        'Ajuste em <a href="#/config">Configurações</a>.</div>';
    }

    var html = "";

    /* ---------- topo: contagem regressiva ---------- */
    html += '<div class="hero">';
    html += '<div class="hero-main">';
    html += '<span class="hero-kicker">' + esc(global.OAB_PROVA.edicao) + '</span>';
    html += '<div class="countdown">';
    if (restam <= 0) {
      html += '<span class="cd-num">0</span><span class="cd-lab">dia — chegou a hora</span>';
    } else {
      html += '<span class="cd-num">' + restam + '</span><span class="cd-lab">' + (restam === 1 ? 'dia para a prova' : 'dias para a prova') + '</span>';
    }
    html += '</div>';
    html += '<p class="hero-sub">Prova em ' + esc(global.OAB_PROVA.dataTexto) + ' · corte ' + global.OAB_PROVA.corte + '/' + global.OAB_PROVA.totalQuestoes + ' acertos · escopo ' + global.OAB_PROVA.questoesNucleo + '/' + global.OAB_PROVA.totalQuestoes + ' questões</p>';
    html += '</div>';
    html += '<div class="hero-stats">';
    html += stat('Cumprimento da semana', resSemana ? resSemana.pct + '%' : '—', resSemana ? resSemana.feitos + ' de ' + resSemana.total + ' itens' : 'fora do ciclo');
    html += stat('Cumprimento do ciclo', resGeral.pct + '%', resGeral.diasCumpridos + ' de ' + resGeral.diasComMeta + ' dias fechados');
    html += stat('Carga do dia', cargaTxt, cargaSub);
    html += stat('Hoje', hojeISO.split("-").reverse().slice(0, 2).join("/") + '/' + hojeISO.slice(0, 4), hojeISO >= "2027-01-10" ? 'prova encerrada' : 'em curso');
    html += '</div>';
    html += '</div>';

    /* ---------- navegação de dia ---------- */
    html += '<div class="daynav">';
    html += '<button class="btn" data-nav="-1">← Dia anterior</button>';
    html += '<div class="daynav-center">';
    html += '<label class="daynav-label">Ver dia</label>';
    html += '<input type="date" id="pd-data" value="' + dataSel + '" min="2026-11-30" max="2027-01-10">';
    html += '<button class="btn btn-ghost" data-nav="hoje">Hoje</button>';
    html += '</div>';
    html += '<button class="btn" data-nav="1">Dia seguinte →</button>';
    html += '</div>';

    /* ---------- cabeçalho do dia ---------- */
    html += '<div class="dayhead">';
    html += '<div>';
    html += '<h2>' + esc(dia.diaSemana) + ', <span class="dim">' + dia.dataTexto + '</span></h2>';
    html += '<span class="chip chip-' + dia.tipo + '">' + tipoLabel(dia.tipo) + '</span>';
    html += (semana ? '<span class="chip chip-ghost">Semana ' + semana.n + ' — ' + esc(semana.fase) + '</span>' : '');
    html += '</div>';
    html += '<div class="ring" style="--p:' + resumo.pct + '"><span>' + resumo.pct + '%</span><small>' + resumo.feitos + '/' + resumo.total + ' itens</small></div>';
    html += '</div>';

    html += alerta;
    html += alertaCfg;

    /* ---------- turnos ---------- */
    if (!dia.turnos || !dia.turnos.length) {
      html += '<div class="empty"><p>Nenhuma meta de estudo para este dia.</p></div>';
    } else {
      html += '<div class="turnos">';
      dia.turnos.forEach(function (t) {
        var p = S.progresso(dataSel);
        var h = hor[t.id] || hor[t.foco] || null;
        var horas = t.id === "manha" || t.rotulo.indexOf("Manhã") === 0 ? hor.manha
          : (t.id === "tarde" || t.rotulo.indexOf("Correção") === 0 || t.rotulo.indexOf("Manhã/Tarde") === 0) ? hor.tarde
          : hor.noite;
        var feitos = (t.atividades || []).filter(function (_, i) { return p[t.id + ":" + i]; }).length;
        var dur = (horas && usaCfg) ? cfgDur[t.id] : null;

        html += '<section class="turno" data-turno="' + t.id + '">';
        html += '<header class="turno-head">';
        html += '<div><span class="turno-rotulo">' + esc(t.rotulo) + '</span><h3>' + esc(t.titulo) + '</h3></div>';
        html += '<div class="turno-meta">';
        if (dur != null && horas.inicio) html += '<span class="chip chip-hora">' + esc(janela(horas.inicio, dur)) + '</span>';
        else html += '<span class="chip chip-hora">' + esc(t.hora) + '</span>';
        if (dur != null) html += '<span class="chip chip-ghost">' + esc(S.fmtDur(dur)) + '</span>';
        else if (horas && t.tipo !== "pausa") html += '<span class="chip chip-ghost">início ' + horas.inicio + '</span>';
        html += '<span class="chip chip-ghost">' + feitos + '/' + t.atividades.length + '</span></div>';
        html += '</header>';

        if (t.foco) {
          var dd = nomeDisc(t.foco);
          html += '<p class="turno-foco"><span class="dot" style="background:' + dd.cor + '"></span> Disciplina em foco: <strong>' + esc(dd.nome) + '</strong></p>';
        }

        html += '<ul class="checklist">';
        (t.atividades || []).forEach(function (a, i) {
          var chave = t.id + ":" + i;
          var marcado = !!p[chave];
          html += '<li class="check' + (marcado ? ' on' : '') + '">' +
            '<label><input type="checkbox" data-k="' + chave + '"' + (marcado ? ' checked' : '') + '>' +
            '<span class="box" aria-hidden="true"></span>' +
            '<span class="txt">' + esc(a) + '</span></label></li>';
        });
        html += '</ul>';
        html += '</section>';
      });
      html += '</div>';
    }

    /* ---------- rodapé: semana + pausas ---------- */
    html += '<div class="grid-2">';
    if (semana) {
      html += '<div class="card"><h4>Semana ' + semana.n + ' · ' + esc(semana.fase) + '</h4>';
      html += '<p class="muted">' + esc(semana.nota) + '</p>';
      html += '<div class="bar"><i style="width:' + resSemana.pct + '%"></i></div>';
      html += '<p class="muted small">' + resSemana.feitos + ' de ' + resSemana.total + ' itens concluídos (' + resSemana.pct + '%)</p>';
      html += '<div class="chips">';
      html += '<span class="chip chip-simulado">Simulado: ' + esc(semana.simulado.label) + ' — ' + dd(semana.simulado.data) + '</span>';
      semana.pausas.forEach(function (p) { html += '<span class="chip chip-pausa">Pausa ' + dd(p) + '</span>'; });
      (semana.reduzidos || []).forEach(function (p) { html += '<span class="chip chip-atencao">Reduzido ' + dd(p) + '</span>'; });
      html += '</div>';
      html += '<div class="chips">';
      semana.disciplinas.forEach(function (id) {
        var d2 = nomeDisc(id);
        html += '<span class="chip"><span class="dot" style="background:' + d2.cor + '"></span>' + esc(d2.abrev) + '</span>';
      });
      html += '</div></div>';
    }

    html += '<div class="card"><h4>Política de pausas</h4><ul class="lista">';
    html += '<li>Todos os <strong>domingos</strong> do ciclo: folga total (06/12, 13/12, 20/12, 27/12 e 03/01) + noites de sábado após o simulado.</li>';
    html += '<li><strong>25/12</strong> (Natal) e <strong>01/01</strong> (Ano-Novo): folga integral. <strong>24/12</strong> e <strong>31/12</strong>: apenas o turno da manhã.</li>';
    html += '<li><strong>09/01</strong>: apenas revisão leve pela manhã (máx. 3h), tarde e noite de descanso absoluto.</li>';
    html += '<li>Carga-alvo: <strong>8h a 8h30 líquidas</strong> por dia de estudo — divididas em 3 turnos.</li>';
    html += '</ul>';
    html += '<div class="chips">';
    ['2026-12-06', '2026-12-13', '2026-12-20', '2026-12-25', '2026-12-27', '2027-01-01', '2027-01-03'].forEach(function (p) {
      var ativo = p === dataSel ? ' chip-on' : '';
      html += '<button class="chip chip-pausa' + ativo + '" data-goto="' + p + '">' + dd(p) + '</button>';
    });
    html += '</div></div>';
    html += '</div>';

    root.innerHTML = html;
    bind(root);
    desenharAnel();
  }

  function dd(s) { var p = s.split("-"); return p[2] + "/" + p[1]; }

  /* "07:00" + 180min -> "07:00–10:00" */
  function janela(inicio, min) {
    var p = String(inicio).split(":");
    var a = (+p[0]) * 60 + (+p[1] || 0);
    var b = a + min;
    function hhmm(x) { x = ((x % 1440) + 1440) % 1440; var h = Math.floor(x / 60), m = x % 60; return (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m; }
    return hhmm(a) + "–" + hhmm(b);
  }
  function esc(s) {var A=String.fromCharCode(38),L=String.fromCharCode(60),G=String.fromCharCode(62),Q=String.fromCharCode(34);var t=String(s==null?'':s);t=t.split(A).join(A+'amp;');t=t.split(L).join(A+'lt;');t=t.split(G).join(A+'gt;');t=t.split(Q).join(A+'quot;');return t; }
  function stat(t, v, s) {
    return '<div class="stat"><span class="stat-t">' + esc(t) + '</span><span class="stat-v">' + esc(v) + '</span><span class="stat-s">' + esc(s) + '</span></div>';
  }

  function bind(root) {
    root.querySelectorAll("[data-nav]").forEach(function (b) {
      b.addEventListener("click", function () {
        var v = b.getAttribute("data-nav");
        if (v === "hoje") { dataSel = isoHoje(); }
        else { dataSel = shift(dataSel, parseInt(v, 10)); }
        render();
      });
    });
    var inp = root.querySelector("#pd-data");
    if (inp) inp.addEventListener("change", function () { dataSel = inp.value; render(); });

    root.querySelectorAll("input[type=checkbox][data-k]").forEach(function (c) {
      c.addEventListener("change", function () {
        S.setCheck(dataSel, c.getAttribute("data-k"), c.checked);
        render();
      });
    });

    root.querySelectorAll("[data-goto]").forEach(function (b) {
      b.addEventListener("click", function () { dataSel = b.getAttribute("data-goto"); render(); });
    });
  }

  function shift(iso, n) {
    var d = new Date(iso + "T00:00:00Z");
    d.setUTCDate(d.getUTCDate() + n);
    return clamp(d.toISOString().slice(0, 10));
  }

  function desenharAnel() {
    var el = document.querySelector(".ring");
    if (!el) return;
    var p = parseInt(el.style.getPropertyValue("--p"), 10) || 0;
    el.style.background = "conic-gradient(var(--accent) " + (p * 3.6) + "deg, var(--track) 0deg)";
  }

  global.OAB_Painel = { render: render, setData: function (d) { dataSel = d; } };
})(window);
