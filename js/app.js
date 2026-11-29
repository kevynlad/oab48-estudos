/* =========================================================================
   OAB 48 — Shell do site: roteador, navegação, configurações e backup
   ========================================================================= */

(function (global) {
  "use strict";

  var S = global.OAB_Store;

  function esc(s) {
    var A = String.fromCharCode(38), L = String.fromCharCode(60), G = String.fromCharCode(62), Q = String.fromCharCode(34);
    var t = String(s == null ? "" : s);
    t = t.split(A).join(A + "amp;");
    t = t.split(L).join(A + "lt;");
    t = t.split(G).join(A + "gt;");
    t = t.split(Q).join(A + "quot;");
    return t;
  }

  var VIEWS = [
    { id: "painel", rotulo: "Painel da Rotina", n: "1", modulo: "Módulo 1" },
    { id: "trilha", rotulo: "Trilha de Aulas", n: "2", modulo: "Módulo 2" },
    { id: "raiox", rotulo: "Raio-X e Leis", n: "3", modulo: "Módulo 3" },
    { id: "questoes", rotulo: "Banco de Questões", n: "4", modulo: "Módulo 4" },
    { id: "simulados", rotulo: "Simulados Reais", n: "5", modulo: "Módulo 5" },
    { id: "erros", rotulo: "Caderno de Erros", n: "6", modulo: "Módulo 6" },
    { id: "config", rotulo: "Configurações", n: "⚙", modulo: "" }
  ];

  var atual = "painel";

  function nav() {
    var el = document.getElementById("nav");
    var html = "";
    VIEWS.forEach(function (v) {
      var pronto = ["painel", "raiox", "config"].indexOf(v.id) >= 0;
      html += '<a class="nav-i' + (atual === v.id ? ' on' : '') + '" href="#/' + v.id + '">' +
        '<span class="nav-n">' + v.n + '</span>' +
        '<span class="nav-t">' + esc(v.rotulo) + '</span>' +
        (pronto ? '' : '<span class="nav-badge">em breve</span>') +
        '</a>';
    });
    el.innerHTML = html;
  }

  function placeholder(id) {
    var mapa = {
      trilha: {
        titulo: "Trilha de Aulas (Etapa 2)",
        texto: "Lista filtrada do acervo de aulas, ordenada pela incidência das últimas 10 provas, com link direto para o vídeo/PDF, selo de incidência, bloco de legislação destacada e atalho para a bateria de 10 questões do tema.",
        falta: ["Link ou listagem estruturada das pastas e arquivos do acervo (Google Drive / portal Ceisc)", "Classificação de cada aula na taxonomia Disciplina → Assunto → Subtema", "Montagem das trilhas, descarte de Faixa C e eliminação de duplicidades"]
      },
      questoes: {
        titulo: "Banco de Questões e Filtros (Módulo 4)",
        texto: "Baterias automáticas de 10 questões por assunto estudado — prioridade para as questões oficiais do 38º ao 47º EOU e complementação com questões inéditas no padrão FGV, com transparência de origem em cada item. Painel de filtros combináveis: disciplina, assunto/subtema, origem, edição do exame, faixa de incidência, base legal e status do estudante.",
        falta: ["Questões oficiais das 10 últimas provas (800 itens) para montar a base real", "Redação das questões inéditas padrão FGV até completar 10 por assunto", "Gabarito comentado alternativa por alternativa, com artigo de lei"]
      },
      simulados: {
        titulo: "Simulados de Provas Reais (Módulo 5)",
        texto: "Modo Oficial Completo (80 questões / 5h) com cronômetro, navegação livre, marcação de dúvida e apuração frente ao corte de 40/80 — e Modo Foco nas 12 Disciplinas (~58 questões / 3h30). Relatório com acertos por disciplina, tempo médio por questão e envio automático dos erros para o Caderno de Erros.",
        falta: ["Cadernos oficiais completos das edições 38ª a 47ª", "Gabaritos oficiais para apuração", "Mapeamento questão → disciplina → assunto"]
      },
      erros: {
        titulo: "Caderno de Erros e Métricas (Módulo 6)",
        texto: "Agrupamento automático de questões erradas ou favoritadas, evolução semanal de acertos por disciplina e alimentação do turno noturno de revisão ativa.",
        falta: ["Dados de resolução dos módulos 4 e 5 (ainda em construção)"]
      }
    };
    var m = mapa[id];
    var h = '<div class="hero hero-sm"><div class="hero-main">';
    h += '<span class="hero-kicker">' + esc(m.titulo) + '</span>';
    h += '<h1 class="rx-title">Em construção</h1>';
    h += '<p class="hero-sub">' + esc(m.texto) + '</p>';
    h += '</div></div>';
    h += '<div class="card"><h4>O que falta para ligar este módulo</h4><ul class="lista">';
    m.falta.forEach(function (f) { h += '<li>' + esc(f) + '</li>'; });
    h += '</ul></div>';
    return h;
  }

  function config() {
    var hor = S.horarios();
    var per = S.perfil();
    var h = '<div class="hero hero-sm"><div class="hero-main"><span class="hero-kicker">Preferências</span>';
    h += '<h1 class="rx-title">Configurações</h1>';
    h += '<p class="hero-sub">Horários dos turnos, escopo opcional e backup do seu progresso.</p></div></div>';

    h += '<div class="grid-2">';

    h += '<div class="card"><h4>Horários dos turnos</h4><p class="muted small">A <strong>estrutura</strong> da rotina é fixa (3 turnos, dias e disciplinas). Aqui você define o <strong>horário de início</strong> e a <strong>duração</strong> de cada turno — o Painel passa a mostrar a janela real (ex.: 07:00–10:00), a carga do dia e avisa se ela ficar fora da meta de 8h–8h30.</p>';
    ["manha", "tarde", "noite"].forEach(function (t) {
      var rot = { manha: "Manhã", tarde: "Tarde", noite: "Noite" }[t];
      var min = S.duracaoMin(hor[t].duracao);
      if (min == null) { min = 180; hor[t].duracao = "3h00"; S.setHorarios(hor); }
      var hh = Math.floor(min / 60), mm = min % 60;
      var mins = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];
      if (mins.indexOf(mm) < 0) mins.push(mm);
      mins.sort(function (a, b) { return a - b; });

      h += '<div class="field"><label>' + rot + '</label>';
      h += '<input type="time" data-hor="' + t + '.inicio" value="' + esc(hor[t].inicio) + '">';
      h += '<div class="dur">';
      h += '<select data-dur="' + t + '.h" aria-label="Duração da ' + rot + ' — horas">';
      for (var i = 0; i <= 8; i++) h += '<option value="' + i + '"' + (i === hh ? ' selected' : '') + '>' + i + '</option>';
      h += '</select><span class="un">h</span>';
      h += '<select data-dur="' + t + '.m" aria-label="Duração da ' + rot + ' — minutos">';
      mins.forEach(function (v) { h += '<option value="' + v + '"' + (v === mm ? ' selected' : '') + '>' + (v < 10 ? '0' + v : v) + '</option>'; });
      h += '</select><span class="un">min</span>';
      h += '</div></div>';
    });
    h += '<div id="cfg-total" class="alert" style="margin-top:4px"></div>';
    h += '</div>';

    h += '<div class="card"><h4>Escopo e backup</h4>';
    h += '<label class="switch"><input type="checkbox" id="cfg-etica"' + (per.etica ? ' checked' : '') + '><span></span>Incluir Ética Profissional como módulo opcional</label>';
    h += '<p class="muted small">Mantém o núcleo obrigatório das 12 matérias (58/80) e libera Ética (mais 8 questões) no Raio-X e na Trilha — margem potencial de 66/80 questões.</p>';
    h += '<div class="btnrow"><button class="btn btn-primary" id="cfg-export">Exportar backup</button>';
    h += '<label class="btn btn-ghost" for="cfg-file">Importar backup<input type="file" id="cfg-file" accept="application/json" hidden></label>';
    h += '<button class="btn btn-ghost" id="cfg-reset">Limpar progresso</button></div>';
    h += '<p class="muted small">Armazenamento: ' + (S.hasLocalStorage ? 'navegador (localStorage) — exporte com frequência' : 'memória temporária neste navegador') + '</p>';
    h += '</div>';

    h += '</div>';

    h += '<div class="card"><h4>Insumos pendentes do projeto (Etapa 1 a 4)</h4><ul class="lista">';
    h += '<li><strong>Google Drive / acervo de aulas:</strong> link ou listagem estruturada de pastas e arquivos — obrigatório para a Trilha de Aulas.</li>';
    h += '<li><strong>Banco de questões oficiais:</strong> cadernos do 38º ao 47º EOU (800 questões) — obrigatório para calibrar a frequência do Raio-X e alimentar os Simulados.</li>';
    h += '<li><strong>Horários exatos</strong> dos turnos — ajuste acima.</li>';
    h += '<li><strong>Ética:</strong> decisão registrada acima (padrão: incluída como opcional).</li>';
    h += '</ul></div>';

    return h;
  }

  function bind() {
    if (atual === "painel") global.OAB_Painel.render();
    else if (atual === "raiox") global.OAB_RaioX.render();
    else {
      var root = document.getElementById(atual + "-root");
      if (!root) return;
      if (atual === "config") {
        root.innerHTML = config();

        /* total diário ao vivo + validação das durações */
        function pintarTotal() {
          var box = root.querySelector("#cfg-total");
          if (!box) return;
          var hh = S.horarios(), total = 0, invalido = [];
          ["manha", "tarde", "noite"].forEach(function (k) {
            var m = S.duracaoMin(hh[k].duracao);
            if (m == null) { if (String(hh[k].duracao || "").trim()) invalido.push(hh[k].duracao); }
            else total += m;
          });
          box.className = "alert";
          if (invalido.length) {
            box.className += " alert-atencao";
            box.innerHTML = '<strong>Não entendi a duração:</strong> ' + esc(invalido.join(", ")) +
              '. Use o formato <code>3h00</code>, <code>3h30</code>, <code>180min</code> ou <code>3,5h</code>.';
          } else if (total < 480) {
            box.className += " alert-atencao";
            box.innerHTML = '<strong>Total do dia: ' + esc(S.fmtDur(total)) + '</strong> — abaixo da meta de 8h–8h30. O Painel vai sinalizar.';
          } else if (total > 510) {
            box.className += " alert-atencao";
            box.innerHTML = '<strong>Total do dia: ' + esc(S.fmtDur(total)) + '</strong> — acima da meta de 8h–8h30 (risco de desgaste).';
          } else {
            box.className += " alert-info";
            box.innerHTML = '<strong>Total do dia: ' + esc(S.fmtDur(total)) + '</strong> ✓ dentro da meta de 8h–8h30.';
          }
        }

        root.querySelectorAll("[data-hor]").forEach(function (i) {
          i.addEventListener("change", function () {
            var hor = S.horarios();
            var p = i.getAttribute("data-hor").split(".");
            hor[p[0]][p[1]] = i.value;
            S.setHorarios(hor);
            pintarTotal();
          });
        });

        /* duração por seletores (horas + minutos) — impede valor inválido */
        root.querySelectorAll("[data-dur]").forEach(function (s) {
          s.addEventListener("change", function () {
            var tipo = s.getAttribute("data-dur").split(".")[0];
            var hs = root.querySelector('[data-dur="' + tipo + '.h"]');
            var ms = root.querySelector('[data-dur="' + tipo + '.m"]');
            if (!hs || !ms) return;
            var hh = parseInt(hs.value, 10) || 0;
            var mm = parseInt(ms.value, 10) || 0;
            var hor = S.horarios();
            hor[tipo].duracao = hh + "h" + (mm < 10 ? "0" + mm : mm);
            S.setHorarios(hor);
            pintarTotal();
          });
        });
        pintarTotal();
        var e = root.querySelector("#cfg-etica");
        if (e) e.addEventListener("change", function () { var p = S.perfil(); p.etica = e.checked; S.setPerfil(p); });
        var x = root.querySelector("#cfg-export");
        if (x) x.addEventListener("click", function () { S.baixarBackup(); });
        var f = root.querySelector("#cfg-file");
        if (f) f.addEventListener("change", function () {
          var fr = new FileReader();
          fr.onload = function () {
            try {
              var n = S.importar(String(fr.result));
              alert(n + " registros restaurados.");
              route();
            } catch (err) { alert("Falha ao importar: " + err.message); }
          };
          fr.readAsText(f.files[0]);
        });
        var r = root.querySelector("#cfg-reset");
        if (r) r.addEventListener("click", function () {
          if (!confirm("Limpar TODO o progresso salvo? Esta ação não pode ser desfeita.")) return;
          S.keys().forEach(function (k) { S.remove(k); });
          route();
        });
      } else {
        root.innerHTML = placeholder(atual);
      }
    }
  }

  function route() {
    var h = (location.hash || "").replace("#/", "").replace("#", "");
    if (!VIEWS.some(function (v) { return v.id === h; })) h = "painel";
    atual = h;
    document.querySelectorAll(".view").forEach(function (v) { v.hidden = v.id !== h + "-root"; });
    document.title = "OAB 48 — " + (VIEWS.filter(function (v) { return v.id === h; })[0] || {}).rotulo;
    var tv = document.getElementById("top-nav");
    if (tv) {
      var hoje = new Date();
      var prova = Date.UTC(2027, 0, 10);
      var rest = Math.ceil((prova - Date.UTC(hoje.getFullYear(), hoje.getMonth(), hoje.getDate())) / 86400000);
      tv.textContent = rest > 0 ? rest + " dias até a prova · 10/01/2027"
        : rest === 0 ? "Hoje é o dia da prova — boa sorte!" : "Prova realizada · 10/01/2027";
    }
    nav();
    bind();
  }

  /* data local no formato AAAA-MM-DD */
  function dataLocal() {
    var d = new Date();
    var m = String(d.getMonth() + 1); if (m.length < 2) m = "0" + m;
    var b = String(d.getDate()); if (b.length < 2) b = "0" + b;
    return d.getFullYear() + "-" + m + "-" + b;
  }

  /* mantém a página coerente com o calendário: se o dia virar com a aba
     aberta (ou o notebook dormindo), o painel e a contagem regressiva
     são redesenhados sozinhos */
  function vigiarData() {
    var ultima = dataLocal();
    function checar() {
      var agora = dataLocal();
      if (agora !== ultima) { ultima = agora; route(); }
    }
    setInterval(checar, 30000);
    document.addEventListener("visibilitychange", function () { if (!document.hidden) checar(); });
    window.addEventListener("focus", checar);
  }

  function init() {
    /* pré-gera os containers */
    var main = document.getElementById("view");
    main.innerHTML = VIEWS.map(function (v) { return '<div class="view" id="' + v.id + '-root"' + (v.id === "painel" ? '' : ' hidden') + '></div>'; }).join("");
    window.addEventListener("hashchange", route);
    route();
    vigiarData();
  }

  global.OAB_App = { init: init, route: route, go: function (id) { location.hash = "#/" + id; } };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})(window);
