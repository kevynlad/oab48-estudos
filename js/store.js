/* =========================================================================
   OAB 48 — Persistência local (localStorage) + Exportar/Importar Backup
   ========================================================================= */

(function (global) {
  "use strict";

  var PREFIX = "oab48.";
  var mem = {};              // fallback caso o navegador bloqueie localStorage

  function ok() {
    try { localStorage.setItem(PREFIX + "__t", "1"); localStorage.removeItem(PREFIX + "__t"); return true; }
    catch (e) { return false; }
  }
  var HAS_LS = ok();

  function get(key, fallback) {
    try {
      var raw = HAS_LS ? localStorage.getItem(PREFIX + key) : mem[PREFIX + key];
      return raw ? JSON.parse(raw) : (fallback === undefined ? null : fallback);
    } catch (e) { return fallback === undefined ? null : fallback; }
  }

  function set(key, value) {
    var raw = JSON.stringify(value);
    try {
      if (HAS_LS) localStorage.setItem(PREFIX + key, raw);
      else mem[PREFIX + key] = raw;
      return true;
    } catch (e) {
      mem[PREFIX + key] = raw;
      return false;
    }
  }

  function remove(key) {
    try { if (HAS_LS) localStorage.removeItem(PREFIX + key); } catch (e) {}
    delete mem[PREFIX + key];
  }

  function keys() {
    var out = [];
    try {
      if (HAS_LS) {
        for (var i = 0; i < localStorage.length; i++) {
          var k = localStorage.key(i);
          if (k && k.indexOf(PREFIX) === 0) out.push(k.slice(PREFIX.length));
        }
      }
    } catch (e) {}
    Object.keys(mem).forEach(function (k) {
      if (k.indexOf(PREFIX) === 0) out.push(k.slice(PREFIX.length));
    });
    return out.filter(function (v, i, a) { return a.indexOf(v) === i; }).sort();
  }

  /* ---------------- progresso diário ---------------- */
  function progresso(data) { return get("progresso." + data, {}) || {}; }
  function setCheck(data, chave, valor) {
    var p = progresso(data);
    p[chave] = !!valor;
    set("progresso." + data, p);
    return p;
  }

  function resumoDia(data, turnos) {
    var p = progresso(data);
    var total = 0, feitos = 0;
    (turnos || []).forEach(function (t) {
      (t.atividades || []).forEach(function (_, i) {
        total++;
        if (p[t.id + ":" + i]) feitos++;
      });
    });
    return { total: total, feitos: feitos, pct: total ? Math.round((feitos / total) * 100) : 0 };
  }

  /* percentual de cumprimento do plano em um intervalo de datas */
  function resumoPeriodo(crono, de, ate) {
    var total = 0, feitos = 0, diasComMeta = 0, diasCumpridos = 0;
    var atual = de;
    while (atual <= ate) {
      var d = crono.dias[atual];
      if (d && d.turnos && d.turnos.length) {
        diasComMeta++;
        var r = resumoDia(atual, d.turnos);
        total += r.total; feitos += r.feitos;
        if (r.pct >= 100) diasCumpridos++;
      }
      var dt = new Date(atual + "T00:00:00Z");
      dt.setUTCDate(dt.getUTCDate() + 1);
      atual = dt.toISOString().slice(0, 10);
    }
    return { total: total, feitos: feitos, pct: total ? Math.round((feitos / total) * 100) : 0, diasComMeta: diasComMeta, diasCumpridos: diasCumpridos };
  }

  /* ---------------- horários configurados ---------------- */
  var HORARIOS_PADRAO = {
    manha: { inicio: "07:00", duracao: "3h00" },
    tarde: { inicio: "14:00", duracao: "3h00" },
    noite: { inicio: "19:30", duracao: "2h00" }
  };
  function horarios() { return get("config.horarios", HORARIOS_PADRAO) || HORARIOS_PADRAO; }
  function setHorarios(h) { set("config.horarios", h); }

  /* ---------------- duração dos turnos ---------------- */
  /* aceita "3h00", "3h", "3h30", "2h30", "180min", "3,5h" ou número puro
     (<=12 é lido como horas, >12 como minutos). null se não entender. */
  function duracaoMin(s) {
    if (s == null) return null;
    var t = String(s).trim().toLowerCase().replace(/\s+/g, "");
    if (!t) return null;
    var m;
    if ((m = t.match(/^(\d{1,2})h(\d{1,2})?$/))) return (+m[1]) * 60 + (m[2] ? +m[2] : 0);
    if ((m = t.match(/^(\d{1,2})[,.](\d{1,2})h$/))) return (+m[1]) * 60 + Math.round((+("0." + m[2])) * 60);
    if ((m = t.match(/^(\d{1,3})min$/))) return +m[1];
    if ((m = t.match(/^(\d{1,3})$/))) { var n = +m[1]; return n <= 12 ? n * 60 : n; }
    return null;
  }

  /* minutos -> "8h00" / "8h30" / "45min" */
  function fmtDur(min) {
    if (min == null || isNaN(min)) return "—";
    var h = Math.floor(min / 60), m = min % 60;
    if (h === 0) return m + "min";
    return h + "h" + (m < 10 ? "0" + m : String(m));
  }

  function perfil() {
    return get("config.perfil", { etica: false, inicio: "2026-11-30" }) || { etica: false, inicio: "2026-11-30" };
  }
  function setPerfil(p) { set("config.perfil", p); }

  /* ---------------- backup ---------------- */
  function exportar() {
    var dados = { versao: 1, geradoEm: new Date().toISOString(), app: "OAB 48 — Plataforma de Estudos", itens: {} };
    keys().forEach(function (k) { dados.itens[k] = get(k, null); });
    return JSON.stringify(dados, null, 2);
  }

  function importar(texto) {
    var dados = JSON.parse(texto);
    if (!dados || !dados.itens) throw new Error("Arquivo de backup inválido.");
    Object.keys(dados.itens).forEach(function (k) { set(k, dados.itens[k]); });
    return Object.keys(dados.itens).length;
  }

  function baixarBackup() {
    var blob = new Blob([exportar()], { type: "application/json" });
    var a = document.createElement("a");
    var d = new Date();
    a.href = URL.createObjectURL(blob);
    a.download = "oab48-backup-" + d.toISOString().slice(0, 10) + ".json";
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  global.OAB_Store = {
    get: get, set: set, remove: remove, keys: keys, hasLocalStorage: HAS_LS,
    progresso: progresso, setCheck: setCheck, resumoDia: resumoDia, resumoPeriodo: resumoPeriodo,
    horarios: horarios, setHorarios: setHorarios, HORARIOS_PADRAO: HORARIOS_PADRAO,
    duracaoMin: duracaoMin, fmtDur: fmtDur,
    perfil: perfil, setPerfil: setPerfil,
    exportar: exportar, importar: importar, baixarBackup: baixarBackup
  };
})(window);
