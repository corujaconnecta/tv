var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
(() => {
  "use strict";
  const C = window.CORUJA;
  const N = window.Native || null;
  const WEB = !N;
  const podeDireto = (dns) => WEB && !(location.protocol === "https:" && /^http:/i.test(dns || ""));
  async function jsonDireto(url, ms = 8e3) {
    const c = new AbortController();
    const t = setTimeout(() => c.abort(), ms);
    try {
      const r = await fetch(url, { signal: c.signal });
      if (!r.ok) return null;
      return await r.json();
    } catch (e) {
      return null;
    } finally {
      clearTimeout(t);
    }
  }
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s != null ? s : "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const PORPERFIL = /* @__PURE__ */ new Set(["prog", "favs", "recentes", "kfavs", "uso", "modoTv", "modoTvFixo"]);
  const kp = (k) => PORPERFIL.has(k) && typeof S !== "undefined" && S.perfil ? k + "@" + S.perfil.id : k;
  try {
    if (!(window.CSS && CSS.supports && CSS.supports("aspect-ratio", "1"))) document.documentElement.classList.add("velho");
  } catch (e) {
  }
  const MEMO = /* @__PURE__ */ new Set(["favs", "kfavs", "recentes", "uso"]), memo = /* @__PURE__ */ new Map();
  const store = {
    get: (k, d) => {
      const key = "cc_" + kp(k);
      if (MEMO.has(k) && memo.has(key)) return memo.get(key);
      try {
        const v = localStorage.getItem(key);
        const r = v ? JSON.parse(v) : d;
        if (MEMO.has(k) && v) memo.set(key, r);
        return r;
      } catch (e) {
        return d;
      }
    },
    set: (k, v) => {
      const key = "cc_" + kp(k);
      memo.delete(key);
      try {
        localStorage.setItem(key, JSON.stringify(v));
      } catch (e) {
      }
    },
    del: (k) => {
      const key = "cc_" + kp(k);
      memo.delete(key);
      try {
        localStorage.removeItem(key);
      } catch (e) {
      }
    }
  };
  const ICONS = {
    home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
    tv: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M8 2l4 4 4-4"/>',
    film: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>',
    series: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M7 3h10"/><path d="M10 11l5 2.5-5 2.5z"/>',
    kids: '<circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r="1.3"/><circle cx="15" cy="10" r="1.3"/><path d="M8.5 14.5c1.8 2 5.2 2 7 0"/>',
    star: '<path d="M12 3l2.8 5.8 6.2.9-4.5 4.4 1 6.2L12 17.4 6.5 20.3l1-6.2L3 9.7l6.2-.9z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    play: '<path d="M7 4l13 8-13 8z" fill="currentColor"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    logout: '<path d="M15 4h4v16h-4"/><path d="M10 8l-4 4 4 4"/><path d="M6 12h10"/>',
    heart: '<path d="M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 1 0-7.1 7.1L12 21.5l8.8-8.8a5 5 0 0 0 0-7.1z"/>',
    wifi: '<path d="M2 8.5a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0"/><circle cx="12" cy="19" r="1"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
    zap: '<path d="M20.5 3.5A11 11 0 0 0 3.6 17.2L2.5 21.5l4.4-1.1A11 11 0 1 0 20.5 3.5z"/><path d="M8.5 8.5c.5 3 3 6 7 7l1.5-1.5-2-1.5-1 1c-1.5-.5-3-2-3.5-3.5l1-1-1.5-2z"/>',
    back: '<path d="M15 18l-6-6 6-6"/>',
    check: '<path d="M5 12l5 5 9-10"/>',
    cast: '<path d="M2 16a5 5 0 0 1 5 5M2 12a9 9 0 0 1 9 9M2 8V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6"/><path d="M2 20h.01"/>',
    card: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6.5 15h4"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>'
  };
  const ic = (n) => `<svg class="ic" viewBox="0 0 24 24">${ICONS[n] || ""}</svg>`;
  const ativarIcones = (raiz = document) => $$("[data-ic]", raiz).forEach((e) => {
    e.outerHTML = ic(e.dataset.ic);
  });
  const S = {
    cfg: null,
    sess: null,
    tv: false,
    data: {},
    loading: {},
    stack: [],
    view: null,
    liberadoAdulto: false,
    kids: store.get("kids", false),
    kidsTab: "live"
  };
  const prog = () => store.get("prog", {});
  const favs = () => store.get("favs", []);
  const recentes = () => store.get("recentes", []);
  const pin = () => store.get("pin", null);
  function toast(m, ms = 2600) {
    const t = $("#toast");
    t.textContent = m;
    t.style.display = "block";
    clearTimeout(t._t);
    t._t = setTimeout(() => t.style.display = "none", ms);
  }
  function telas(id) {
    $$(".screen").forEach((s) => s.classList.toggle("on", s.id === id));
    setTimeout(() => focoInicial(), 40);
  }
  const versaoMenor = (a, b) => {
    const x = String(a).split(".").map(Number), y = String(b).split(".").map(Number);
    for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) < (y[i] || 0);
    return false;
  };
  function ajustarEscala() {
    let z = 1;
    const tvAntiga = /Tizen|Web0S|webOS|NetCast|SMART-TV|SmartTV|HbbTV/i.test(navigator.userAgent);
    if (S.tv && !tvAntiga) z = Math.max(1, Math.min(3, Math.min(innerWidth / 1280, innerHeight / 720)));
    z = Math.round(z * 100) / 100;
    document.documentElement.style.zoom = z === 1 ? "" : String(z);
    document.documentElement.style.setProperty("--vh", innerHeight / z / 100 + "px");
    S.zoom = z;
    aplicarTamanhoTela();
  }
  addEventListener("resize", () => setTimeout(ajustarEscala, 50));
  const TELA_MIN = 70, TELA_MAX = 110;
  const TELA_BASE = 0.98;
  function tamanhoTela() {
    let t = store.get("tamanhoTela2", null);
    if (t === null) {
      const v = store.get("tamanhoTela", null);
      t = v === null ? 100 : Math.max(TELA_MIN, Math.min(TELA_MAX, Math.round(v / TELA_BASE / 2) * 2));
      if (v !== null) store.set("tamanhoTela2", t);
    }
    return t;
  }
  const escalaTela = () => Math.round(tamanhoTela() * (S.tv ? TELA_BASE : 1)) / 100;
  function aplicarTamanhoTela() {
    const e = escalaTela(), b = document.body;
    b.style.transform = e === 1 ? "" : `scale(${e})`;
    b.style.transformOrigin = e === 1 ? "" : "50% 50%";
  }
  function ajustarTela() {
    const mostrar = () => {
      const el = $("#tVal");
      if (el) el.textContent = tamanhoTela() + "%";
    };
    const mudar = (d) => {
      store.set("tamanhoTela2", Math.max(TELA_MIN, Math.min(TELA_MAX, tamanhoTela() + d)));
      aplicarTamanhoTela();
      mostrar();
    };
    modal(`<h3>Ajustar tela</h3><p>Se a imagem passa da borda da TV, aperte <b>Diminuir</b>. Se sobra espa\xE7o nas bordas, aperte <b>Aumentar</b>.</p>
    <div class="m-btns tela-aj"><button class="btn sec fx" id="tMenos">\u2212 Diminuir</button><b id="tVal"></b><button class="btn sec fx" id="tMais">+ Aumentar</button></div>
    <div class="m-btns"><button class="btn sec fx" id="tPadrao">Voltar ao padr\xE3o</button><button class="btn grad fx" id="tOk">Pronto</button></div>`, "#tMenos");
    mostrar();
    $("#tMenos").onclick = () => mudar(-2);
    $("#tMais").onclick = () => mudar(2);
    $("#tPadrao").onclick = () => {
      store.set("tamanhoTela2", 100);
      aplicarTamanhoTela();
      mostrar();
    };
    $("#tOk").onclick = () => {
      fecharModal();
      if ($("#player").classList.contains("on")) mostrarBarra(true);
    };
  }
  const IMG_BASE = (() => {
    try {
      return N && N.imgBase ? N.imgBase() : "";
    } catch (e) {
      return "";
    }
  })();
  const tmdb = (u, tam) => String(u || "").replace(/(image\.tmdb\.org\/t\/p\/)(original|w\d{3,4})\//, `$1${tam}/`);
  const im = (u) => {
    const x = tmdb(u, "w342");
    return esc(IMG_BASE && /^https?:\/\//.test(x) ? IMG_BASE + encodeURIComponent(x) : x);
  };
  const fundoUrl = (u) => tmdb(u, "w780");
  const versaoApp = () => N && N.version ? N.version() : C.VERSAO;
  const fmtTempo = (ms) => {
    const s = Math.floor(ms / 1e3), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60);
    return h ? `${h}h${String(m).padStart(2, "0")}` : `${m} min`;
  };
  const dataBR = (iso) => iso ? iso.slice(0, 10).split("-").reverse().join("/") : "\u2014";
  function zap(msg) {
    var _a, _b, _c;
    const tel = String(((_b = (_a = S.cfg) == null ? void 0 : _a.app) == null ? void 0 : _b.whatsapp) || ((_c = S.sess) == null ? void 0 : _c.whatsapp) || "").replace(/\D/g, "");
    if (!tel) return toast("WhatsApp do suporte ainda n\xE3o configurado");
    abrirUrl(`https://wa.me/${tel.length <= 11 ? "55" + tel : tel}?text=${encodeURIComponent(msg || "Ol\xE1! Preciso de ajuda com o app Coruja Connecta.")}`);
  }
  const abrirUrl = (u) => N && N.openUrl ? N.openUrl(u) : window.open(u, "_blank");
  function modal(html, foco) {
    $("#modalCard").innerHTML = html;
    ativarIcones($("#modalCard"));
    $("#modal").classList.add("on");
    setTimeout(() => {
      const f = foco && $(foco) || $("#modal .btn.grad") || $("#modal .fx");
      f && f.focus();
    }, 40);
  }
  function fecharModal() {
    $("#modal").classList.remove("on");
    focoInicial();
  }
  $("#modal").addEventListener("click", (e) => {
    if (e.target.id === "modal") fecharModal();
  });
  function dicaAppAndroid() {
    if (!WEB || N || !S.tv || !/AFT|Android/i.test(navigator.userAgent) || store.get("dicaApk", 0) >= 2) return;
    if ($("#modal").classList.contains("on") || $("#player").classList.contains("on")) return setTimeout(dicaAppAndroid, 6e4);
    store.set("dicaApk", store.get("dicaApk", 0) + 1);
    modal(`<h3>\u{1F4FA} Dica para este aparelho</h3><p>Neste aparelho, o <b>app Coruja</b> roda mais leve e trava menos que o Media Station.</p>
    <p class="mut">Instale pelo app <b>Downloader</b> com o c\xF3digo <b>5162831</b> e entre com o mesmo c\xF3digo Coruja.</p>
    <div class="m-btns"><button class="btn grad fx" id="dkOk">Entendi</button></div>`, "#dkOk");
    $("#dkOk").onclick = fecharModal;
  }
  function pedirAvaliacao(tentativa = 0) {
    if (!S.sess || !S.sess.avaliar || S.sess.teste || S.kids) return;
    if (Date.now() - store.get("aval_adiado", 0) < 7 * 864e5) return;
    const ocupado = $("#modal").classList.contains("on") || $("#player").classList.contains("on") || $("#splash").classList.contains("on");
    if (ocupado) {
      if (tentativa < 20) setTimeout(() => pedirAvaliacao(tentativa + 1), 6e4);
      return;
    }
    const notas = { atendimento: 0, qualidade: 0 };
    const linha = (k, t) => `<div class="av-linha"><b>${t}</b><div class="av-estrelas" data-k="${k}">${[1, 2, 3, 4, 5].map((n) => `<button class="fx" data-n="${n}">\u2606</button>`).join("")}</div></div>`;
    modal(`<h3>\u2B50 Como est\xE1 a Coruja?</h3><p class="mut">Sua nota ajuda a gente a melhorar. Leva 10 segundos.</p>
    ${linha("atendimento", "Atendimento")}${linha("qualidade", "Qualidade dos canais e filmes")}
    ${S.tv ? "" : '<textarea class="fx av-coment" id="avCom" maxlength="500" placeholder="Quer deixar um recado? (opcional)"></textarea>'}
    <div class="m-btns"><button class="btn sec fx" id="avX">Agora n\xE3o</button><button class="btn grad fx" id="avOk">Enviar</button></div>`, ".av-estrelas button");
    $$(".av-estrelas").forEach((g) => $$("button", g).forEach((b) => b.onclick = () => {
      notas[g.dataset.k] = +b.dataset.n;
      $$("button", g).forEach((x) => {
        const on = +x.dataset.n <= notas[g.dataset.k];
        x.textContent = on ? "\u2605" : "\u2606";
        x.classList.toggle("on", on);
      });
    }));
    $("#avX").onclick = () => {
      store.set("aval_adiado", Date.now());
      fecharModal();
    };
    $("#avOk").onclick = async () => {
      if (!notas.atendimento || !notas.qualidade) return toast("Escolha as estrelas das duas perguntas");
      try {
        await fn({ acao: "avaliar", token: S.sess.token, atendimento: notas.atendimento, qualidade: notas.qualidade, comentario: $("#avCom") ? $("#avCom").value : "" });
        S.sess.avaliar = false;
        fecharModal();
        toast("Obrigado pela avalia\xE7\xE3o! \u{1F49C}");
      } catch (e) {
        toast(e.message);
      }
    };
  }
  function pedirPin(titulo, ok) {
    if (!pin()) return novoPin(ok, "Crie o PIN dos pais", "Primeira vez: escolha 4 n\xFAmeros. Eles v\xE3o proteger o conte\xFAdo adulto e a sa\xEDda do Kids.");
    modal(`<h3>${ic("lock")} ${esc(titulo)}</h3><p>Digite o PIN de 4 n\xFAmeros.</p>
  <div class="pin">${[0, 1, 2, 3].map((i) => `<input class="fx" inputmode="numeric" maxlength="1" data-i="${i}">`).join("")}</div>
  <p class="err" id="pinErr"></p><div class="m-btns"><button class="btn sec fx" id="pinX">Cancelar</button><button class="btn grad fx" id="pinOk">Confirmar</button></div>`, ".pin input");
    const ins = $$(".pin input");
    ins.forEach((inp, i) => inp.addEventListener("input", () => {
      inp.value = inp.value.replace(/\D/g, "").slice(-1);
      if (inp.value && ins[i + 1]) ins[i + 1].focus();
      if (i === 3 && inp.value) conferir();
    }));
    const conferir = () => {
      if (ins.map((i) => i.value).join("") === pin()) {
        fecharModal();
        ok();
      } else {
        $("#pinErr").textContent = "PIN incorreto";
        ins.forEach((i) => i.value = "");
        ins[0].focus();
      }
    };
    $("#pinOk").onclick = conferir;
    $("#pinX").onclick = fecharModal;
  }
  async function fn(body) {
    const r = await fetch(`${C.SUPABASE_URL}/functions/v1/app`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: C.SUPABASE_KEY, Authorization: `Bearer ${C.SUPABASE_KEY}` },
      body: JSON.stringify(body)
    });
    const j = await r.json().catch(() => ({ erro: "Sem conex\xE3o com o servidor" }));
    if (!r.ok) {
      const e = new Error(j.erro || "Erro");
      e.data = j;
      e.status = r.status;
      throw e;
    }
    return j;
  }
  async function xt(action, extra = {}) {
    const s = S.sess;
    if (N && N.proxyBase) {
      const p = new URLSearchParams(__spreadValues(__spreadValues({ username: s.usuario, password: s.senha }, action ? { action } : {}), extra));
      const r = await fetch(N.proxyBase() + encodeURIComponent(`${s.servidor.dns}/player_api.php?${p}`));
      const j = await r.json();
      if (j && j.erro_rede) throw new Error("Servidor n\xE3o respondeu");
      return j;
    }
    if (podeDireto(s.servidor.dns) && S.direto !== false) {
      const p = new URLSearchParams(__spreadValues(__spreadValues({ username: s.usuario, password: s.senha }, action ? { action } : {}), extra));
      const j = await jsonDireto(`${s.servidor.dns}/player_api.php?${p}`, 2e4);
      if (j) {
        S.direto = true;
        return j;
      }
      if (S.direto === void 0) S.direto = false;
    }
    return fn(__spreadValues({ acao: "api", usuario: s.usuario, senha: s.senha, servidor_id: s.servidor.id, action }, extra));
  }
  const QUAL = [["4K", /\b(4K|UHD|2160P?)\b/i], ["FHD", /\b(FHD|FULL ?HD|1080P?)\b/i], ["HD", /\b(HD|720P?)\b/i], ["SD", /\b(SD|480P?)\b/i], ["H265", /\b(H\.?265|HEVC)\b/i], ["H264", /\b(H\.?264|AVC)\b/i]];
  const ORDEM_Q = { FHD: 0, HD: 1, "4K": 2, SD: 3, H264: 4, H265: 5, "Padr\xE3o": 6 };
  function limparNome(n) {
    let nome = String(n || "").replace(/^\s*[\[(|]?\s*(LEG|DUB|L)\s*[\])|]\s*/i, "");
    let tag = "";
    if (/\b(DUB\s*\/\s*LEG|DUAL)\b/i.test(n)) tag = "DUB \xB7 LEG";
    else if (/(\[L\]|\bLEG(ENDADO)?\b|\(L\))/i.test(n)) tag = "LEG";
    else if (/\bDUB(LADO)?\b/i.test(n)) tag = "DUB";
    nome = nome.replace(/\s*[\[(]\s*(LEG|DUB|L|DUAL|DUB\s*\/\s*LEG)\s*[\])]\s*/gi, " ").replace(/\s*-\s*(LEG|DUB)\s*$/i, "").replace(/\s{2,}/g, " ").trim();
    return { nome, tag };
  }
  const catsDe = (it) => {
    const ids = [];
    if (it.category_id != null && it.category_id !== "") ids.push(String(it.category_id));
    if (Array.isArray(it.category_ids)) it.category_ids.forEach((c) => ids.push(String(c)));
    return [...new Set(ids)];
  };
  const num = (v) => {
    const n = parseFloat(v);
    return isFinite(n) ? n : 0;
  };
  const anoDe = (it) => {
    const y = num(it.year) || num(String(it.releaseDate || it.release_date || it.releasedate || "").slice(0, 4));
    if (y > 1900 && y < 2100) return y;
    const m = String(it.name || "").match(/[\(\[\-–|\s](19[2-9]\d|20[0-4]\d)[\)\]]?\s*$|\((19[2-9]\d|20[0-4]\d)\)/);
    const a = m ? +(m[1] || m[2]) : 0;
    return a && a <= (/* @__PURE__ */ new Date()).getFullYear() + 1 ? a : 0;
  };
  const porLancamento = (a, b) => (b.ano || 0) - (a.ano || 0) || b.added - a.added;
  function normVod(it) {
    const { nome, tag } = limparNome(it.name);
    return { t: "vod", id: String(it.stream_id), nome, tag, img: it.stream_icon || "", cats: catsDe(it), added: num(it.added), ano: anoDe(it), nota: num(it.rating_5based) ? num(it.rating_5based) * 2 : num(it.rating), ext: it.container_extension || "mp4" };
  }
  function normSerie(it) {
    const { nome, tag } = limparNome(it.name);
    return { t: "series", id: String(it.series_id), nome, tag, img: it.cover || "", cats: catsDe(it), added: num(it.last_modified), ano: anoDe(it), nota: num(it.rating_5based) ? num(it.rating_5based) * 2 : num(it.rating), plot: it.plot || "", fundo: Array.isArray(it.backdrop_path) ? it.backdrop_path[0] : "" };
  }
  function qualidadeDe(nome) {
    const achadas = QUAL.filter(([, re]) => re.test(nome)).map(([q]) => q);
    let base = nome;
    QUAL.forEach(([, re]) => {
      base = base.replace(new RegExp(re.source, "gi"), " ");
    });
    base = base.replace(/[¹²³⁴⁵⁶⁷⁸⁹⁰]/g, " ").replace(/[\[\]()|*]+/g, " ").replace(/\s+[-–:]\s*$/, "").replace(/\s{2,}/g, " ").trim();
    return { base: base || nome, q: achadas.length ? achadas.join(" ") : "Padr\xE3o", ordem: achadas.length ? ORDEM_Q[achadas[0]] : 5 };
  }
  function agruparCanais(lista) {
    const mapa = /* @__PURE__ */ new Map();
    for (const c of lista) {
      const { base, q, ordem } = qualidadeDe(c.name || "");
      const chave = base.toUpperCase();
      if (!mapa.has(chave)) mapa.set(chave, { t: "live", id: String(c.stream_id), nome: base, img: c.stream_icon || "", num: c.num, cats: catsDe(c), vars: [] });
      const g = mapa.get(chave);
      if (!g.img && c.stream_icon) g.img = c.stream_icon;
      g.vars.push({ q, ordem, id: String(c.stream_id) });
    }
    const out = [...mapa.values()];
    out.forEach((g) => {
      g.vars.sort((a, b) => a.ordem - b.ordem);
      g.id = g.vars[0].id;
    });
    const col = new Intl.Collator("pt-BR", { numeric: true, sensitivity: "base" });
    out.sort((a, b) => col.compare(a.nome, b.nome));
    return out;
  }
  const ehAdulto = (n) => /(adult|xxx|\+\s?18|18\s?\+|porn|hot\b|sexy|er[oó]tic)/i.test(n || "");
  const BLOQ_KIDS = /(adult|xxx|\+ ?1[2468]|1[2468] ?\+|porn|hot\b|sexy|er[oó]tic|sensual|playboy|sexo|nud[ei]|hentai|terror|horror|suspense|thriller|policial|crime|guerra|violen|zumbi|zombie|assassin|matan|sangue|demon|exorc|possu[ií]d|serial)/i;
  const NAO_KIDS_CANAL = /\b(GLOBO|SBT|RECORD|BAND|REDE ?TV|ESPN|SPORT|PREMIERE|COMBATE|NEWS|CNN|JOVEM PAN|HBO|TELECINE|TNT|AXN|SPACE|WARNER|UNIVERSAL|MEGAPIX|PARAMOUNT|CINEMAX|\bAMC\b|TCM|MULTISHOW|GNT|VIVA|MTV|COMEDY)\b/i;
  const KIDS_NOME = /(KIDS|INFANTIL|DESENHO|CARTOON|GLOOB|NICK|DISNEY|BOOMERANG|BABY|TOONCAST|ZOOMOO|RA ?TIM ?BUM|JUNIOR|CHAVES|CHAPOLIN|PICA ?PAU|TOM E JERRY|PEPPA|PATRULHA CANINA|BOB ESPONJA|GALINHA PINTADINHA|MUNDO BITA|LUCCAS|TURMA DA MONICA|SCOOBY|PERNALONGA|LOONEY|PANTERA COR|DORA|BLUEY|PJ ?MASKS|MASHA|BEN ?10|PATATISEL|DRAGON ?BALL|POKEMON|SMURF|GARFIELD|SNOOPY|PINK ?PANTHER|PAW PATROL|LUNA|COCOMELON|DIGIMON|CAVALEIROS DO ZODIACO|YU-?GI-?OH|SONIC|SUPER MARIO|SHREK|MINIONS|MEU MALVADO|MADAGASCAR|KUNG ?FU PANDA|TOY STORY|HE-?MAN|THUNDERCATS|TARTARUGAS NINJA|POWER RANGERS|BACKYARDIGANS|CAILLOU|BARNEY|TELETUBBIES|MICKEY|PATETA|PATO DONALD|JOVENS TITAS|HORA DE AVENTURA|APENAS UM SHOW|GUMBALL|URSOS SEM CURSO|IRMAOS URSOS|FLINTSTONES|JETSONS|ZE COLMEIA|CORRIDA MALUCA|ANIMANIACS|TINY TOON|PINKY|DIVERTIDA ?MENTE|FROZEN|MOANA|PROCURANDO NEMO|ZOOTOPIA|JACKIE CHAN|LILO|PEQUENA SEREIA|REI LEAO|ALADDIN|ANIMAD[OA]S?|ANIMACAO|ANIMACOES)/i;
  const KIDS_FAMOSOS = /\b(CHAVES|CHAPOLIN|PICA[ -]?PAU|TOM E JERRY|PEPPA PIG|PATRULHA CANINA|PAW PATROL|BOB ESPONJA|GALINHA PINTADINHA|MUNDO BITA|TURMA DA MONICA|SCOOBY[ -]?DOO|PERNALONGA|LOONEY TUNES|PANTERA COR[ -]DE[ -]ROSA|BLUEY|PJ MASKS|MASHA E O URSO|BEN 10|PATATI PATATA|DRAGON BALL|POKEMON|SMURFS?|GARFIELD|SNOOPY|COCOMELON|DIGIMON|CAVALEIROS DO ZODIACO|YU-?GI-?OH|SONIC|SUPER MARIO|SHREK|MINIONS|MEU MALVADO FAVORITO|MADAGASCAR|KUNG FU PANDA|TOY STORY|HE-?MAN|THUNDERCATS|TARTARUGAS NINJA|POWER RANGERS|BACKYARDIGANS|CAILLOU|TELETUBBIES|MICKEY|PATO DONALD|JOVENS TITAS|HORA DE AVENTURA|APENAS UM SHOW|GUMBALL|URSOS SEM CURSO|FLINTSTONES|JETSONS|ZE COLMEIA|CORRIDA MALUCA|ANIMANIACS|DIVERTIDA ?MENTE|FROZEN|MOANA|PROCURANDO (NEMO|DORY)|ZOOTOPIA|LILO|PEQUENA SEREIA|REI LEAO|ALADDIN|CARROS|ENROLADOS|UP ALTAS AVENTURAS|MONSTROS S\.?A|OS INCRIVEIS|RATATOUILLE|WALL-?E|ENCANTO|RED CRESCER|DIVERTIDAMENTE|PADDINGTON|PEPPA|DORA AVENTUREIRA|CHARLIE E LOLA|O PEQUENO PRINCIPE|SITIO DO PICAPAU|CASTELO RA-?TIM-?BUM|DETETIVES DO PRÉDIO AZUL|LUCCAS NETO|GATO DE BOTAS|HOTEL TRANSILVANIA|ERA DO GELO|COMO TREINAR O SEU DRAGAO|TROLLS|BOSS BABY|O PODEROSO CHEFINHO)\b/;
  const BLOQ_KIDS_TITULO = /(SUGAR|BABY ?GIRL|BABY ?SITTER|BABA DE LUXO|LUXURIA|SEDU[CZ]|DESEJO|PAIXAO|AMANTE|INFIEL|TRAI[CÇ]|STRIP|PROSTITU|GAROTA DE PROGRAMA|ACOMPANHANTE|SEX|SENSUAL|EROTI|NUA\b|NUDE|365 DIAS|CINQUENTA TONS|50 TONS|BDSM|ORGIA|PROIBID|INTIM|CAMA\b|LINGERIE|MILF|\+ ?1[2468]|1[2468] ?\+)/;
  const KIDS_CAT_VOD = /(INFANTI|KIDS|DESENHO|ANIMACA|ANIMACO|CRIANC|CARTOON|PIXAR|DREAMWORKS|NICK|GLOOB|TURMA DA MONICA)/;
  const NAO_KIDS_CAT = /(NOVELA|DORAMA|TURC|REALITY|ADOLESC|TEEN|ANIME|ADULT|\+ ?1[2468]|1[2468] ?\+|MARVEL|STAR WARS|\bDC\b|TERROR|HORROR|\bACAO\b|SUSPENSE|DRAMA|ROMANCE|GUERRA|POLICIAL|CRIME|LANCAMENTO|LEGENDADO|\+ ?PLUS|DISNEY ?\+|STAR ?\+|HBO|NETFLIX|PRIME|PARAMOUNT|APPLE|GLOBOPLAY)/;
  const KIDS_CANAL = /(CARTOON|CARTOONITO|DISCOVERY KIDS|GLOOB|GLOOBINHO|NICK|NICKELODEON|NICK JR|DISNEY ?(CHANNEL|JR|JUNIOR|XD)?(?!\s*(\+|PLUS))|BOOMERANG|TOONCAST|BABY ?TV|BABY ?FIRST|ZOOMOO|RA ?TIM ?BUM|NAT ?GEO KIDS|PLAYKIDS|TV ?ZYN|DUDUZINHO|KIDS|INFANTIL)/;
  const h24 = (n) => /\b24\s*(H|HS|HRS|HORAS)\b/i.test(semAcento(n));
  const ehKids = (n) => {
    var _a, _b;
    return (((_b = (_a = S.cfg) == null ? void 0 : _a.app) == null ? void 0 : _b.kids_palavras) || "kids,infantil,desenho").toLowerCase().split(",").map((s) => s.trim()).filter(Boolean).some((k) => String(n || "").toLowerCase().includes(k));
  };
  let ajudanteUrl = null;
  function codigoAjudante() {
    const fns = [limparNome, normVod, normSerie, qualidadeDe, agruparCanais].map((f) => f.toString()).join("\n");
    return `const QUAL = [${QUAL.map(([q, re]) => `[${JSON.stringify(q)}, ${re.toString()}]`).join(",")}];
const ORDEM_Q = ${JSON.stringify(ORDEM_Q)};
const catsDe = ${catsDe.toString()};
const num = ${num.toString()};
${fns}
async function pegar(url) { const c = new AbortController(); const t = setTimeout(() => c.abort(), 60000); try { const r = await fetch(url, { signal: c.signal }); if (!r.ok) throw new Error('rede'); return await r.json(); } finally { clearTimeout(t); } }
onmessage = async ev => {
  const { tipo, urlCats, urlItens } = ev.data;
  try {
    const [cats, itens] = await Promise.all([pegar(urlCats), pegar(urlItens)]);
    const lista = Array.isArray(itens) ? itens : Object.values(itens || {});
    const norm = tipo === 'live' ? agruparCanais(lista) : lista.map(tipo === 'vod' ? normVod : normSerie).sort(porLancamento);
    postMessage({ ok: true, cats: (Array.isArray(cats) ? cats : []).map(c => ({ category_id: c.category_id, category_name: c.category_name })), norm });
  } catch (e) { postMessage({ ok: false }); }
};`;
  }
  function carregarNoAjudante(tipo) {
    const s = S.sess;
    if (!WEB || !window.Worker || !window.Blob || !s || !podeDireto(s.servidor.dns) || S.direto === false) return Promise.resolve(null);
    return new Promise((ok) => {
      let w;
      try {
        ajudanteUrl = ajudanteUrl || URL.createObjectURL(new Blob([codigoAjudante()], { type: "text/javascript" }));
        w = new Worker(ajudanteUrl);
      } catch (e) {
        return ok(null);
      }
      const base = `${s.servidor.dns}/player_api.php?` + new URLSearchParams({ username: s.usuario, password: s.senha });
      const fim = (r) => {
        clearTimeout(t);
        try {
          w.terminate();
        } catch (e) {
        }
        ok(r);
      };
      const t = setTimeout(() => fim(null), 9e4);
      w.onmessage = (ev) => fim(ev.data && ev.data.ok ? ev.data : null);
      w.onerror = () => fim(null);
      w.postMessage({ tipo, urlCats: base + "&action=" + API[tipo][0], urlItens: base + "&action=" + API[tipo][1] });
    });
  }
  const API = { live: ["get_live_categories", "get_live_streams"], vod: ["get_vod_categories", "get_vod_streams"], series: ["get_series_categories", "get_series"] };
  async function carregar(tipo) {
    if (S.data[tipo]) return S.data[tipo];
    if (S.loading[tipo]) return S.loading[tipo];
    S.loading[tipo] = (async () => {
      let pronto = await carregarNoAjudante(tipo).catch(() => null);
      let cats, norm;
      if (pronto) ({ cats, norm } = pronto);
      else {
        let itens;
        [cats, itens] = await Promise.all([xt(API[tipo][0]), xt(API[tipo][1])]);
        const lista = Array.isArray(itens) ? itens : Object.values(itens || {});
        if (tipo === "live") norm = agruparCanais(lista);
        else norm = lista.map(tipo === "vod" ? normVod : normSerie).sort(porLancamento);
      }
      const cs = (Array.isArray(cats) ? cats : []).map((c) => ({ id: String(c.category_id), nome: c.category_name || "Sem nome", adulto: ehAdulto(c.category_name), kids: ehKids(c.category_name) }));
      const usados = /* @__PURE__ */ new Set();
      norm.forEach((i) => i.cats.forEach((c) => usados.add(c)));
      const catsFinal = cs.filter((c) => usados.has(c.id));
      const idsCat = new Set(catsFinal.map((c) => c.id));
      const semCat = norm.filter((i) => !i.cats.length || !i.cats.some((c) => idsCat.has(c)));
      if (semCat.length) {
        catsFinal.push({ id: "__sem", nome: "Outros", adulto: false, kids: false });
        semCat.forEach((i) => i.cats.push("__sem"));
      }
      const adultos = new Set(catsFinal.filter((c) => c.adulto).map((c) => c.id));
      S.catsAdultas = S.catsAdultas || {};
      S.catsAdultas[tipo] = adultos;
      norm.forEach((i) => {
        i.adulto = i.cats.length > 0 && i.cats.every((c) => adultos.has(c));
      });
      const d = { cats: catsFinal, itens: norm, porId: new Map(norm.map((i) => [i.id, i])) };
      if (tipo !== "live") d.novos = norm.filter((i) => !i.adulto && i.img).slice(0, 60);
      d.qtd = /* @__PURE__ */ new Map();
      let semAdulto2 = 0;
      norm.forEach((i) => {
        if (!i.adulto) semAdulto2++;
        i.cats.forEach((c) => d.qtd.set(c, (d.qtd.get(c) || 0) + 1));
      });
      d.qtdTodos = semAdulto2;
      S.data[tipo] = d;
      delete S.loading[tipo];
      return d;
    })().catch((e) => {
      delete S.loading[tipo];
      throw e;
    });
    return S.loading[tipo];
  }
  const fimAbertura = new Promise((fim) => {
    const arte = store.get("abertura", "");
    if (arte) {
      const img = $("#spArte");
      img.onload = () => {
        img.classList.remove("hidden");
        $("#spFixa").classList.add("hidden");
      };
      img.src = IMG_BASE && /^https?:/.test(arte) ? IMG_BASE + encodeURIComponent(arte) : arte;
    }
    let feito = false;
    const acabar = () => {
      if (feito) return;
      feito = true;
      removeEventListener("keydown", pular, true);
      fim();
    };
    const pular = (e) => {
      e.preventDefault();
      e.stopPropagation();
      acabar();
    };
    setTimeout(acabar, 2200);
    setTimeout(() => {
      addEventListener("keydown", pular, true);
      $("#splash").addEventListener("click", acabar);
    }, 400);
  });
  async function passeTv() {
    const daUrl = new URLSearchParams(location.search).get("k");
    const k = daUrl || store.get("tvk", "");
    if (k) {
      const r = await jsonDireto(`${C.SUPABASE_URL}/functions/v1/msx/_/ok/${encodeURIComponent(k)}.json`, 1e4);
      if (r && r.ok || !r && !daUrl) {
        store.set("tvk", k);
        if (/^c\./.test(k)) {
          const cod = k.split(".")[1];
          if (cod && store.get("tvcod", "") !== cod) {
            store.set("tvcod", cod);
            store.del("login");
          }
        }
        if (daUrl) history.replaceState(null, "", location.pathname + (/^c\./.test(k) ? "" : "?tv=1" + (window.__design ? "&d=" + window.__design : "")));
        document.documentElement.classList.add("ok");
        return true;
      }
    }
    store.del("tvk");
    document.title = "404";
    document.body.innerHTML = '<div style="position:fixed;top:0;right:0;bottom:0;left:0;display:flex;align-items:center;justify-content:center;background:#fff;color:#444;font:18px system-ui,sans-serif">404 \xB7 P\xE1gina n\xE3o encontrada</div>';
    document.documentElement.classList.add("ok");
    return false;
  }
  async function iniciar() {
    if (WEB && !await passeTv()) return;
    S.portal = WEB && /^c\./.test(store.get("tvk", ""));
    const ua = navigator.userAgent;
    const uaTv = /AFT|Fire ?TV|Silk|SMART-?TV|SmartTV|Tizen|Web0S|webOS|BRAVIA|Android ?TV|GoogleTV|CrKey|HbbTV|NetCast|VIDAA|Roku|TV Box|\bTV\b/i.test(ua);
    const semToque = !("ontouchstart" in window) && !(navigator.maxTouchPoints > 0);
    const ehCelular = !uaTv && !semToque && (/iPhone|iPod|Android.*Mobile|Mobile.*Android/i.test(ua) || /iPad|Macintosh/.test(ua) && Math.min(screen.width, screen.height) < 600);
    const apkTv = !!(N && N.isTv && N.isTv());
    const modo = store.get("modoTela", "");
    S.tv = modo === "tv" ? true : modo === "cel" ? false : apkTv || uaTv || !ehCelular && (/[?&]tv=1/.test(location.search) || semToque && innerWidth >= 1100);
    ajustarEscala();
    document.body.classList.toggle("tv", !!S.tv);
    document.body.classList.toggle("leve", !!S.tv);
    document.body.classList.toggle("mobile", !S.tv && innerWidth < 900);
    document.body.classList.toggle("touch", "ontouchstart" in window && !S.tv);
    const ini = Date.now();
    try {
      S.cfg = await fn({ acao: "config" });
      store.set("cfg", S.cfg);
      guardarAbertura(S.cfg);
    } catch (e) {
      S.cfg = store.get("cfg", null);
    }
    await fimAbertura;
    $("#splash").classList.add("sai");
    await new Promise((r) => setTimeout(r, 450));
    $("#splash").classList.remove("sai");
    if (!S.cfg) {
      telas("login");
      $("#lErr").textContent = "Sem conex\xE3o. Verifique a internet.";
      return;
    }
    const a = S.cfg.app;
    if (a.versao_minima && versaoMenor(versaoApp(), a.versao_minima)) return telaAtualizar(true);
    if (a.manutencao) {
      telas("login");
      $("#lErr").textContent = a.manutencao_msg;
      return;
    }
    let salvo = store.get("login", null);
    if (salvo && salvo.teste) return entrarCom(salvo.u, salvo.p, { auto: true, teste: true });
    if (salvo && WEB) {
      const cod = store.get("tvcod", "");
      const r = cod ? await credDoCodigo(cod) : { erro: "sem c\xF3digo" };
      if (r && (r.erro || !r.u)) {
        store.del("login");
        store.del("tvcod");
        salvo = null;
        if (r.bloqueado) return telaBloqueado();
        if (r.outro_aparelho) setTimeout(() => toast(r.erro, 9e3), 1200);
      } else if (r) {
        salvo.u = r.u;
        salvo.p = r.p;
      }
    }
    if (salvo) {
      $("#lUser").value = salvo.u;
      $("#lPass").value = salvo.p;
      S.rota = salvo.rota || "";
      return entrar(true);
    }
    if (WEB && store.get("tvcod", "")) {
      const r = await credDoCodigo(store.get("tvcod", ""));
      if (r && r.u) return entrarCom(r.u, r.p);
    }
    telaBoasVindas();
  }
  async function telaBoasVindas() {
    var _a, _b, _c, _d;
    telas("boas");
    $$(".cod-ap").forEach((e) => e.textContent = S.codigo || store.get("codigo", "\xB7\xB7\xB7\xB7\xB7\xB7"));
    const r = await registrarAparelho();
    const pode = ((_b = (_a = S.cfg) == null ? void 0 : _a.app) == null ? void 0 : _b.teste_ativo) && // teste grátis: APK e Smart TV (1 por aparelho e por internet)
    !(r && r.teste_usado) && !store.get("teste_usado", false);
    $("#bvTeste").classList.toggle("hidden", !pode);
    $("#bvCliente span:last-child").textContent = "Entre com o c\xF3digo Coruja que voc\xEA recebeu.";
    $("#bvHoras").textContent = (((_d = (_c = S.cfg) == null ? void 0 : _c.app) == null ? void 0 : _d.teste_horas) || 3) + " horas";
    setTimeout(() => $("#bvCliente").focus(), 60);
  }
  async function iniciarTeste() {
    $("#bvTeste b").textContent = "Preparando\u2026";
    try {
      const r = await fn({ acao: "teste_iniciar", device_id: devId() });
      await entrarCom(r.usuario, r.senha, { teste: true });
    } catch (e) {
      if (e.data && e.data.teste_usado) {
        store.set("teste_usado", true);
        $("#bvTeste").classList.add("hidden");
      }
      toast(e.message);
    } finally {
      $("#bvTeste b").textContent = "Quero testar gr\xE1tis";
    }
  }
  function telaAtualizar(obrigatorio) {
    const a = S.cfg.app;
    modal(`<h3>\u{1F680} Nova vers\xE3o dispon\xEDvel</h3><p>${obrigatorio ? "Para continuar usando, atualize o app." : "H\xE1 uma vers\xE3o mais nova do app."}
Sua vers\xE3o: ${versaoApp()} \xB7 Nova: ${esc(a.versao_atual)}</p>
  <div class="m-btns">${obrigatorio ? "" : '<button class="btn sec fx" id="mDep">Depois</button>'}<button class="btn grad fx" id="mAtt">Atualizar agora</button></div>`);
    $("#mAtt").onclick = () => a.apk_url || a.site_url ? abrirUrl(a.apk_url || a.site_url) : zap("Ol\xE1! Preciso do link da nova vers\xE3o do app.");
    if (!obrigatorio) $("#mDep").onclick = fecharModal;
  }
  function devId() {
    try {
      if (N && N.deviceId) {
        const d2 = N.deviceId();
        if (d2 && d2.length > 5) return d2;
      }
    } catch (e) {
    }
    let d = store.get("devid", null);
    if (!d) {
      d = "w" + Math.random().toString(36).slice(2) + Date.now().toString(36);
      store.set("devid", d);
    }
    return d;
  }
  let codTimer = null;
  async function registrarAparelho() {
    try {
      const r = await fn({ acao: "aparelho", device_id: devId(), tv: S.tv, modelo: (navigator.userAgent.match(/\(([^)]+)\)/) || [])[1] || "", versao: versaoApp() });
      S.codigo = r.codigo;
      store.set("codigo", r.codigo);
      if (r.teste_usado) store.set("teste_usado", true);
      if (S.sess) tratarAparelho(r);
      $$(".cod-ap").forEach((e) => e.textContent = r.codigo);
      if (r.ativar && $("#login").classList.contains("on")) {
        clearInterval(codTimer);
        clearInterval(qrTimer);
        $("#lUser").value = r.ativar.usuario;
        $("#lPass").value = r.ativar.senha;
        toast("Aparelho ativado pelo suporte!");
        entrar(false);
      }
      return r;
    } catch (e) {
      return null;
    }
  }
  function vigiarAtivacao() {
    clearInterval(codTimer);
    const ini = Date.now();
    registrarAparelho();
    codTimer = setInterval(() => {
      if (!$("#login").classList.contains("on")) return clearInterval(codTimer);
      const passou = Date.now() - ini;
      if (passou > 10 * 6e4 && Math.floor(passou / 5e3) % 6) return;
      registrarAparelho();
    }, 5e3);
  }
  const TEMAS = ["neon", "dourado", "esmeralda", "cinema"];
  function guardarAbertura(cfg) {
    try {
      const b = (cfg && cfg.banners || []).find((x) => x.tipo === "abertura" && x.imagem_url);
      if (b) store.set("abertura", b.imagem_url);
      else store.del("abertura");
    } catch (e) {
    }
  }
  function aplicarTema(t) {
    t = TEMAS.includes(t) ? t : "neon";
    if (t === "neon") delete document.body.dataset.tema;
    else document.body.dataset.tema = t;
    store.set("tema", t);
  }
  aplicarTema(store.get("tema", "neon"));
  try {
    const d = new URLSearchParams(location.search).get("d") || window.DESIGN || "";
    if (d === "estudio" || d === "clara" || d === "momentos") {
      document.body.dataset.design = "estudio";
      window.__design = d;
    }
    if (d === "momentos") {
      const sp = document.getElementById("spFixa");
      if (sp) sp.innerHTML = `<div class="mo-abre"><div class="mo-masc"><i></i></div><div><div class="mo-abre-t">CORUJA<br><b>MOMENTOS</b></div>
      <div class="mo-abre-p">O que voc\xEA quer <em>agora?</em></div><div class="mo-indica">\u{1F381} Indicou um amigo e ele fechou? <b>Voc\xEA ganha 1 m\xEAs gr\xE1tis!</b></div></div></div>`;
      document.body.classList.add("momentos", "leve");
      document.querySelectorAll('img[src="icon.png"]').forEach((i) => {
        i.src = "icon-clara.png";
      });
    }
    if (d === "clara") {
      document.body.classList.add("clara", "leve");
      document.querySelectorAll('img[src="icon.png"]').forEach((i) => {
        i.src = "icon-clara.png";
      });
    }
  } catch (e) {
  }
  let qrTimer = null;
  function abrirLogin() {
    var _a, _b, _c;
    telas("login");
    const rotas = ((_a = S.cfg) == null ? void 0 : _a.rotas) || [];
    $("#lRotas").innerHTML = rotas.length > 1 ? [{ id: "", n: 0 }, ...rotas].map((r) => `<button class="rota fx ${(S.rota || "") === r.id ? "on" : ""}" data-r="${r.id}">${r.n ? "Rota " + r.n : "Autom\xE1tico"}</button>`).join("") : "";
    $("#lRotaBox").classList.toggle("hidden", rotas.length < 2);
    $$("#lRotas .rota").forEach((b) => b.onclick = () => {
      S.rota = b.dataset.r;
      $$("#lRotas .rota").forEach((x) => x.classList.toggle("on", x === b));
    });
    $$(".cod-ap").forEach((e) => e.textContent = S.codigo || store.get("codigo", "\xB7\xB7\xB7\xB7\xB7\xB7"));
    vigiarAtivacao();
    const site = (_c = (_b = S.cfg) == null ? void 0 : _b.app) == null ? void 0 : _c.site_url;
    clearInterval(qrTimer);
    $("#qrCard").classList.add("hidden");
    $("#codCard").classList.toggle("hidden", WEB);
    if (WEB) {
      ["#lUserBox", "#lPassBox", "#lRotaBox", "#codCard", "#qrCard", "#lModo"].forEach((s) => $(s) && $(s).classList.add("hidden"));
      $("#lCodBox").classList.remove("hidden");
      $("#login .login-card > p.mut").textContent = "Digite o c\xF3digo Coruja que voc\xEA recebeu";
      setTimeout(() => $("#lCod").focus(), 60);
    } else {
      modoLogin("cod", false);
      $("#lModo").classList.add("hidden");
      setTimeout(() => $("#lCod").focus(), 60);
    }
  }
  let lModo = "cod";
  function modoLogin(m, temRotas) {
    lModo = m;
    store.set("lmodo", m);
    $("#lModo").classList.remove("hidden");
    $$("#lModo .rota").forEach((b) => {
      b.classList.toggle("on", b.dataset.m === m);
      b.onclick = () => modoLogin(b.dataset.m, temRotas);
    });
    const cod = m === "cod";
    $("#lCodBox").classList.toggle("hidden", !cod);
    ["#lUserBox", "#lPassBox"].forEach((s) => $(s).classList.toggle("hidden", cod));
    $("#lRotaBox").classList.toggle("hidden", cod || !temRotas);
    $("#login .login-card > p.mut").textContent = cod ? "Digite o c\xF3digo Coruja que voc\xEA recebeu" : "Entre com o usu\xE1rio e a senha do seu plano";
    $("#lErr").textContent = "";
  }
  const tipoAparelho = () => {
    const u = navigator.userAgent;
    return /Windows NT/i.test(u) && N ? "Windows" : /AFT|Fire ?TV/i.test(u) ? "Fire Stick" : /Tizen/i.test(u) ? "TV Samsung" : /Web0S|webOS|NetCast/i.test(u) ? "TV LG" : /iPhone|iPad/i.test(u) ? "iPhone" : S.tv ? "TV / TV Box" : "Celular";
  };
  async function credDoCodigo(cod) {
    if (!WEB) {
      try {
        return await fn({ acao: "codigo", codigo: cod, device_id: devId(), aparelho: tipoAparelho() });
      } catch (e) {
        return e.data && e.data.erro ? e.data : null;
      }
    }
    const k = store.get("tvk", "");
    return jsonDireto(`${C.SUPABASE_URL}/functions/v1/msx/_/cred/${encodeURIComponent(cod)}.json?k=${encodeURIComponent(k)}&d=${encodeURIComponent(devId())}&ap=${encodeURIComponent(tipoAparelho())}`, 12e3);
  }
  async function entrarCodigo() {
    const cod = $("#lCod").value.trim();
    if (!cod) {
      $("#lErr").textContent = "Digite o seu c\xF3digo.";
      return;
    }
    $("#lErr").textContent = "";
    $("#lBtn").innerHTML = '<span class="spin"></span> Entrando\u2026';
    $("#lBtn").disabled = true;
    const r = await credDoCodigo(cod);
    $("#lBtn").textContent = "Entrar";
    $("#lBtn").disabled = false;
    if (!r) {
      $("#lErr").textContent = "Sem conex\xE3o. Tente de novo.";
      return;
    }
    if (r.erro) {
      $("#lErr").textContent = r.erro;
      $("#lZap").classList.remove("hidden");
      return;
    }
    store.set("tvcod", cod);
    return entrarCom(r.u, r.p);
  }
  async function iniciarQr(site) {
    clearInterval(qrTimer);
    try {
      const { codigo } = await fn({ acao: "parear_criar" });
      const url = `${site}/entrar.html?c=${codigo}`;
      const q = qrcode(0, "M");
      q.addData(url);
      q.make();
      $("#qrBox").innerHTML = q.createSvgTag({ cellSize: 6, margin: 0, scalable: true });
      $("#qrCode").textContent = codigo;
      $("#qrUrl").textContent = url.replace(/^https?:\/\//, "");
      $("#qrCard").classList.remove("hidden");
      const ini = Date.now();
      qrTimer = setInterval(async () => {
        if (!$("#login").classList.contains("on")) return clearInterval(qrTimer);
        if (Date.now() - ini > 9.5 * 6e4) {
          clearInterval(qrTimer);
          return iniciarQr(site);
        }
        try {
          const r = await fn({ acao: "parear_status", codigo });
          if (r.expirado) {
            clearInterval(qrTimer);
            iniciarQr(site);
          } else if (r.usuario) {
            clearInterval(qrTimer);
            $("#lUser").value = r.usuario;
            $("#lPass").value = r.senha;
            toast("Dados recebidos do celular!");
            entrar(false);
          }
        } catch (e) {
        }
      }, 3e3);
    } catch (e) {
      $("#qrCard").classList.add("hidden");
    }
  }
  async function entrar(auto) {
    const u = $("#lUser").value.trim(), p = $("#lPass").value.trim();
    $("#lErr").textContent = "";
    $("#lZap").classList.add("hidden");
    if (!u || !p) {
      $("#lErr").textContent = "Informe usu\xE1rio e senha";
      return abrirLogin();
    }
    return entrarCom(u, p, { auto });
  }
  async function loginRotas(u, p, extra) {
    const base = { acao: "login", usuario: u, senha: p, device_id: devId(), pode_verificar: !!(N && N.proxyBase) || WEB, rota: extra.teste ? "" : S.rota || "", teste: !!extra.teste };
    const r = await fn(base);
    if (!r.verificar_no_aparelho) return r;
    const q = new URLSearchParams({ username: u, password: p });
    for (const c of r.candidatos || []) {
      for (const d of c.dns) {
        const j = N && N.proxyBase ? await Promise.race([
          fetch(N.proxyBase() + encodeURIComponent(`${d}/player_api.php?${q}`)).then((x) => x.json()).catch(() => null),
          new Promise((ok) => setTimeout(() => ok(null), 8e3))
        ]) : podeDireto(d) ? await jsonDireto(`${d}/player_api.php?${q}`, 8e3) : null;
        if (j && j.user_info && Number(j.user_info.auth) === 1) {
          const r2 = await fn(__spreadProps(__spreadValues({}, base), { verificado: { servidor_id: c.id, dns: d } }));
          r2.user_info = j.user_info;
          r2.server_info = j.server_info || null;
          return r2;
        }
      }
    }
    const e = new Error("Usu\xE1rio ou senha incorretos, ou servidor fora do ar.");
    e.status = 401;
    throw e;
  }
  async function entrarCom(u, p, extra = {}) {
    var _a, _b, _c;
    const auto = !!extra.auto;
    $("#lBtn").innerHTML = '<span class="spin"></span> Entrando\u2026';
    $("#lBtn").disabled = true;
    try {
      const r = await loginRotas(u, p, extra);
      clearInterval(qrTimer);
      clearInterval(codTimer);
      if (S.sess && S.sess.usuario !== u) {
        S.data = {};
      }
      S.sess = __spreadProps(__spreadValues({}, r), { usuario: u, senha: p, teste: !!extra.teste });
      aplicarTema(r.tema);
      store.set("login", { u, p, rota: S.rota || "", teste: !!extra.teste });
      if (!S.portal) {
        carregar("live").catch(() => {
        });
        if (!(WEB && S.tv)) setTimeout(() => ["vod", "series"].forEach((t) => carregar(t).catch(() => {
        })), 2500);
      }
      vigiarAparelho();
      if (r.teste_fim) vigiarTeste();
      if (S.portal) {
        S.perfil = { nome: (((_a = S.sess.cliente) == null ? void 0 : _a.nome) || S.sess.usuario || "").split(" ")[0], cor: "azul" };
        montarApp();
        telas("app");
        return ir("conta", {}, true);
      }
      await carregarPerfis();
      const ultimo = S.perfis.find((x) => x.id === store.get("perfil", ""));
      const ret = retomada(u), pfRet = ret && S.perfis.find((x) => x.id === ret.perfil && x.tipo !== "kids");
      if (pfRet) entrarPerfil(pfRet, false, ret);
      else if (ultimo && ultimo.tipo === "kids" && S.kids) entrarPerfil(ultimo, true);
      else telaPerfis();
      setTimeout(() => r.alerta ? modalVencimento() : mostrarAvisos(), 900);
      if (r.avaliar) setTimeout(pedirAvaliacao, 1e4);
      setTimeout(dicaAppAndroid, 8e3);
      if (r.aparelho && r.aparelho.canal) ouvirCelular(r.aparelho.canal);
    } catch (e) {
      if (e.data && e.data.teste_acabou) {
        store.set("teste_usado", true);
        return telaFimTeste();
      }
      if (e.data && e.data.bloqueado) return telaBloqueado();
      if (e.data && e.data.vencido) {
        abrirLogin();
        $("#lErr").textContent = e.message;
        return pagarVencido(e.data.pix || ((_c = (_b = S.cfg) == null ? void 0 : _b.app) == null ? void 0 : _c.pix), u);
      }
      if (auto && e.status === 401) store.del("login");
      if (extra.teste) {
        store.del("login");
        telaBoasVindas();
        toast(e.message);
        return;
      }
      abrirLogin();
      $("#lErr").textContent = e.message;
      if ([401, 402, 403].includes(e.status)) $("#lZap").classList.remove("hidden");
    } finally {
      $("#lBtn").textContent = "Entrar";
      $("#lBtn").disabled = false;
    }
  }
  $("#lBtn").onclick = () => WEB || lModo === "cod" ? entrarCodigo() : entrar(false);
  $("#lCod").addEventListener("keydown", (e) => e.key === "Enter" && entrarCodigo());
  $("#bvCliente").onclick = abrirLogin;
  $("#bvTeste").onclick = iniciarTeste;
  $("#lPass").addEventListener("keydown", (e) => e.key === "Enter" && entrar(false));
  $("#lCodZap").onclick = () => zap(`Ol\xE1! Quero ativar o app Coruja Connecta. C\xF3digo do aparelho: ${S.codigo || store.get("codigo", "")}`);
  $("#lZap").onclick = () => zap("Ol\xE1! N\xE3o estou conseguindo entrar no app Coruja Connecta. " + ($("#lCod").value ? "Meu c\xF3digo: " + $("#lCod").value : "Meu usu\xE1rio: " + $("#lUser").value));
  const MENU = [["busca", "search", "Buscar"], ["home", "home", "In\xEDcio"], ["tv", "tv", "Ao vivo"], ["vod", "film", "Filmes"], ["series", "series", "S\xE9ries"], ["fav", "star", "Minha lista"], ["conta", "card", "Minha conta"], ["config", "gear", "Ajustes"]];
  function montarApp() {
    var _a;
    const mobile = document.body.classList.contains("mobile");
    const itens = S.portal ? MENU.filter((m) => m[0] === "conta") : mobile ? MENU.filter((m) => ["home", "tv", "vod", "series", "config"].includes(m[0])) : MENU.filter((m) => m[0] !== "conta");
    document.body.classList.toggle("portal", !!S.portal);
    const pf = S.perfil || { nome: "", cor: "azul" };
    $("#nav").innerHTML = `<span class="logo-w"><img src="${document.body.classList.contains("momentos") ? "icon-clara.png" : "icon.png"}" class="logo" alt=""></span>` + itens.map(([id, i, n]) => `${id === "config" && !mobile ? '<div class="spacer"></div>' : ""}<button class="nav-it fx" data-go="${id}">${ic(i)}<span>${mobile && id === "config" ? "Mais" : id === "home" && document.body.classList.contains("momentos") ? "Momentos" : n}</span></button>`).join("") + `<button class="quem fx" id="navQuem" title="Trocar perfil">${avatar(pf, "sm")}<span><b>${esc(pf.nome)}</b><small>trocar perfil</small></span></button>`;
    $$("#nav .nav-it").forEach((b) => {
      b.onclick = () => ir(b.dataset.go, {}, true);
      b.addEventListener("focus", () => {
        var _a2;
        if (((_a2 = S.view) == null ? void 0 : _a2.view) === "home" && S.tv) previa(b.dataset.go);
      });
    });
    $("#navQuem").onclick = () => telaPerfis();
    $("#topPerfil").onclick = () => telaPerfis();
    $("#topCel").classList.toggle("hidden", !(WEB && S.tv));
    $("#topCel").onclick = abrirCelular;
    $("#topPerfil") && ($("#topPerfil").innerHTML = avatar(pf, "xs"));
    const ui = S.sess.user_info || {}, venc = ((_a = S.sess.cliente) == null ? void 0 : _a.vencimento) || (ui.exp_date ? new Date(ui.exp_date * 1e3).toISOString().slice(0, 10) : "");
    $("#topConta").innerHTML = S.sess.teste ? "" : `${ic("user")} ${esc(S.sess.usuario)}${venc ? ` \xB7 Assinatura ativa at\xE9 ${dataBR(venc)}` : ""}`;
    ativarIcones();
  }
  $("#btnBusca").onclick = () => ir("busca");
  function ir(view, params = {}, raiz = false) {
    if (S.portal && view !== "conta") view = "conta";
    if (raiz) S.stack = [];
    else if (S.view) S.stack.push(S.view);
    S.view = { view, params };
    render();
  }
  function voltar() {
    var _a;
    if ($("#modal").classList.contains("on")) return fecharModal();
    if ($("#player").classList.contains("on")) return fecharPlayerWeb();
    if ($("#kids").classList.contains("on")) {
      if (S.kStack && S.kStack.length) {
        const v = S.kStack.pop();
        S.kidsTab = v.tab;
        return renderKids(v.params, true);
      }
      return sairKids();
    }
    if ($("#perfis").classList.contains("on")) {
      if (S.perfil && S.perfil.tipo !== "kids") {
        telas("app");
        render();
      }
      return;
    }
    if (!$("#app").classList.contains("on")) return;
    const ant = S.stack.pop();
    if (ant) {
      S.view = ant;
      return render();
    }
    if (((_a = S.view) == null ? void 0 : _a.view) !== "home") return ir("home", {}, true);
    modal(`<h3>Sair do app?</h3><div class="m-btns"><button class="btn sec fx" id="mNao">Ficar</button><button class="btn grad fx" id="mSim">Sair</button></div>`, "#mNao");
    $("#mNao").onclick = fecharModal;
    $("#mSim").onclick = () => (store.del("retomar"), N && N.exit) ? N.exit() : WEB ? sairWeb() : fecharModal();
  }
  window.__back = voltar;
  document.addEventListener("focusin", (e) => {
    if (!S.tv) return;
    const t = e.target, v = $("#view");
    if (!v || !t || !t.closest || !v.contains(t)) return;
    const row = t.closest("#rows .row, #fileiras .row, #tvFil .row");
    if (!row) {
      if (t.closest("#hero, #destCat, #tvDest, .cat-head")) v.scrollTop = 0;
      return;
    }
    const k = escalaTela() || 1;
    const topo = $(".topbar") && $(".topbar").offsetHeight || 0;
    v.scrollTop += (row.getBoundingClientRect().top - v.getBoundingClientRect().top) / k - topo;
  });
  function render() {
    const { view, params } = S.view;
    S.detEps = null;
    lembrarTela();
    document.body.classList.remove("menu-largo");
    $$("#nav .nav-it").forEach((b) => b.classList.toggle("on", b.dataset.go === view || view === "live" && b.dataset.go === "tv" || view === "detalhe" && b.dataset.go === params.t || view === "momento" && b.dataset.go === "home" || view === "live" && b.dataset.go === "tv"));
    const v = $("#view");
    v.scrollTop = 0;
    v.innerHTML = "";
    ({ home: document.body.classList.contains("momentos") ? telaMomentos : telaHome, momento: telaMomento, tv: telaTv, live: telaLive, vod: telaCatalogo, series: telaCatalogo, fav: telaFav, rec: telaRec, config: telaConfig, conta: telaConta, detalhe: telaDetalhe, busca: telaBusca })[view](v, params);
    ativarIcones(v);
    setTimeout(() => focoInicial(), 60);
  }
  function pascoaDe(y) {
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), mo = Math.floor((h + l - 7 * m + 114) / 31), da = (h + l - 7 * m + 114) % 31 + 1;
    return new Date(y, mo - 1, da);
  }
  function festaDe(hoje) {
    const y = hoje.getFullYear(), dia = new Date(y, hoje.getMonth(), hoje.getDate()), D = (mm, dd, yy = y) => new Date(yy, mm - 1, dd), mais = (dt, n) => new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() + n);
    const entre = (a, b) => dia >= a && dia <= b;
    const domingo2 = (mm) => {
      const p = D(mm, 1);
      return D(mm, 1 + (7 - p.getDay()) % 7 + 7);
    };
    const pa = pascoaDe(y), maes = domingo2(5), pais = domingo2(8);
    const F = [
      ["natal", entre(D(12, 1), D(12, 25)), "\u{1F384}", "#e03131", "#2b9348", "Feliz Natal!"],
      ["anonovo", entre(D(12, 26), D(12, 31)) || entre(D(1, 1), D(1, 6)), "\u{1F386}", "#f0b400", "#7b5cff", `Feliz ${hoje.getMonth() === 11 ? y + 1 : y}!`],
      ["carnaval", entre(mais(pa, -52), mais(pa, -46)), "\u{1F3AD}", "#ff006e", "#ffbe0b", "Bom Carnaval!"],
      ["pascoa", entre(mais(pa, -6), pa), "\u{1F430}", "#f783ac", "#66d9e8", "Feliz P\xE1scoa!"],
      ["maes", entre(mais(maes, -6), maes), "\u{1F490}", "#f06595", "#ffc9de", "Feliz Dia das M\xE3es!"],
      ["junina", entre(D(6, 1), D(6, 30)), "\u{1F33D}", "#f76707", "#fcc419", "Arrai\xE1 da Coruja!"],
      ["pais", entre(mais(pais, -6), pais), "\u{1F454}", "#1c7ed6", "#74c0fc", "Feliz Dia dos Pais!"],
      ["criancas", entre(D(10, 5), D(10, 12)), "\u{1F388}", "#12b886", "#ffd43b", "Feliz Dia das Crian\xE7as!"],
      ["halloween", entre(D(10, 25), D(10, 31)), "\u{1F383}", "#f76707", "#7048e8", "Feliz Halloween!"]
    ].find((f) => f[1]);
    return F ? { id: F[0], e: F[2], c1: F[3], c2: F[4], msg: F[5] } : null;
  }
  const FESTA = (() => {
    try {
      const q = new URLSearchParams(location.search).get("festa");
      if (q) return festaDe(/* @__PURE__ */ new Date(q + "T12:00:00"));
    } catch (e) {
    }
    return festaDe(/* @__PURE__ */ new Date());
  })();
  function aplicarFesta() {
    if (!FESTA) return;
    const b = document.body;
    b.classList.add("festa", "festa-" + FESTA.id);
    b.style.setProperty("--f1", FESTA.c1);
    b.style.setProperty("--f2", FESTA.c2);
    b.style.setProperty("--fe", JSON.stringify(FESTA.e));
    const sp = document.getElementById("splash");
    if (sp && !sp.querySelector(".festa-pill")) sp.insertAdjacentHTML("beforeend", `<div class="festa-pill">${FESTA.e} ${FESTA.msg}</div>`);
    const PART = { natal: ["\u2744", "\u2745", "\u2746"], anonovo: ["\u2726", "\u2727", "\u2022"], carnaval: ["\u25A0", "\u25CF", "\u25B2"], junina: ["\u2726"], criancas: ["\u25CF"] }[FESTA.id];
    if (PART && !document.getElementById("festaFx")) {
      const fraco = /AFT|AFTS|AFTM|AFTT|KFTT|Fire TV|BRAVIA|Tizen|Web0S|WebOS|SmartTV|MiBOX|TV Box/i.test(navigator.userAgent) || navigator.deviceMemory && navigator.deviceMemory <= 2 || navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2;
      const n = fraco ? 12 : innerWidth < 700 ? 16 : 26, cores = [FESTA.c1, FESTA.c2, "#ffffff"];
      let h = "";
      for (let i = 0; i < n; i++) {
        const dur = 9 + Math.random() * 10, tam = FESTA.id === "natal" ? 10 + Math.random() * 16 : 6 + Math.random() * 9;
        const cor = FESTA.id === "natal" ? "#fff" : cores[i % 3];
        h += `<i style="left:${(Math.random() * 100).toFixed(1)}%;font-size:${tam.toFixed(0)}px;color:${cor};animation-duration:${dur.toFixed(1)}s;animation-delay:-${(Math.random() * dur).toFixed(1)}s;opacity:${(0.45 + Math.random() * 0.5).toFixed(2)}">${PART[i % PART.length]}</i>`;
      }
      b.insertAdjacentHTML("beforeend", `<div id="festaFx" aria-hidden="true">${h}</div><div id="festaLuz" aria-hidden="true"></div>`);
      const pl = document.getElementById("player"), fx = document.getElementById("festaFx");
      if (pl && window.MutationObserver) new MutationObserver(() => {
        const on = pl.classList.contains("on");
        fx.style.display = on ? "none" : "";
        b.classList.toggle("festa-play", on);
      }).observe(pl, { attributes: true, attributeFilter: ["class"] });
      document.addEventListener("visibilitychange", () => {
        fx.style.display = document.hidden ? "none" : pl && pl.classList.contains("on") ? "none" : "";
      });
    }
    const pf = document.getElementById("pfTitulo");
    if (pf && !document.querySelector(".pf-festa")) pf.insertAdjacentHTML("afterend", `<div class="festa-pill pf-festa">${FESTA.e} ${FESTA.msg}</div>`);
  }
  aplicarFesta();
  const NATAL_RE = /\bNATAL\b|NATALINO|CHRISTMAS|\bXMAS\b|PAPAI NOEL|\bNOEL\b|GRINCH|ESQUECERAM DE MIM|HOME ALONE|EXPRESSO POLAR|POLAR EXPRESS|SANTA CLAUS|\bKLAUS\b|RUA 34|\bELF\b|UM DUENDE|MEU PAPAI E NOEL|O ESTRANHO MUNDO DE JACK/;
  const MOMENTOS = [
    { id: "rir", nome: "Quero rir", cor: "#ffcf3f", vod: /COMEDIA|HUMOR|STAND ?UP|SITCOM|PARODIA/, live: /COMEDY|HUMOR|COMEDIA/, dica: "Com\xE9dias, s\xE9ries leves e canais de humor" },
    { id: "adr", nome: "Quero adrenalina", cor: "#ff6b6b", vod: /ACAO|AVENTURA|SUSPENSE|THRILLER|POLICIAL|CRIME|GUERRA|TERROR|HORROR|FICCAO/, live: /AXN|TNT(?! ?SPORTS)|SPACE|WARNER|UNIVERSAL|MEGAPIX|TELECINE ACTION|STUDIO UNIVERSAL/, dica: "A\xE7\xE3o, suspense e aventura" },
    { id: "kids", nome: "Com as crian\xE7as", cor: "#7cf0b0", kids: true, dica: "Desenhos, filmes e canais infantis" },
    { id: "esp", nome: "Futebol e esportes", cor: "#5ec8ff", pastaTv: "jogos", vod: /ESPORTE|FUTEBOL|LUTA|UFC/, dica: "Os canais de jogos, do jeito que voc\xEA mais assiste" },
    { id: "novo", nome: "Lan\xE7amentos", cor: "#c9a8ff", novos: true, dica: "Os filmes e s\xE9ries mais novos, do ano mais recente para tr\xE1s" },
    { id: "mar", nome: "Maratonar", cor: "#ff9fd0", series: true, dica: "S\xE9ries para ver epis\xF3dio atr\xE1s de epis\xF3dio" },
    { id: "natal", nome: "Filmes de Natal", cor: "#ff6b6b", titulo: NATAL_RE, festa: ["natal", "anonovo"], dica: "Filmes e especiais para entrar no clima de fim de ano" }
  ];
  const momentosFixos = () => MOMENTOS.filter((m) => !m.festa);
  const momentoDaFesta = () => FESTA ? MOMENTOS.find((m) => m.festa && m.festa.includes(FESTA.id)) : null;
  const CORUJA_MO = (() => {
    const defs = (id) => `<defs>
    <linearGradient id="cb${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7b5cff"/><stop offset="1" stop-color="#3a2580"/></linearGradient>
    <linearGradient id="cf${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9a6ff"/><stop offset="1" stop-color="#8f78f0"/></linearGradient>
    <radialGradient id="co${id}"><stop offset=".55" stop-color="#0b1440"/><stop offset=".78" stop-color="#22d3ff"/><stop offset="1" stop-color="#7cf3ff"/></radialGradient>
  </defs>`;
    const corpo = (id, esc2 = 1) => `<g transform="translate(60 66) scale(${esc2}) translate(-60 -66)">
    <path d="M30 30 L38 12 L48 28 Z M90 30 L82 12 L72 28 Z" fill="#3a2580"/>
    <ellipse cx="60" cy="66" rx="36" ry="40" fill="url(#cb${id})"/>
    <path d="M26 66 C18 76 20 92 32 98 C30 86 32 76 36 70 Z M94 66 C102 76 100 92 88 98 C90 86 88 76 84 70 Z" fill="#2c1b66"/>
    <ellipse cx="60" cy="82" rx="20" ry="18" fill="url(#cf${id})" opacity=".55"/>
    <path d="M52 82 l4 4 4-4 4 4 4-4" stroke="#5a43c4" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <path d="M48 104 l-4 6 M52 105 l0 6 M68 105 l0 6 M72 104 l4 6" stroke="#ffb020" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M24 50 C24 32 40 24 60 34 C80 24 96 32 96 50 C96 62 82 66 60 60 C38 66 24 62 24 50 Z" fill="url(#cf${id})"/>
  </g>`;
    const olhos = (id, x1 = 44, x2 = 76, y = 48) => `<circle cx="${x1}" cy="${y}" r="12" fill="url(#co${id})"/><circle cx="${x2}" cy="${y}" r="12" fill="url(#co${id})"/>
    <circle cx="${x1}" cy="${y}" r="5.5" fill="#0b1440"/><circle cx="${x2}" cy="${y}" r="5.5" fill="#0b1440"/>
    <circle cx="${x1 - 3}" cy="${y - 4}" r="2.6" fill="#fff"/><circle cx="${x2 - 3}" cy="${y - 4}" r="2.6" fill="#fff"/>`;
    const bico = (y = 60) => `<path d="M55 ${y} L65 ${y} L60 ${y + 9} Z" fill="#ffb020"/>`;
    const svg = (id, dentro) => `<svg class="mo-coruja" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">${defs(id)}${dentro}</svg>`;
    return {
      // rindo: olhos fechados de alegria, bico aberto e lágrima de rir
      rir: svg("r", corpo("r") + `<path d="M34 50 q10 -12 20 0 M66 50 q10 -12 20 0" stroke="#0b1440" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      <path d="M53 58 L67 58 L60 72 Z" fill="#ffb020"/><path d="M56 62 L64 62 L60 69 Z" fill="#c2410c"/>
      <path d="M90 52 q5 8 0 12 q-5 -4 0 -12 Z" fill="#7cf3ff"/><path d="M30 52 q5 8 0 12 q-5 -4 0 -12 Z" fill="#7cf3ff"/>`),
      // adrenalina: faixa vermelha na testa, olhar firme e um raio
      adr: svg("a", corpo("a") + olhos("a") + `<path d="M32 40 L54 46 M88 40 L66 46" stroke="#0b1440" stroke-width="4" stroke-linecap="round"/>
      <path d="M26 30 C46 22 74 22 94 30 L94 37 C74 30 46 30 26 37 Z" fill="#ef4444"/><path d="M94 32 l12 -6 -4 10 Z" fill="#ef4444"/>` + bico() + `<path d="M104 54 L94 74 L102 74 L96 92 L112 66 L104 66 L110 54 Z" fill="#ffe14d" stroke="#f59e0b" stroke-width="1.5"/>`),
      // crianças: corujinha filhote com balão
      kids: svg("k", corpo("k", 0.86) + olhos("k", 46, 74, 52) + bico(62) + `<path d="M98 50 C96 60 92 70 84 80" stroke="#fff" stroke-width="1.8" fill="none"/><ellipse cx="100" cy="30" rx="13" ry="16" fill="#ff5d8f"/>
      <path d="M96 46 l4 4 4 -4 Z" fill="#ff5d8f"/><ellipse cx="95" cy="24" rx="3.5" ry="5" fill="#fff" opacity=".7"/>
      <circle cx="40" cy="64" r="4" fill="#ff9fd0" opacity=".8"/><circle cx="80" cy="64" r="4" fill="#ff9fd0" opacity=".8"/>`),
      // esportes: bola de futebol e camisa
      esp: svg("e", corpo("e") + `<path d="M40 74 C46 70 74 70 80 74 L82 98 C72 104 48 104 38 98 Z" fill="#16a34a"/><text x="60" y="94" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-size="16" fill="#fff">10</text>` + olhos("e") + bico() + `<circle cx="100" cy="96" r="15" fill="#fff" stroke="#111" stroke-width="1.6"/><path d="M100 88 l6 4 -2 7 h-8 l-2 -7 Z" fill="#111"/>
      <path d="M100 81 v7 M106 92 l8 -3 M104 99 l4 7 M96 99 l-4 7 M94 92 l-8 -3" stroke="#111" stroke-width="1.6"/>`),
      // acabou de chegar: chapéu de festa e brilhos
      novo: svg("n", corpo("n") + olhos("n") + bico() + `<path d="M48 26 L60 -2 L72 26 Z" fill="#ffcf3f"/><path d="M52 18 L68 18 M55 10 L65 10" stroke="#ff5d8f" stroke-width="3"/>
      <circle cx="60" cy="-3" r="4" fill="#ff5d8f"/><path d="M100 30 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" fill="#ffe14d"/><path d="M16 74 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 Z" fill="#7cf3ff"/>`),
      // maratonar: balde de pipoca e cobertor
      mar: svg("m", corpo("m") + olhos("m") + bico() + `<path d="M30 80 C40 74 80 74 90 80 L92 104 C76 110 44 110 28 104 Z" fill="#ff9fd0"/><path d="M34 86 h52 M33 94 h54" stroke="#fff" stroke-width="2" opacity=".6"/>
      <path d="M86 86 L112 86 L108 114 L90 114 Z" fill="#fff"/><path d="M92 86 L94 114 M100 86 V114 M106 86 L104 114" stroke="#ef4444" stroke-width="3"/>
      <circle cx="90" cy="83" r="5" fill="#fff6d6"/><circle cx="98" cy="80" r="6" fill="#fff6d6"/><circle cx="106" cy="83" r="5" fill="#fff6d6"/><circle cx="102" cy="76" r="4" fill="#ffe7a3"/>`)
    };
  })();
  const moIc = (id) => CORUJA_MO[id] || "";
  const catNome = (c) => semAcento(c.nome).toUpperCase();
  function itensMomento(m, vod, series, live) {
    const de = (d, re) => {
      if (!d) return [];
      const ok = new Set(d.cats.filter((c) => !c.adulto && re.test(catNome(c))).map((c) => c.id));
      return d.itens.filter((i) => !i.adulto && i.cats.some((c) => ok.has(c)));
    };
    let filmes = [], seriesL = [], canais = [];
    if (m.kids) {
      const okK = (d) => d ? new Set(d.cats.filter((c) => !c.adulto && !BLOQ_KIDS.test(c.nome) && KIDS_CAT_VOD.test(catNome(c)) && !NAO_KIDS_CAT.test(catNome(c))).map((c) => c.id)) : /* @__PURE__ */ new Set();
      const kv = okK(vod), ks = okK(series);
      const okT = (i) => !i.adulto && !BLOQ_KIDS.test(i.nome) && !BLOQ_KIDS_TITULO.test(semAcento(i.nome).toUpperCase());
      filmes = vod ? vod.itens.filter((i) => okT(i) && i.cats.some((c) => kv.has(c))) : [];
      seriesL = series ? series.itens.filter((i) => okT(i) && i.cats.some((c) => ks.has(c))) : [];
      canais = live ? live.filter((c) => KIDS_CANAL.test(c.k) && !NAO_KIDS_CANAL.test(c.k)) : [];
    } else if (m.titulo) {
      const pega = (d) => {
        if (!d) return [];
        const ok = new Set(d.cats.filter((c) => !c.adulto && m.titulo.test(catNome(c))).map((c) => c.id));
        return d.itens.filter((i) => !i.adulto && (m.titulo.test(semAcento(i.nome).toUpperCase()) || i.cats.some((c) => ok.has(c))));
      };
      filmes = pega(vod);
      seriesL = pega(series);
    } else if (m.novos) {
      filmes = vod ? vod.itens.filter((i) => !i.adulto).slice(0, 120) : [];
      seriesL = series ? series.itens.filter((i) => !i.adulto).slice(0, 120) : [];
    } else if (m.series) {
      seriesL = series ? series.itens.filter((i) => !i.adulto) : [];
    } else {
      filmes = m.vod ? de(vod, m.vod) : [];
      seriesL = m.vod ? de(series, m.vod) : [];
      canais = live ? live.filter((c) => m.pastaTv && pastaTv(c) === m.pastaTv || m.live && m.live.test(c.k)) : [];
    }
    const legCats = (d) => new Set(d ? d.cats.filter((c) => /LEGENDAD/.test(catNome(c))).map((c) => c.id) : []);
    const dubPrimeiro = (lista, d) => {
      const lc = legCats(d), leg = (i) => /^L(EG)?$/i.test(i.tag || "") || i.cats.some((c) => lc.has(c));
      return [...lista.filter((i) => !leg(i)), ...lista.filter(leg)];
    };
    if (vod && filmes.length) filmes = dubPrimeiro(gostoPrimeiro(vod, filmes), vod);
    if (series && seriesL.length) seriesL = dubPrimeiro(gostoPrimeiro(series, seriesL), series);
    return { filmes, series: seriesL, canais: maisVistosPrimeiro(canais) };
  }
  const moCache = /* @__PURE__ */ new Map();
  async function dadosMomentos() {
    const [vod, series, live] = await Promise.all([carregar("vod").catch(() => null), carregar("series").catch(() => null), carregar("live").catch(() => null)]);
    let tv = live && moCache.get("tv:" + live.itens.length);
    if (live && !tv) {
      tv = canaisTv(live);
      moCache.set("tv:" + live.itens.length, tv);
    }
    return { vod, series, live: tv || [] };
  }
  function itensMomentoGuardado(m, vod, series, live) {
    const k = [m.id, S.perfil && S.perfil.id, vod ? vod.itens.length : 0, series ? series.itens.length : 0, live.length, Math.floor(Date.now() / 6e5)].join("|");
    if (!moCache.has(k)) {
      if (moCache.size > 60) moCache.clear();
      moCache.set(k, itensMomento(m, vod, series, live));
    }
    return moCache.get(k);
  }
  function saudacao() {
    const h = (/* @__PURE__ */ new Date()).getHours();
    return h < 12 ? "Bom dia" : h < 18 ? "Boa tarde" : "Boa noite";
  }
  function telaMomentos(v) {
    const nome = S.perfil && S.perfil.nome || "";
    v.innerHTML = `<div class="mo-home">
    <div class="mo-oi">${saudacao()}${nome ? `, <b>${esc(nome)}</b>` : ""}${FESTA ? ` <span class="mo-fmsg">\xB7 ${FESTA.e} ${FESTA.msg}</span>` : ""}</div>
    <div class="mo-cab"><h1>O que voc\xEA<br>quer <em>agora?</em></h1><button class="mo-sorte fx" id="moSorte"><span class="mo-dado"><i></i><i></i><i></i><i></i></span>Surpreenda-me</button></div>
    ${momentoDaFesta() ? `<button class="mo-festa fx" data-m="${momentoDaFesta().id}"><span class="mo-fe">${FESTA.e}</span><span><b>${esc(momentoDaFesta().nome)}</b><small id="moFestaN">${esc(momentoDaFesta().dica)}</small></span><span class="mo-fv">Ver \u203A</span></button>` : ""}
    <div class="mo-cards">${momentosFixos().map((m, i) => `<button class="mo-card fx" data-m="${m.id}" style="--c:${m.cor}"><span class="mo-n" id="moN${i}">&nbsp;</span>${moIc(m.id)}<span class="mo-caps" id="moP${i}"></span><span class="mo-w">${esc(m.nome)}</span></button>`).join("")}</div>
    <div class="mo-faixa"><span class="mo-ft"><i></i>Agora na TV</span><div class="mo-chs" id="moChs"><span class="mut">Carregando canais\u2026</span></div></div></div>`;
    $$(".mo-card, .mo-festa", v).forEach((b) => b.onclick = () => ir("momento", { m: b.dataset.m }));
    $("#moSorte").onclick = surpreenda;
    dadosMomentos().then(({ vod, series, live }) => {
      var _a;
      if (((_a = S.view) == null ? void 0 : _a.view) !== "home") return;
      {
        const mf = momentoDaFesta(), el = $("#moFestaN");
        if (mf && el) {
          const r = itensMomentoGuardado(mf, vod, series, live), n = r.filmes.length + r.series.length;
          el.textContent = n ? `${n} t\xEDtulos para entrar no clima` : mf.dica;
        }
      }
      momentosFixos().forEach((m, i) => {
        const r = itensMomentoGuardado(m, vod, series, live), n = r.filmes.length + r.series.length + r.canais.length, el = $("#moN" + i);
        if (el) el.textContent = m.pastaTv ? `${r.canais.length} canais` : n ? `${n} t\xEDtulos` : "";
        const caps = [...r.filmes.slice(0, 30), ...r.series.slice(0, 30)].filter((x) => x.img).sort(() => Math.random() - 0.5).slice(0, 3);
        const cx = $("#moP" + i);
        if (cx) cx.innerHTML = caps.map((x) => `<img loading="lazy" src="${im(x.img)}" onerror="this.remove()" alt="">`).join("");
      });
      const porChave = new Map(live.map((c) => [c.k, c])), vistos = [], ja = /* @__PURE__ */ new Set();
      for (const r of semAdulto(recentes().filter((r2) => r2.t === "live"))) {
        const c = porChave.get(chaveTv(r.nome || ""));
        if (c && !ja.has(c.k)) {
          ja.add(c.k);
          vistos.push(c);
        }
      }
      const chs = (vistos.length ? maisVistosPrimeiro(vistos) : live.filter((c) => pastaTv(c) === "abertos")).slice(0, 6);
      const box = $("#moChs");
      if (!box) return;
      box.innerHTML = chs.length ? chs.map((c, i) => `<button class="mo-ch fx" data-i="${i}"><img src="${im(c.img || "icon.png")}" onerror="this.onerror=null;this.src='icon.png'" alt="">${esc(c.nome)}${i === 0 && vistos.length ? "<small>seu n\xBA 1</small>" : ""}</button>`).join("") : '<span class="mut">Nenhum canal</span>';
      $$(".mo-ch", box).forEach((b) => b.onclick = () => {
        const c = chs[+b.dataset.i];
        S.tvLista = chs;
        c.regioes && c.regioes.length ? escolherQualidade(c) : tocarCanal(c);
      });
    });
  }
  function telaMomento(v, params) {
    const m = MOMENTOS.find((x) => x.id === params.m) || MOMENTOS[0], f = params.f || "tudo";
    v.innerHTML = `<div class="mo-pg" style="--c:${m.cor}"><div class="mo-banda"></div>
    <h1>${moIc(m.id)}${esc(m.nome)}</h1><p class="mo-dica">${esc(m.dica)} \u2014 o que voc\xEA mais v\xEA aparece primeiro.</p>
    <div class="mo-fil">${[["tudo", "Tudo"], ["filmes", "Filmes"], ["series", "S\xE9ries"], ["canais", "Canais"]].map(([k, n]) => `<button class="mo-chip fx ${f === k ? "on" : ""}" data-f="${k}">${n}</button>`).join("")}</div>
    <div class="grid" id="grade"><div class="loading"><span class="spin"></span> Carregando\u2026</div></div></div>`;
    $$(".mo-chip", v).forEach((b) => b.onclick = () => {
      S.view = { view: "momento", params: { m: m.id, f: b.dataset.f } };
      render();
    });
    dadosMomentos().then(({ vod, series, live }) => {
      var _a;
      if (((_a = S.view) == null ? void 0 : _a.view) !== "momento" || S.view.params.m !== m.id) return;
      const r = itensMomentoGuardado(m, vod, series, live), g = $("#grade");
      const mesclar = (a, b) => {
        const o = [];
        for (let i = 0; i < Math.max(a.length, b.length); i++) {
          if (a[i]) o.push(a[i]);
          if (b[i]) o.push(b[i]);
        }
        return o;
      };
      if (f === "canais" || f === "tudo" && m.pastaTv) {
        const cs = r.canais;
        S.tvLista = cs;
        if (f === "canais" || !r.filmes.length) {
          g.classList.add("mo-gc");
          g.innerHTML = cs.length ? cs.map((c, i) => `<button class="canal-card fx" data-i="${i}"><span class="cnum">${numCanal(i)}</span><span class="cimg"><img loading="lazy" src="${im(c.img || "icon.png")}" onerror="this.onerror=null;this.src='icon.png'" alt=""></span><span class="cn">${esc(c.nome)}</span></button>`).join("") : '<div class="empty">Nenhum canal neste momento.</div>';
          $$(".canal-card", g).forEach((b) => b.onclick = () => {
            const c = cs[+b.dataset.i];
            c.regioes && c.regioes.length ? escolherQualidade(c) : tocarCanal(c);
          });
          return;
        }
      }
      const lista = f === "filmes" ? r.filmes : f === "series" ? r.series : mesclar(r.filmes, r.series);
      if (f === "tudo" && r.canais.length) {
        g.insertAdjacentHTML("beforebegin", `<div class="mo-linha"><b>Canais</b>${r.canais.slice(0, 8).map((c, i) => `<button class="mo-ch fx" data-i="${i}"><img src="${im(c.img || "icon.png")}" onerror="this.onerror=null;this.src='icon.png'" alt="">${esc(c.nome)}</button>`).join("")}</div>`);
        $$(".mo-linha .mo-ch", v).forEach((b) => b.onclick = () => {
          const c = r.canais[+b.dataset.i];
          S.tvLista = r.canais;
          c.regioes && c.regioes.length ? escolherQualidade(c) : tocarCanal(c);
        });
      }
      if (!lista.length && !(f === "tudo" && r.canais.length)) {
        g.innerHTML = '<div class="empty">Nada por aqui neste servidor.</div>';
        return;
      }
      gradeInfinita(g, lista, (i) => cartaoPoster(i));
    });
  }
  function surpreenda() {
    modal(`<h3>\u{1F3B2} Surpreenda-me</h3><p>Sortear pra quem?</p><div class="m-btns"><button class="btn grad fx" id="sMim">Pra mim</button><button class="btn sec fx" id="sFam">\u{1F468}\u200D\u{1F469}\u200D\u{1F467} Pra fam\xEDlia toda</button><button class="btn sec fx" id="sX">Fechar</button></div>`, "#sMim");
    $("#sMim").onclick = () => {
      fecharModal();
      sortear(false);
    };
    $("#sFam").onclick = () => {
      fecharModal();
      sortear(true);
    };
    $("#sX").onclick = fecharModal;
  }
  function gostoCategorias(d, usos) {
    const g = /* @__PURE__ */ new Map();
    for (const u of usos) for (const k of Object.keys(u || {})) {
      const i = k.indexOf(":"), id = k.slice(i + 1), it = d.porId && d.porId.get(id);
      if (!it || it.t !== k.slice(0, i)) continue;
      const p = Math.min(5, (Array.isArray(u[k]) ? u[k][0] : 1) || 1);
      (it.cats || []).forEach((c) => g.set(c, (g.get(c) || 0) + p));
    }
    const max = Math.max(1, ...g.values());
    g.forEach((v, c) => g.set(c, v / max));
    return g;
  }
  async function sortear(familia) {
    const { vod, series } = await dadosMomentos();
    if (!vod && !series) return toast("Ainda carregando o cat\xE1logo, tente de novo");
    const usos = familia ? (S.perfis || []).filter((p) => p.tipo !== "kids").map((p) => {
      try {
        return JSON.parse(localStorage.getItem("cc_uso@" + p.id) || "{}");
      } catch (e) {
        return {};
      }
    }) : [store.get("uso", {})];
    const ja = new Map((store.get("sorteados", []) || []).filter((x) => Date.now() - x.ts < 7 * 864e5).map((x) => [x.k, 1]));
    recentes().forEach((r2) => ja.set(chaveItem(r2), 1));
    const ano = (/* @__PURE__ */ new Date()).getFullYear(), agora = Date.now() / 1e3;
    const cands = [];
    for (const d of [vod, series]) {
      if (!d) continue;
      const gosto = gostoCategorias(d, usos);
      const recs = d.itens.filter((i) => i.added).map((i) => i.added).sort((a, b) => b - a), corte = recs[Math.min(recs.length - 1, 400)] || 0;
      for (const i of d.itens) {
        if (i.adulto || !i.img || /^L(EG)?$/i.test(i.tag || "") || ja.has(chaveItem(i))) continue;
        if (familia && BLOQ_KIDS_TITULO.test(semAcento(i.nome).toUpperCase())) continue;
        const a = i.ano || 0;
        let p = 1;
        if (i.added && i.added >= corte) p += 3;
        else if (i.added && agora - i.added < 120 * 86400) p += 1.5;
        if (a && a >= ano - 2) p += 2.5;
        else if (a && a < ano - 15) p -= 0.8;
        if (i.nota) p += Math.max(0, i.nota - 6) * 0.6;
        let gs = 0;
        for (const c of i.cats || []) gs = Math.max(gs, gosto.get(c) || 0);
        p += gs * 3;
        cands.push([i, Math.max(0.1, p)]);
      }
    }
    if (!cands.length) return toast("Nada novo pra sortear agora");
    cands.sort((x, y) => y[1] - x[1]);
    const top = cands.slice(0, 250), tot = top.reduce((s, x) => s + x[1], 0);
    let r = Math.random() * tot, it = top[0][0];
    for (const [i, p] of top) {
      r -= p;
      if (r <= 0) {
        it = i;
        break;
      }
    }
    store.set("sorteados", [{ k: chaveItem(it), ts: Date.now() }, ...store.get("sorteados", []) || []].slice(0, 300));
    modal(`<div class="mo-tk"><img src="${im(it.img)}" alt=""><div><div class="mo-k">\u{1F3B2} ${familia ? "Pra fam\xEDlia toda" : "Sorteamos pra voc\xEA"} \xB7 ${it.t === "series" ? "S\xE9rie" : "Filme"}</div><h3>${esc(it.nome)}</h3>
    <p class="mut">${[it.ano || "", it.nota ? "\u2605 " + (+it.nota).toFixed(1) : ""].filter(Boolean).join(" \xB7 ")}</p>
    <div class="m-btns"><button class="btn grad fx" id="tkVer">${ic("play")} Assistir</button><button class="btn sec fx" id="tkDe">\u{1F3B2} Sortear de novo</button><button class="btn sec fx" id="tkX">Fechar</button></div></div></div>`, "#tkVer");
    ativarIcones($("#modal"));
    $("#tkVer").onclick = () => {
      fecharModal();
      abrirItem(it);
    };
    $("#tkDe").onclick = () => {
      fecharModal();
      sortear(familia);
    };
    $("#tkX").onclick = fecharModal;
  }
  const NOVO_DIAS = 15;
  function cartaoPoster(it, extra = "") {
    const novo = it.added && Date.now() / 1e3 - it.added < NOVO_DIAS * 86400;
    const fav = favIds().has(chaveItem(it));
    return `<button class="poster-card fx" data-k="${esc(chaveItem(it))}">
    ${novo ? '<span class="badge b-new">NOVO</span>' : ""}${it.tag ? `<span class="badge b-lang">${esc(it.tag)}</span>` : fav ? `<span class="badge b-fav">\u2605</span>` : ""}
    <img class="pimg ${it.img ? "" : "ph"}" loading="lazy" decoding="async" src="${im(it.img || "icon.png")}" onerror="this.onerror=null;this.src='icon.png';this.classList.add('ph')" alt="">
    <div class="meta"><div class="t">${esc(it.nome)}</div><div class="s">${it.nota ? `<span class="stars">\u2605 ${(+it.nota).toFixed(1).replace(".0", "")}</span>` : ""}<span>${it.t === "series" ? "S\xE9rie" : it.t === "vod" ? "Filme" : "Canal"}</span></div></div>${extra}</button>`;
  }
  function cartaoLargo(c) {
    const pct = c.dur ? Math.min(100, Math.round(c.pos / c.dur * 100)) : 0;
    return `<button class="wide-card fx" data-prog="${esc(c.chave)}">
    <img class="wimg ${c.meta.t === "live" ? "contain" : ""} ${c.meta.img ? "" : "ph"}" loading="lazy" decoding="async" src="${im(c.meta.img || "icon.png")}" onerror="this.onerror=null;this.src='icon.png';this.classList.add('ph')" alt="">
    <span class="play">${ic("play")}</span>
    <div class="meta"><div class="t">${esc(c.meta.nome)}</div><div class="s">${c.meta.sub ? esc(c.meta.sub) + " \xB7 " : ""}${c.dur ? "faltam " + fmtTempo(c.dur - c.pos) : ""}</div></div>
    ${pct ? `<div class="pbar"><i style="width:${pct}%"></i></div>` : ""}</button>`;
  }
  const chaveItem = (it) => `${it.t}:${it.id}`;
  let favIdsCache = null, favIdsDe = null;
  const favIds = () => {
    const f = favs();
    if (f !== favIdsDe) {
      favIdsDe = f;
      favIdsCache = new Set(f.map(chaveItem));
    }
    return favIdsCache;
  };
  function ligarCartoes(raiz, fonte) {
    $$(".poster-card", raiz).forEach((b) => b.onclick = () => abrirItem(fonte(b.dataset.k)));
    $$(".wide-card", raiz).forEach((b) => b.onclick = () => continuar(b.dataset.prog));
  }
  function itemPorChave(k) {
    var _a;
    const [t, id] = k.split(":");
    return ((_a = S.data[t]) == null ? void 0 : _a.porId.get(id)) || favs().find((f) => chaveItem(f) === k) || recentes().find((f) => chaveItem(f) === k);
  }
  function telaHome(v) {
    var _a;
    const s = S.sess;
    v.innerHTML = `${s.alerta && !slidePessoal() ? `<div class="alerta ${((_a = s.cliente) == null ? void 0 : _a.dias) < 0 ? "bad" : ""}"><span>\u23F0 ${esc(s.alerta)}</span><button class="btn sm grad fx" id="alRen">Renovar agora</button></div>` : ""}
    <div class="hero" id="hero"><div class="slide on"><div class="bgimg sk"></div></div></div>
    <div id="rows"><div class="loading"><span class="spin"></span> Carregando o seu cat\xE1logo\u2026</div></div>`;
    if ($("#alRen")) $("#alRen").onclick = modalVencimento;
    montarHero();
    montarFileiras();
    if (S.tv && WEB) return;
    Promise.all([carregar("vod").catch(() => null), carregar("series").catch(() => null)]).then(() => {
      var _a2;
      if (((_a2 = S.view) == null ? void 0 : _a2.view) !== "home") return;
      montarHero();
      montarFileiras();
    });
  }
  const CORES_BANNER = { roxo: ["#7b2ff7", "#2a0f6b"], azul: ["#1f8bff", "#0b2a6b"], verde: ["#12b886", "#0b4d3c"], laranja: ["#ff8a00", "#7a2e00"], vermelho: ["#ff3b5c", "#6b0b1d"], rosa: ["#ff4fd8", "#5a0b6b"] };
  function slidePessoal() {
    var _a;
    const c = (_a = S.sess) == null ? void 0 : _a.cliente;
    if (!c || c.dias === null || c.dias === void 0 || c.dias > 5) return null;
    const nome = String(c.nome || S.sess.usuario || "").trim().split(/\s+/)[0];
    const quando = c.dias < 0 ? `venceu em ${dataBR(c.vencimento)}` : c.dias === 0 ? "vence hoje" : c.dias === 1 ? "vence amanh\xE3" : `vence em ${c.dias} dias (${dataBR(c.vencimento)})`;
    return {
      tipo: "texto",
      cor: c.dias < 0 ? "vermelho" : c.dias <= 1 ? "laranja" : "roxo",
      kicker: "Sua assinatura",
      titulo: `Ol\xE1${nome ? ", " + nome : ""}!`,
      subtitulo: `Seu plano ${quando}. Renove agora e continue assistindo sem interrup\xE7\xE3o.`,
      botao: "Renovar agora",
      acao: "renovar",
      mascote: true
    };
  }
  function acaoBanner(b) {
    if (b.acao === "renovar") return modalVencimento();
    if (b.acao === "zap") return zap(b.link || "Ol\xE1! Vi o aviso no app Coruja Connecta.");
    if (b.acao === "tv") return ir("tv", {}, true);
    if (b.acao === "link" && b.link) return abrirUrl(b.link);
  }
  function montarHero() {
    var _a, _b, _c;
    const el = $("#hero");
    if (!el) return;
    clearInterval(S.heroT);
    const mobile = document.body.classList.contains("mobile");
    const lista = (((_a = S.sess) == null ? void 0 : _a.banners) || S.cfg.banners || []).filter((b) => b.publico !== "kids" && b.tipo !== "abertura");
    const pessoal = slidePessoal();
    const bs = [...pessoal ? [pessoal] : [], ...lista.filter((b) => b.publico !== "todos"), ...lista.filter((b) => b.publico === "todos")].filter((b) => b.tipo === "texto" || b.imagem_url).map((b) => ({ banner: b }));
    const rec = (((_b = S.data.vod) == null ? void 0 : _b.novos) || []).slice(0, 4);
    const recS = (((_c = S.data.series) == null ? void 0 : _c.novos) || []).slice(0, 2);
    const slides = [...bs, ...[...rec, ...recS].slice(0, Math.max(2, (S.tv ? 5 : 8) - bs.length)).map((i) => ({ it: i }))];
    S.heroSlides = slides;
    if (!slides.length) {
      el.innerHTML = `<div class="slide on"><div class="bgimg blur" style="background-image:url(icon.png)"></div><div class="cap"><div class="kicker">Bem-vindo</div><h1>Coruja Connecta</h1><p>TV ao vivo, filmes e s\xE9ries em um s\xF3 lugar.</p></div></div>`;
      return;
    }
    const htmlSlide = (sl, i) => {
      const on = i ? "" : "on";
      if (sl.banner && sl.banner.tipo === "texto") {
        const b = sl.banner, [c1, c2] = CORES_BANNER[b.cor] || CORES_BANNER.roxo;
        return `<div class="slide txt ${on}" style="--c1:${c1};--c2:${c2}"><div class="txtbg"><i></i><i></i></div>${b.mascote !== false ? '<div class="txtmasc"></div>' : ""}
        <div class="cap">${b.kicker ? `<div class="kicker">${esc(b.kicker)}</div>` : ""}<h1>${esc(b.titulo)}</h1>${b.subtitulo ? `<p>${esc(b.subtitulo)}</p>` : ""}
        ${b.botao && b.acao ? `<button class="btn light fx" data-b="${i}">${esc(b.botao)}</button>` : ""}</div></div>`;
      }
      if (sl.banner) {
        const b = sl.banner, img = mobile && b.imagem_celular ? b.imagem_celular : b.imagem_url;
        return `<div class="slide banner ${on}" data-img="${esc(img)}"><div class="bgimg blur" style="background-image:url('${esc(img)}')"></div><div class="bgimg img" style="background-image:url('${esc(img)}')"></div>
        ${b.botao && b.acao ? `<div class="cap bcap"><button class="btn grad fx" data-b="${i}">${esc(b.botao)}</button></div>` : ""}</div>`;
      }
      return `<div class="slide ${on}"><div class="bgimg ${sl.it.fundo ? "" : "blur"}" style="background-image:url('${esc(fundoUrl(sl.it.fundo || sl.it.img))}')"></div>
        ${sl.it.fundo ? "" : `<img class="poster" src="${im(sl.it.img)}" alt="">`}
        <div class="cap"><div class="kicker">${sl.it.t === "series" ? "S\xE9rie" : "Filme"} \xB7 novidade</div><h1>${esc(sl.it.nome)}</h1>${sl.it.plot ? `<p>${esc(sl.it.plot)}</p>` : ""}
        <button class="btn grad fx" data-k="${esc(chaveItem(sl.it))}">${ic("play")} ${sl.it.t === "series" ? "Ver epis\xF3dios" : "Assistir"}</button></div></div>`;
    };
    el.innerHTML = slides.map((sl, i) => {
      const h = htmlSlide(sl, i);
      return i < 2 ? h : h.replace(/style="background-image:/g, 'data-bg="').replace(/<img class="poster" src=/g, '<img class="poster" data-src=');
    }).join("") + (slides.length > 1 ? `<button class="dots fx" id="heroDots" aria-label="Trocar destaque">${slides.map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</button>` : "");
    $$("#hero [data-k]").forEach((b) => b.onclick = () => abrirItem(itemPorChave(b.dataset.k)));
    $$("#hero [data-b]").forEach((b) => b.onclick = () => acaoBanner(slides[+b.dataset.b].banner));
    encaixarBanners();
    S.heroI = 0;
    if ($("#heroDots")) $("#heroDots").onclick = () => heroIr(1, false);
    if (slides.length > 1) S.heroT = setInterval(() => {
      if ($("#player").classList.contains("on")) return;
      if ($("#hero") && !$("#hero").contains(document.activeElement)) heroIr(1, false);
    }, S.tv ? 12e3 : 7e3);
  }
  function carregarSlide(s) {
    $$("[data-bg]", s).forEach((b) => {
      b.setAttribute("style", "background-image:" + b.dataset.bg);
      b.removeAttribute("data-bg");
    });
    $$("img[data-src]", s).forEach((b) => {
      b.src = b.dataset.src;
      b.removeAttribute("data-src");
    });
  }
  function encaixarBanners() {
    const hero = $("#hero");
    if (!hero) return;
    const bs = $$("#hero .slide.banner[data-img]");
    const medirTodos = () => bs.forEach((sl) => {
      if (!sl._wh) return;
      const box = hero.clientWidth / Math.max(1, hero.clientHeight);
      sl.classList.toggle("ajusta", Math.abs(sl._wh[0] / sl._wh[1] / box - 1) > 0.1);
    });
    bs.forEach((sl, i) => {
      const pronto = () => {
        if (i === 0 && !document.body.classList.contains("mobile")) {
          hero.style.aspectRatio = sl._wh[0] + "/" + sl._wh[1];
          hero.style.maxHeight = "calc(var(--vh,1vh)*62)";
        }
        medirTodos();
      };
      if (sl._wh) return pronto();
      const im2 = new Image();
      im2.onload = () => {
        sl._wh = [im2.naturalWidth, im2.naturalHeight];
        pronto();
      };
      im2.src = sl.dataset.img;
    });
  }
  addEventListener("resize", () => {
    clearTimeout(S.encT);
    S.encT = setTimeout(encaixarBanners, 200);
  });
  function heroIr(d, focar = true) {
    const n = (S.heroSlides || []).length;
    if (n < 2 || !$("#hero")) return;
    S.heroI = (S.heroI + d + n) % n;
    $$("#hero .slide").forEach((s, k) => {
      s.classList.toggle("on", k === S.heroI);
      if (k === S.heroI || k === (S.heroI + 1) % n) carregarSlide(s);
    });
    $$("#hero .dots i").forEach((x, k) => x.classList.toggle("on", k === S.heroI));
    if (focar) {
      const b = $("#hero .slide.on .fx") || $("#heroDots");
      b && b.focus({ preventScroll: true });
    }
  }
  const NOME_ADULTO = /(adult|xxx|porn|\+\s?18|18\s?\+|er[oó]tic)/i;
  function itemAdulto(t, it, naoSei = false) {
    if (!it) return false;
    if (it.adulto || (t === "live" ? ehAdulto(it.nome) : NOME_ADULTO.test(it.nome || ""))) return true;
    if (t && !S.data[t]) return naoSei;
    const base = t && S.data[t] && S.data[t].porId.get(String(it.id));
    if (base && base.adulto) return true;
    const cats = base && base.cats || it.cats || [], ad = S.catsAdultas && S.catsAdultas[t];
    return !!(ad && cats.some((c) => ad.has(c)));
  }
  function progAdulto(p) {
    const m = p && p.meta;
    if (!m) return false;
    if (m.adulto) return true;
    if (m.ok18) return false;
    if (m.t === "ep") return NOME_ADULTO.test(m.nome || "") || itemAdulto("series", m.serie, true);
    return itemAdulto(m.t === "vod" ? "vod" : m.t, { id: m.id, nome: m.nome }, true);
  }
  const tipoDe = (it) => it && (it.t === "series" ? "series" : it.t === "vod" ? "vod" : "live");
  const semAdulto = (lista) => lista.filter((i) => !itemAdulto(tipoDe(i), i, true));
  function listaContinuar() {
    return Object.entries(prog()).map(([chave, p]) => __spreadValues({ chave }, p)).filter((p) => p.meta && p.pos > 6e4 && (!p.dur || p.pos < p.dur * 0.94) && !progAdulto(p)).sort((a, b) => b.ts - a.ts).slice(0, 20);
  }
  function recomendados() {
    return lembrar("rec", calcRecomendados);
  }
  function calcRecomendados() {
    const sementes = [], vistos = /* @__PURE__ */ new Set();
    const add = (t, id, peso) => {
      if (!id || !S.data[t]) return;
      const it = S.data[t].porId.get(String(id));
      if (!it) return;
      vistos.add(t + ":" + it.id);
      sementes.push([it, peso]);
    };
    Object.values(prog()).sort((a, b) => (b.ts || 0) - (a.ts || 0)).slice(0, 30).forEach((p, i) => {
      const m = p.meta;
      if (!m) return;
      const peso = 3 - i * 0.06;
      if (m.t === "ep" && m.serie) add("series", m.serie.id, peso);
      else if (m.t === "vod") add("vod", m.id, peso);
    });
    recentes().filter((r) => r.t === "vod" || r.t === "series").slice(0, 30).forEach((r, i) => add(r.t, r.id, 2 - i * 0.04));
    favs().filter((r) => r.t === "vod" || r.t === "series").forEach((r) => add(r.t, r.id, 2.5));
    if (!sementes.length) return [];
    const pesoCat = /* @__PURE__ */ new Map();
    sementes.forEach(([it, peso]) => (it.cats || []).forEach((c) => {
      if (c !== "__sem") pesoCat.set(c, (pesoCat.get(c) || 0) + Math.max(0.3, peso));
    }));
    if (!pesoCat.size) return [];
    const cand = [];
    ["vod", "series"].forEach((t) => {
      var _a;
      return (((_a = S.data[t]) == null ? void 0 : _a.itens) || []).forEach((it) => {
        if (it.adulto || !it.img || vistos.has(t + ":" + it.id)) return;
        let sc = 0;
        for (const c of it.cats || []) sc += pesoCat.get(c) || 0;
        if (sc > 0) cand.push([it, sc + (it.nota || 0) / 4]);
      });
    });
    cand.sort((a, b) => b[1] - a[1]);
    const vistosNome = /* @__PURE__ */ new Set(), out = [];
    for (const [it] of cand) {
      const n = String(it.nome || "").toLowerCase();
      if (vistosNome.has(n)) continue;
      vistosNome.add(n);
      out.push(it);
      if (out.length >= 24) break;
    }
    return semAdulto(out);
  }
  function montarFileiras() {
    const el = $("#rows");
    if (!el) return;
    const leve = S.tv && WEB;
    const cont = listaContinuar();
    const vod = S.data.vod ? S.data.vod.novos.slice(0, 24) : null;
    const ser = S.data.series ? S.data.series.novos.slice(0, 24) : null;
    const fs = semAdulto(favs()).slice(0, 20);
    const recCanais = semAdulto(recentes().filter((r) => r.t === "live")).slice(0, 12);
    const top = S.data.vod ? S.data.vod.top || (S.data.vod.top = S.data.vod.itens.filter((i) => !i.adulto && i.nota >= 7 && i.img).sort((a, b) => b.nota - a.nota).slice(0, 24)) : [];
    const fileira = (titulo, itens, sub = "") => itens && itens.length ? `<section class="row"><h2>${titulo}${sub ? ` <small>${sub}</small>` : ""}</h2><div class="rail">${itens.map((i) => cartaoPoster(i)).join("")}</div></section>` : "";
    const carregando = (t) => `<section class="row"><h2>${t}</h2><div class="rail">${Array.from({ length: 8 }, () => '<div class="poster-card sk" style="height:300px"></div>').join("")}</div></section>`;
    el.innerHTML = (cont.length ? `<section class="row"><h2>Continuar assistindo</h2><div class="rail">${cont.map(cartaoLargo).join("")}</div></section>` : "") + fileira("Recomendados para voc\xEA", recomendados(), "pelo que voc\xEA assiste") + (recCanais.length ? `<section class="row"><h2>Canais que voc\xEA viu</h2><div class="rail">${recCanais.map((c) => `<button class="canal-card fx" data-live="${esc(c.id)}"><span class="cimg"><img loading="lazy" decoding="async" src="${im(c.img || "icon.png")}" onerror="this.onerror=null;this.src='icon.png'" alt=""></span><span class="cn">${esc(c.nome)}</span></button>`).join("")}</div></section>` : "") + (vod ? fileira("Filmes adicionados recentemente", vod) : leve ? "" : carregando("Filmes adicionados recentemente")) + (ser ? fileira("S\xE9ries com epis\xF3dios novos", ser) : leve ? "" : carregando("S\xE9ries com epis\xF3dios novos")) + fileira("Bem avaliados", top, "nota 7 ou mais") + fileira("Seus favoritos", fs);
    if (!el.innerHTML.trim()) el.innerHTML = `<section class="row"><h2>Comece por aqui</h2><div class="atalhos">${[["tv", "tv", "Ao vivo"], ["vod", "film", "Filmes"], ["series", "series", "S\xE9ries"]].map(([g, i, n]) => `<button class="atalho fx" data-go="${g}">${ic(i)}<span>${n}</span></button>`).join("")}</div></section>`;
    $$(".atalho", el).forEach((b) => b.onclick = () => ir(b.dataset.go, {}, true));
    ativarIcones(el);
    ligarCartoes(el, itemPorChave);
    $$("[data-live]", el).forEach((b) => b.onclick = () => {
      const c = recentes().find((r) => r.t === "live" && r.id === b.dataset.live);
      c && escolherQualidade(c);
    });
  }
  function telaCatalogo(v, params) {
    const tipo = S.view.view;
    const titulo = tipo === "vod" ? "Filmes" : "S\xE9ries";
    if (params.modo === "grade") return telaGradeCat(v, params, tipo, titulo);
    v.innerHTML = `<div class="cat-head"><h1>${titulo}</h1>${abasCat(tipo, false)}<span class="sp"></span></div>
    <div id="destCat"></div><div id="fileiras"><div class="loading"><span class="spin"></span> Carregando ${titulo.toLowerCase()}\u2026</div></div>`;
    ligarAbasCat(tipo);
    carregar(tipo).then((d) => {
      var _a;
      if (((_a = S.view) == null ? void 0 : _a.view) !== tipo || S.view.params !== params) return;
      desenharFileiras(d, tipo);
    }).catch((e) => {
      const f = $("#fileiras");
      if (f) f.innerHTML = `<div class="empty">N\xE3o foi poss\xEDvel carregar. ${esc(e.message)}<br><br><button class="btn sec fx" onclick="location.reload()">Tentar de novo</button></div>`;
    });
  }
  const POR_FILEIRA = 18;
  function itensPorCategoria(d) {
    if (d.porCat) return d.porCat;
    const m = /* @__PURE__ */ new Map();
    for (const it of d.itens) {
      if (it.adulto) continue;
      for (const c of it.cats) {
        let a = m.get(c);
        if (!a) m.set(c, a = []);
        if (a.length < POR_FILEIRA) a.push(it);
      }
    }
    return d.porCat = m;
  }
  function desenharFileiras(d, tipo) {
    const el = $("#fileiras");
    if (!el) return;
    const porCat = itensPorCategoria(d);
    const cats = d.cats.filter((c) => !c.adulto && !(S.kids && !c.kids) && (porCat.get(c.id) || []).length);
    const okKids = S.kids ? new Set(cats.map((c) => c.id)) : null;
    const novos = d.itens.filter((i) => !i.adulto && (!okKids || i.cats.some((c) => okKids.has(c)))).slice(0, POR_FILEIRA);
    const linhas = [{ id: "", nome: "Adicionados recentemente", itens: novos }, ...cats.map((c) => ({ id: c.id, nome: c.nome, itens: porCat.get(c.id) }))].filter((l) => l.itens.length);
    if (!linhas.length) {
      el.innerHTML = '<div class="empty">Nada por aqui ainda.</div>';
      return;
    }
    el.innerHTML = "";
    destaqueCat(novos.find((i) => i.img) || novos[0]);
    const achar = (k) => d.porId.get(k.split(":")[1]) || itemPorChave(k);
    let n = 0;
    const lote = () => {
      const parte = linhas.slice(n, n + 5);
      n += parte.length;
      el.insertAdjacentHTML("beforeend", parte.map((l) => `<section class="row"><h2><button class="pasta fx" data-cat="${esc(l.id)}">${esc(l.nome)} <span class="mais">Ver tudo \u203A</span></button></h2><div class="rail">${l.itens.map((i) => cartaoPoster(i)).join("")}</div></section>`).join(""));
      $$(".pasta:not([data-ok])", el).forEach((b) => {
        b.dataset.ok = 1;
        b.onclick = () => ir(tipo, { modo: "grade", cat: b.dataset.cat || null });
      });
      $$(".poster-card:not([data-ok])", el).forEach((b) => {
        b.dataset.ok = 1;
        b.onclick = () => abrirItem(achar(b.dataset.k));
      });
      ativarIcones(el);
      if (n < linhas.length) {
        const s = document.createElement("div");
        s.className = "sentinela";
        el.appendChild(s);
        obs.observe(s);
      }
    };
    const obs = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) {
        obs.unobserve(e.target);
        e.target.parentNode && e.target.parentNode.removeChild(e.target);
        lote();
      }
    }), { root: $("#view"), rootMargin: "700px" });
    lote();
    el.addEventListener("focusin", (e) => {
      const r = e.target.closest && e.target.closest(".row");
      if (!r || n >= linhas.length) return;
      const rows = el.querySelectorAll(".row");
      if (Array.prototype.indexOf.call(rows, r) < rows.length - 2) return;
      const sen = el.querySelector(".sentinela");
      if (sen) {
        obs.unobserve(sen);
        sen.parentNode.removeChild(sen);
      }
      lote();
    });
    setTimeout(() => focoInicial(), 30);
  }
  function abasCat(tipo, grade) {
    return `<div class="abas"><button class="aba fx ${grade ? "" : "on"}" id="abaInicio">${tipo === "vod" ? "In\xEDcio dos filmes" : "In\xEDcio das s\xE9ries"}</button><button class="aba fx ${grade ? "on" : ""}" id="abaTodas">Todas as categorias</button></div>`;
  }
  function ligarAbasCat(tipo) {
    $("#abaTodas").onclick = () => {
      if (!(S.view.params.modo === "grade" && !S.view.params.cat)) ir(tipo, { modo: "grade" });
    };
    $("#abaInicio").onclick = () => {
      if (S.view.params.modo !== "grade") return;
      const ant = S.stack[S.stack.length - 1];
      if (ant && ant.view === tipo && ant.params.modo !== "grade") voltar();
      else ir(tipo, {}, true);
    };
  }
  function destaqueCat(it) {
    const el = $("#destCat");
    if (!el || !it) return;
    const fav = () => favIds().has(chaveItem(it));
    el.innerHTML = `<div class="dest"><div class="slide on"><div class="bgimg ${it.fundo ? "" : "blur"}" style="background-image:url('${esc(fundoUrl(it.fundo || it.img))}')"></div>
    ${it.fundo ? "" : `<img class="poster" src="${im(it.img)}" alt="">`}
    <div class="cap"><div class="kicker">Em destaque</div><h1>${esc(it.nome)}</h1>
    <div class="dmeta">${[it.t === "series" ? "S\xE9rie" : "Filme", it.nota ? "\u2605 " + (+it.nota).toFixed(1).replace(".0", "").replace(".", ",") : ""].filter(Boolean).map(esc).join(" \xB7 ")}</div>
    <div class="d-btns"><button class="btn grad fx" id="destVer">${ic("play")} ${it.t === "series" ? "Ver epis\xF3dios" : "Assistir"}</button><button class="btn sec fx" id="destFav">${fav() ? "\u2605 Na minha lista" : "+ Minha lista"}</button></div></div></div></div>`;
    ativarIcones(el);
    $("#destVer").onclick = () => abrirItem(it);
    $("#destFav").onclick = () => {
      $("#destFav").textContent = alternarFav(it) ? "\u2605 Na minha lista" : "+ Minha lista";
    };
  }
  function telaGradeCat(v, params, tipo, titulo) {
    v.innerHTML = `<div class="cat-head"><h1>${titulo}</h1>${abasCat(tipo, true)}<span class="sp"></span>
    <select class="sel fx" id="ord"><option value="rec">Lan\xE7amentos primeiro</option><option value="az">Nome (A\u2013Z)</option><option value="nota">Mais bem avaliados</option></select></div>
    <div class="chips" id="chips"></div><div class="grid" id="grade"><div class="loading"><span class="spin"></span> Carregando ${titulo.toLowerCase()}\u2026</div></div>`;
    $("#ord").value = params.ord || "rec";
    ligarAbasCat(tipo);
    carregar(tipo).then((d) => {
      var _a;
      if (((_a = S.view) == null ? void 0 : _a.view) !== tipo || S.view.params !== params) return;
      const cats = d.cats.filter((c) => !(S.kids && !c.kids));
      $("#chips").innerHTML = `<button class="chip fx ${!params.cat ? "on" : ""}" data-c="">Todos <small>${d.qtdTodos}</small></button>` + cats.map((c) => `<button class="chip fx ${params.cat === c.id ? "on" : ""}" data-c="${esc(c.id)}">${c.adulto ? ic("lock") : ""}${esc(c.nome)}</button>`).join("");
      ativarIcones($("#chips"));
      $$("#chips .chip").forEach((b) => b.onclick = () => {
        const c = d.cats.find((x) => x.id === b.dataset.c);
        const abrir = () => {
          params.cat = b.dataset.c || null;
          $$("#chips .chip").forEach((x) => x.classList.toggle("on", x === b));
          desenharGrade(d, params);
        };
        if (c && c.adulto && !S.liberadoAdulto) pedirPin("Conte\xFAdo protegido", () => {
          S.liberadoAdulto = true;
          abrir();
        });
        else abrir();
      });
      const on = $("#chips .chip.on");
      if (on && on.scrollIntoView) on.scrollIntoView({ block: "nearest", inline: "center" });
      $("#ord").onchange = (e) => {
        params.ord = e.target.value;
        desenharGrade(d, params);
      };
      desenharGrade(d, params);
    }).catch((e) => {
      $("#grade").innerHTML = `<div class="empty">N\xE3o foi poss\xEDvel carregar. ${esc(e.message)}<br><br><button class="btn sec fx" onclick="location.reload()">Tentar de novo</button></div>`;
    });
  }
  function gostoPrimeiro(d, lista) {
    const u = store.get("uso", {});
    if (!Object.keys(u).length) return lista;
    const gostoCat = /* @__PURE__ */ new Map();
    const tipo = lista[0] && lista[0].t;
    for (const k of Object.keys(u)) {
      const i = k.indexOf(":"), t = k.slice(0, i), id = k.slice(i + 1);
      if (t !== tipo) continue;
      const it = d.porId && d.porId.get(id);
      if (!it) continue;
      const p = pontosUso(it);
      (it.cats || []).forEach((c) => gostoCat.set(c, (gostoCat.get(c) || 0) + p));
    }
    const pts = /* @__PURE__ */ new Map();
    lista.forEach((i) => {
      let p = pontosUso(i) * 3;
      for (const c of i.cats || []) p += (gostoCat.get(c) || 0) * 0.3;
      if (p > 0.05) pts.set(i, p + (i.nota || 0) / 20);
    });
    if (!pts.size) return lista;
    const frente = [...pts.keys()].sort((a, b) => pts.get(b) - pts.get(a)).slice(0, 40), fs = new Set(frente);
    return [...frente, ...lista.filter((i) => !fs.has(i))];
  }
  function desenharGrade(d, params) {
    let lista = params.cat ? d.itens.filter((i) => i.cats.includes(params.cat)) : d.itens.filter((i) => !i.adulto);
    const ord = params.ord || "rec";
    if (ord !== "rec") lista = [...lista].sort(ord === "az" ? (a, b) => a.nome.localeCompare(b.nome, "pt") : (a, b) => b.nota - a.nota);
    else lista = gostoPrimeiro(d, lista);
    gradeInfinita($("#grade"), lista, (i) => cartaoPoster(i));
  }
  function gradeInfinita(el, lista, tpl, lote = 60) {
    if (!lista.length) {
      el.innerHTML = '<div class="empty">Nada por aqui ainda.</div>';
      return;
    }
    el.innerHTML = "";
    let n = 0;
    const mapa = new Map(lista.map((i) => [chaveItem(i), i]));
    const mais = () => {
      const parte = lista.slice(n, n + lote);
      n += parte.length;
      el.insertAdjacentHTML("beforeend", parte.map(tpl).join(""));
      ativarIcones(el);
      $$(".poster-card:not([data-ok])", el).forEach((b) => {
        b.dataset.ok = 1;
        b.onclick = () => abrirItem(mapa.get(b.dataset.k));
      });
      if (n < lista.length) {
        const s = document.createElement("div");
        s.className = "sentinela";
        el.appendChild(s);
        obs.observe(s);
      }
    };
    const obs = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) {
        obs.unobserve(e.target);
        e.target.remove();
        mais();
      }
    }), { root: $("#view"), rootMargin: "800px" });
    mais();
  }
  function telaLive(v, params) {
    v.innerHTML = `<div class="cat-head"><h1>Ao vivo</h1><span class="sp"></span>${botaoModoTv()}</div><div class="chips mob-only" id="lChips"></div><div class="live"><div class="col cats" id="lCats"><div class="loading"><span class="spin"></span></div></div>
    <div class="col" id="lList"><div class="loading"><span class="spin"></span> Carregando canais\u2026</div></div><div class="col info" id="lInfo"></div></div>`;
    if (!document.body.classList.contains("mobile")) $("#lChips").remove();
    ligarModoTv();
    carregar("live").then((d) => {
      var _a;
      if (((_a = S.view) == null ? void 0 : _a.view) !== "live") return;
      const cats = [{ id: "", nome: "Todos os canais", n: d.qtdTodos }, ...d.cats.map((c) => __spreadProps(__spreadValues({}, c), { n: d.qtd.get(c.id) || 0 }))];
      const html = cats.map((c) => `<button class="lcat fx ${(params.cat || "") === c.id ? "on" : ""}" data-c="${esc(c.id)}"><span>${c.adulto ? `<span class="lock">${ic("lock")}</span> ` : ""}${esc(c.nome)}</span><small>${c.n}</small></button>`).join("");
      $("#lCats").innerHTML = html;
      if ($("#lChips")) $("#lChips").innerHTML = cats.map((c) => `<button class="chip fx ${(params.cat || "") === c.id ? "on" : ""}" data-c="${esc(c.id)}">${c.adulto ? ic("lock") : ""}${esc(c.nome)}</button>`).join("");
      ativarIcones(v);
      $$("[data-c]", v).forEach((b) => b.onclick = () => {
        const c = d.cats.find((x) => x.id === b.dataset.c);
        const abrir = () => {
          params.cat = b.dataset.c;
          $$("[data-c]", v).forEach((x) => x.classList.toggle("on", x.dataset.c === params.cat));
          listaCanais(d, params);
        };
        if (c && c.adulto && !S.liberadoAdulto) pedirPin("Conte\xFAdo protegido", () => {
          S.liberadoAdulto = true;
          abrir();
        });
        else abrir();
      });
      listaCanais(d, params);
    }).catch((e) => {
      $("#lList").innerHTML = `<div class="empty">N\xE3o foi poss\xEDvel carregar os canais. ${esc(e.message)}</div>`;
      $("#lCats").innerHTML = "";
    });
  }
  function listaCanais(d, params) {
    const lista = params.cat ? d.itens.filter((i) => i.cats.includes(params.cat)) : d.itens.filter((i) => !i.adulto);
    const el = $("#lList");
    el.innerHTML = "";
    if (!lista.length) {
      el.innerHTML = '<div class="empty">Nenhum canal nesta categoria.</div>';
      return;
    }
    let n = 0;
    const tpl = (c) => `<button class="ch fx" data-id="${esc(c.id)}"><img loading="lazy" decoding="async" src="${im(c.img)}" onerror="this.onerror=null;this.src='icon.png';this.classList.add('ph')" alt="">
    <div><div class="nm">${esc(c.nome)}</div><div class="qs">${c.vars.map((x) => `<span class="q ${x.q.startsWith("4K") ? "k4" : x.q.startsWith("FHD") ? "fhd" : ""}">${esc(x.q)}</span>`).join("")}</div></div></button>`;
    const mais = () => {
      const parte = lista.slice(n, n + 80);
      n += parte.length;
      el.insertAdjacentHTML("beforeend", parte.map(tpl).join(""));
      $$(".ch:not([data-ok])", el).forEach((b) => {
        b.dataset.ok = 1;
        const c = d.porId.get(b.dataset.id);
        b.onclick = () => document.body.classList.contains("mobile") || c.vars.length > 1 && !S.tv ? escolherQualidade(c) : S.tv ? b.classList.contains("on") ? escolherQualidade(c) : infoCanal(c, b) : escolherQualidade(c);
        if (S.tv) b.addEventListener("focus", () => infoCanal(c, b));
      });
      if (n < lista.length) {
        const s = document.createElement("div");
        el.appendChild(s);
        const o = new IntersectionObserver((es) => {
          if (es[0].isIntersecting) {
            o.disconnect();
            s.remove();
            mais();
          }
        }, { root: el, rootMargin: "600px" });
        o.observe(s);
      }
    };
    mais();
    if (!document.body.classList.contains("mobile")) infoCanal(lista[0], null);
  }
  let epgT = null;
  function infoCanal(c, btn) {
    $$("#lList .ch.on").forEach((x) => x.classList.remove("on"));
    btn && btn.classList.add("on");
    const el = $("#lInfo");
    if (!el) return;
    el.innerHTML = `<div class="info-logo">${c.img ? `<img src="${im(c.img)}" alt="">` : ic("tv")}</div><h2>${esc(c.nome)}</h2>
    <p class="mut">Escolha a qualidade para assistir</p>
    <div class="qbtns">${c.vars.map((x) => `<button class="qbtn fx" data-s="${esc(x.id)}"><span>${ic("play")} Assistir</span><span class="q ${x.q.startsWith("4K") ? "k4" : x.q.startsWith("FHD") ? "fhd" : ""}">${esc(x.q)}</span></button>`).join("")}</div>
    <button class="btn sec sm fx" id="lFav">${favIds().has(chaveItem(c)) ? "\u2605 Nos favoritos" : "\u2606 Favoritar canal"}</button>
    <div class="epg" id="epg"></div>`;
    ativarIcones(el);
    $$(".qbtn", el).forEach((b) => b.onclick = () => {
      S.voltarPara = () => {
        if (document.body.contains(b)) b.focus();
      };
      tocarCanal(c, b.dataset.s);
    });
    $("#lFav").onclick = () => {
      $("#lFav").textContent = alternarFav(c) ? "\u2605 Nos favoritos" : "\u2606 Favoritar canal";
    };
    clearTimeout(epgT);
    epgT = setTimeout(async () => {
      try {
        const r = await xt("get_short_epg", { stream_id: c.vars[0].id, limit: 4 });
        const l = (r.epg_listings || []).slice(0, 4);
        if (!l.length || !$("#epg")) return;
        const dec = (s) => {
          try {
            return decodeURIComponent(escape(atob(s)));
          } catch (e) {
            return s;
          }
        };
        const hora = (t) => new Date(+t * 1e3).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
        $("#epg").innerHTML = '<h3 style="margin:18px 0 6px">Programa\xE7\xE3o</h3>' + l.map((p, i) => `<div><small>${i ? "" : "AGORA \xB7 "}${hora(p.start_timestamp)} \u2013 ${hora(p.stop_timestamp)}</small><b>${esc(dec(p.title))}</b></div>`).join("");
      } catch (e) {
      }
    }, 350);
  }
  function escolherQualidade(c) {
    const regs = c.regioes || [];
    if (!(WEB && podeEnviarTv())) return tocarCanal(c, varPreferida(c).id);
    modal(`<h3>${esc(c.nome)}</h3><p>Escolha a qualidade:</p><div class="qbtns">${c.vars.map((x) => `<button class="qbtn fx" data-s="${esc(x.id)}"><span>${ic("play")} Assistir</span><span class="q">${esc(x.q)}</span></button>`).join("")}</div>
    ${regs.length ? `<p style="margin-top:14px">Outras regi\xF5es:</p><div class="ufs">${regs.map((r, i) => `<button class="chip fx" data-r="${i}" title="${esc(r.nome)}">${esc(r.uf || r.nome.replace(/^(GLOBO|SBT|RECORD|BAND|REDE ?TV)\s*/i, "").slice(0, 14) || "Nacional")}</button>`).join("")}</div>` : ""}
    <div class="m-btns">${podeEnviarTv() ? `<button class="btn sec fx" id="mTvC">${ic("cast")} Na TV</button>` : ""}<button class="btn sec fx" id="mFav">${favIds().has(chaveItem(c)) ? "\u2605 Favorito" : "\u2606 Favoritar"}</button><button class="btn sec fx" id="mX">Fechar</button></div>`, ".qbtn");
    if ($("#mTvC")) $("#mTvC").onclick = () => enviarParaTv({ t: "live", id: c.vars[0].id, nome: c.nome });
    $$("#modal .qbtn").forEach((b) => b.onclick = () => {
      fecharModal();
      S.voltarPara = () => escolherQualidade(c);
      tocarCanal(c, b.dataset.s);
    });
    $$("#modal .ufs .chip").forEach((b) => b.onclick = () => {
      const r = regs[+b.dataset.r];
      fecharModal();
      S.voltarPara = () => escolherQualidade(c);
      tocarCanal(r, r.vars[0].id);
    });
    $("#mX").onclick = fecharModal;
    $("#mFav").onclick = () => {
      $("#mFav").textContent = alternarFav(c) ? "\u2605 Favorito" : "\u2606 Favoritar";
    };
  }
  const varPreferida = (c) => {
    const q = store.get("qualPref", "");
    return q && c.vars.find((v) => v.q === q) || c.vars[0];
  };
  function rotQual() {
    const a = S.canalAtual, b = $("#pQual"), r = $("#pReg");
    if (b) {
      b.textContent = a ? "\u2699 " + (a.c.vars.find((v) => v.id === a.sid) || a.c.vars[0]).q : "\u2699 Qualidade";
      b.style.display = a && a.c.vars.length > 1 ? "" : "none";
    }
    if (r) {
      const base = a && (a.base || a.c);
      r.style.display = base && base.regioes && base.regioes.length ? "" : "none";
      if (a) r.textContent = "\u{1F4CD} " + (a.c.uf || "Regi\xE3o");
    }
  }
  window.__qualidade = () => {
    const a = S.canalAtual;
    if (!a) return;
    if (a.c.vars.length < 2) return toast("Este canal tem s\xF3 uma qualidade", 1800);
    const i = a.c.vars.findIndex((v) => v.id === a.sid), nv = a.c.vars[(i + 1) % a.c.vars.length];
    store.set("qualPref", nv.q);
    a.sid = nv.id;
    const url = urlStream("live", nv.id), tit = `${a.c.nome} \xB7 ${nv.q}`;
    if (N && N.trocar) N.trocar(url, tit);
    else tocar(url, tit, true, null, 0);
    toast("Qualidade: " + nv.q, 1800);
    rotQual();
  };
  window.__regiao = () => {
    const a = S.canalAtual;
    if (!a) return;
    const base = a.base || a.c, regs = [base, ...base.regioes || []];
    if (regs.length < 2) return toast("Este canal n\xE3o tem outras regi\xF5es", 1800);
    const c = regs[(regs.indexOf(a.c) + 1) % regs.length], v = varPreferida(c);
    S.canalAtual = { c, sid: v.id, base };
    const url = urlStream("live", v.id), tit = `${c.nome} \xB7 ${v.q}`;
    if (N && N.trocar) N.trocar(url, tit);
    else tocar(url, tit, true, null, 0);
    toast((c.uf ? c.uf + " \xB7 " : "") + c.nome, 1800);
    rotQual();
  };
  function tocarCanal(c, sid) {
    addRecente(c);
    if (!sid || !c.vars.some((v2) => v2.id === sid)) sid = varPreferida(c).id;
    S.canalAtual = { c, sid, base: c.regioes && c.regioes.length ? c : null };
    const atual = S.tvLista && S.tvLista.includes(c) ? S.tvLista : null;
    const lista = atual || S.data.live && (S.data.live.tv || S.data.live.itens) || [];
    const i = lista.findIndex((x) => x.id === c.id || x.vars && x.vars.some((v2) => v2.id === sid));
    S.zap = { lista, i: i < 0 ? 0 : i };
    const v = c.vars.find((x) => x.id === sid) || c.vars[0];
    tocar(urlStream("live", sid), `${c.nome} \xB7 ${v.q}`, true, null, 0);
    setTimeout(rotQual, 60);
  }
  const GRUPOS_TV = [
    ["abertos", "TV aberta", /\b(GLOBO(?!\s*NEWS|PLAY)|SBT|RECORD(?!\s*NEWS)|BAND(?!\s*(NEWS|SPORTS?))|REDE ?TV|CULTURA|TV BRASIL|GAZETA|APARECIDA|CANCAO NOVA|REDE VIDA|RIT\b|TV CAMARA|TV SENADO|TV JUSTICA|NOVO TEMPO|EPTV|RBS|TV TEM|INTER ?TV|NSC|TV ANHANGUERA|TV BAHIA|TV VANGUARDA|ABERTO)/],
    ["esportes", "Esportes", /(PREMIERE|PARAMOUNT|PRIME ?VIDEO|AMAZON(?!ICA)|HBO ?MAX|\bMAX\s*\d|DISNEY ?(\+|PLUS)|STAR ?(\+|PLUS)|DAZN|CAZE|UFC|FIGHT ?PASS|PPV|NBA ?LEAGUE|NBA\s*\d|SPORTYNET|NSPORTS|RED ?BULL|NFL ?(PASS|GAME)|ELEVEN|ONE ?FOOTBALL|GOAT|GLOBOPLAY|YOUTUBE|EVENTO|STREAMING|APP\b|APLICATIVO|BRASILEIRAO|PAULISTAO|CHAMPIONS|LIBERTADORES|COPA DO BRASIL)/],
    ["esportes_tv", "Esportes na TV", /(ESPN|SPORTV|SPORT ?TV|BAND ?SPORTS?|COMBATE|TNT ?SPORTS?|XSPORTS?|SPORTS?|FUTEBOL|ESPORTE|FIGHT|NBA|NFL)/],
    ["noticias", "Not\xEDcias", /(NEWS|CNN|JOVEM PAN|NOTICIA|JORNAL)/],
    ["infantil", "Infantil", /(KIDS|INFANTIL|DESENHO|CARTOON|GLOOB|NICK|DISNEY|BOOMERANG|BABY|TOONCAST|ZOOMOO|TV RA ?TIM ?BUM|JUNIOR|JR\b)/],
    ["filmes", "Filmes e s\xE9ries", /(TELECINE|HBO|\bMAX\b|TNT|SPACE|AXN|SONY|WARNER|UNIVERSAL|MEGAPIX|PARAMOUNT|STAR ?CHANNEL|\bFX\b|CINEMAX|\bAMC\b|A ?& ?E|TCM|CANAL BRASIL|FILME|CINE|SERIE|STUDIO|PRIME BOX|MOVIE)/],
    ["docs", "Document\xE1rios", /(DISCOVERY|NAT ?GEO|NATIONAL GEOGRAPHIC|HISTORY|ANIMAL PLANET|\bH2\b|SCIENCE|DOCUMENT|SMITHSONIAN|CURTA)/],
    ["variedades", "Variedades", /(GNT|MULTISHOW|VIVA|TLC|HGTV|\bE!|FOOD|LIFETIME|\bOFF\b|\bBIS\b|MTV|COMEDY|WOOHOO|ARTE ?1|MUSIC|MUSICA|FASHION|TRAVEL|RECORD NEWS)/]
  ];
  const UFS = ["AC", "AL", "AM", "AP", "BA", "CE", "DF", "ES", "GO", "MA", "MG", "MS", "MT", "PA", "PB", "PE", "PI", "PR", "RJ", "RN", "RO", "RR", "RS", "SC", "SE", "SP", "TO"];
  const FUSO_UF = { "America/Recife": "PE", "America/Fortaleza": "CE", "America/Bahia": "BA", "America/Maceio": "AL", "America/Belem": "PA", "America/Manaus": "AM", "America/Cuiaba": "MT", "America/Campo_Grande": "MS", "America/Porto_Velho": "RO", "America/Boa_Vista": "RR", "America/Rio_Branco": "AC", "America/Araguaina": "TO", "America/Santarem": "PA" };
  function escolherUf(depois) {
    modal(`<h3>\u{1F4CD} Qual \xE9 o seu estado?</h3><p class="mut">Assim a TV mostra a Globo, SBT, Record e Band da sua regi\xE3o, e os canais locais na aba "Minha regi\xE3o". D\xE1 para trocar depois na aba TV.</p><div class="ufs">${UFS.map((u) => `<button class="chip fx ${u === ufCliente() ? "on" : ""}" data-u="${u}">${u}</button>`).join("")}</div>`, ".ufs .on");
    $$(".ufs .chip").forEach((b) => b.onclick = () => {
      store.set("uf", b.dataset.u);
      fecharModal();
      toast(`Regi\xE3o: ${b.dataset.u}`);
      depois && depois();
    });
  }
  function ufCliente() {
    return store.get("uf", "") || FUSO_UF[Intl.DateTimeFormat().resolvedOptions().timeZone] || "SP";
  }
  const UF_PISTAS = [
    ["SP", /\b(SP|SAO PAULO|CAMPINAS|EPTV|TV TEM|VANGUARDA|RIBEIRAO|SANTOS|TRIBUNA|PRUDENTE)\b/],
    ["RJ", /\b(RJ|RIO(?! GRANDE))\b/],
    ["MG", /\b(MG|MINAS|BH|BELO HORIZONTE|INTEGRACAO|ALTEROSA)\b/],
    ["RS", /\b(RS|RBS|PORTO ALEGRE|GAUCHA|RIO GRANDE DO SUL)\b/],
    ["PR", /\b(PR|RPC|CURITIBA|PARANA)\b/],
    ["SC", /\b(SC|NSC|FLORIANOPOLIS|CATARINA)\b/],
    ["BA", /\b(BA|BAHIA|SALVADOR|ITAPOAN|ARATU)\b/],
    ["PE", /\b(PE|RECIFE|NORDESTE|PERNAMBUCO|JORNAL DO COMMERCIO|TRIBUNA PE)\b/],
    ["CE", /\b(CE|CEARA|FORTALEZA|VERDES MARES|JANGADEIRO)\b/],
    ["RN", /\b(RN|NATAL|CABUGI|PONTA NEGRA|TROPICAL|RIO GRANDE DO NORTE)\b/],
    ["PB", /\b(PB|PARAIBA|JOAO PESSOA|CABO BRANCO|TAMBAU)\b/],
    ["AL", /\b(AL|ALAGOAS|MACEIO|PAJUCARA)\b/],
    ["SE", /\b(SE|SERGIPE|ARACAJU|ATALAIA)\b/],
    ["PI", /\b(PI|PIAUI|TERESINA|CLUBE)\b/],
    ["MA", /\b(MA|MARANHAO|SAO LUIS|MIRANTE|DIFUSORA)\b/],
    ["PA", /\b(PA|PARA|BELEM|LIBERAL)\b/],
    ["AM", /\b(AM|AMAZONAS|MANAUS|AMAZONICA|A CRITICA)\b/],
    ["GO", /\b(GO|GOIAS|GOIANIA|ANHANGUERA)\b/],
    ["DF", /\b(DF|BRASILIA)\b/],
    ["ES", /\b(ES|ESPIRITO SANTO|VITORIA)\b/],
    ["MT", /\b(MT|MATO GROSSO|CUIABA|CENTRO AMERICA)\b/],
    ["MS", /\b(MS|CAMPO GRANDE|MORENA)\b/],
    ["TO", /\b(TO|TOCANTINS|PALMAS)\b/],
    ["RO", /\b(RO|RONDONIA|PORTO VELHO)\b/],
    ["AC", /\b(AC|ACRE|RIO BRANCO)\b/],
    ["AP", /\b(AP|AMAPA|MACAPA)\b/],
    ["RR", /\b(RR|RORAIMA|BOA VISTA)\b/]
  ];
  const ufDoCanal = (k) => {
    for (const [uf, re] of UF_PISTAS) if (re.test(k)) return uf;
    return "";
  };
  const REDES = [["GLOBO", /(GLOBO(?!\s*(NEWS|PLAY|NEWS))|\b(EPTV|RBS|NSC|RPC|TV TEM|VANGUARDA|TV BAHIA|ANHANGUERA|INTER ?TV|MIRANTE|CABO BRANCO|LIBERAL|AMAZONICA|VERDES MARES|INTEGRACAO|CENTRO AMERICA|TV MORENA|TV TRIBUNA)\b)/], ["SBT", /\bSBT/], ["RECORD", /RECORD(?!\s*NEWS)/], ["BAND", /\bBAND(?!\s*(NEWS|SPORTS?|NEWS))/], ["REDETV", /\bREDE ?TV/]];
  const redeDo = (k) => {
    for (const [r, re] of REDES) if (re.test(k)) return r;
    return "";
  };
  const ORDEM_ABERTOS = ["GLOBO", "SBT", "RECORD", "BAND", "REDE TV", "REDETV", "CULTURA", "TV BRASIL", "GAZETA"];
  const semAcento = (t) => String(t || "").normalize("NFD").replace(/[̀-ͯ]/g, "");
  function chaveTv(nome) {
    return semAcento(nome).toUpperCase().replace(/^\s*[\[(|]?\s*(BR|PT|BRA|BRASIL|BRAZIL)\s*[\])|:\-]+\s*/, "").replace(/[^\w&!+ ]+/g, " ").replace(/\b(ALT|ALTERNATIVO|BACKUP|OPCAO|OP|HDR|60 ?FPS|FPS|24H|24 HORAS|AO VIVO|CANAL)\b/g, " ").replace(/\bSAO PAULO\b/g, "SP").replace(/\bRIO DE JANEIRO\b/g, "RJ").replace(/\bMINAS GERAIS\b/g, "MG").replace(/\bTV\s+/g, "TV ").replace(/\s+/g, " ").trim().replace(/^(AC|AL|AM|AP|BA|CE|DF|ES|GO|MA|MG|MS|MT|PA|PB|PE|PI|PR|RJ|RN|RO|RR|RS|SC|SE|SP|TO) (?=TV |EPTV|INTER ?TV|RBS|NSC|RPC|REDE AMAZONICA)/, "").replace(/^TV GLOBO\b/, "GLOBO");
  }
  const ufPrefixo = (n) => {
    const m = semAcento(n).toUpperCase().match(/^\s*(AC|AL|AM|AP|BA|CE|DF|ES|GO|MA|MG|MS|MT|PA|PB|PE|PI|PR|RJ|RN|RO|RR|RS|SC|SE|SP|TO)\s+(TV|EPTV|INTER ?TV|RBS|NSC|RPC|REDE)\b/);
    return m ? m[1] : "";
  };
  function grupoTv(chave, catNomes) {
    for (const [id, , re] of GRUPOS_TV) if (re.test(chave)) return id;
    const cat = semAcento(catNomes).toUpperCase();
    for (const [id, , re] of GRUPOS_TV) if (re.test(cat)) return id;
    return "outros";
  }
  function canaisTv(d) {
    if (d.tv && d.tvUf === ufCliente()) return d.tv;
    const nomeCat = new Map(d.cats.map((c) => [c.id, c.nome]));
    const mapa = /* @__PURE__ */ new Map();
    for (const c of d.itens) {
      if (c.adulto || ehAdulto(c.nome)) continue;
      const k = chaveTv(c.nome);
      if (!k) continue;
      const catTxt = c.cats.map((i) => nomeCat.get(i) || "").join(" ");
      if (!mapa.has(k)) mapa.set(k, __spreadProps(__spreadValues({}, c), { nome: c.nome, vars: [], k, catTxt: semAcento(catTxt).toUpperCase(), ufP: ufPrefixo(c.nome), grupo: h24(c.nome) || h24(catTxt) ? "24h" : grupoTv(k, catTxt) }));
      const g = mapa.get(k);
      if (!g.img && c.img) g.img = c.img;
      if (c.nome.length < g.nome.length) g.nome = c.nome;
      for (const v of c.vars) if (!g.vars.some((x) => x.id === v.id)) g.vars.push(v);
    }
    const lista = [...mapa.values()];
    lista.forEach((g) => {
      g.vars.sort((a, b) => a.ordem - b.ordem);
      g.id = g.vars[0].id;
    });
    const uf = ufCliente(), melhor = /* @__PURE__ */ new Map();
    const nota = (g) => (g.uf === uf ? 0 : g.uf === "" ? 1 : g.uf === "SP" ? 2 : 3) + (g.k.replace(/ /g, "").startsWith(g.rede) ? 0 : 0.5) + (/CAPITA|ABERTO/.test(g.catTxt || "") ? 0 : 0.2);
    for (const g of lista) {
      if (g.grupo !== "abertos") continue;
      g.rede = redeDo(g.k) || (/\bGLOBO\b(?! NEWS)/.test(g.catTxt || "") ? "GLOBO" : redeDo(g.catTxt || ""));
      g.uf = g.ufP || ufDoCanal(g.k.replace(/^(REDE\s*)?(GLOBO|SBT|RECORD\s*TV|RECORDTV|RECORD|BAND|REDE ?TV)\s*(TV\s*)?/, ""));
      if (!g.rede) continue;
      const atual = melhor.get(g.rede);
      if (!atual || nota(g) < nota(atual)) melhor.set(g.rede, g);
    }
    for (const g of lista) if (g.rede && melhor.get(g.rede) !== g) g.grupo = "regionais";
    for (const [rede, g] of melhor) g.regioes = lista.filter((x) => x.rede === rede && x !== g).sort((a, b) => (a.uf || "ZZ").localeCompare(b.uf || "ZZ"));
    for (const g of lista) {
      if (g.uf === void 0) g.uf = "";
      g.local = (g.grupo === "abertos" || g.grupo === "regionais") && g.uf === uf;
    }
    d.tvUf = uf;
    lista.sort((a, b) => a.k.localeCompare(b.k, "pt-BR", { numeric: true }));
    return d.tv = lista;
  }
  const PASTAS_TV = [["abertos", "TV aberta"], ["fechada", "TV fechada"], ["jogos", "Jogos"], ["noticias", "Not\xEDcias"], ["filmes", "Filmes"], ["24h", "24 horas"], ["adultos", "Adultos"]];
  function pastaTv(c) {
    const g = c.grupo;
    if (g === "abertos") return "abertos";
    if (g === "regionais") return "";
    if (g === "24h") return "24h";
    if (g === "esportes" || g === "esportes_tv") return "jogos";
    if (g === "noticias") return "noticias";
    if (g === "filmes") return "filmes";
    return "fechada";
  }
  const adultosTv = (d) => d.tvAdultos || (d.tvAdultos = d.itens.filter((c) => c.adulto || ehAdulto(c.nome)));
  function gruposTv(todos) {
    return PASTAS_TV.map(([id, nome]) => ({ id, nome, lista: filtroTv(todos, id) })).filter((g) => g.lista.length);
  }
  const numCanal = (i) => String(i + 1).padStart(2, "0");
  function telaTvGuia(v, params) {
    v.innerHTML = `<div class="cat-head gu-head"><span class="sp"></span>${botaoModoTv()}</div><div class="gu"><div class="gu-col gu-pastas" id="guP"><div class="loading"><span class="spin"></span></div></div>
    <div class="gu-col gu-canais" id="guC"></div><div class="gu-prev" id="guV"></div></div>`;
    carregar("live").then((d) => {
      var _a;
      if (((_a = S.view) == null ? void 0 : _a.view) !== "tv") return;
      let todos = moCache.get("tv:" + d.itens.length);
      if (!todos) {
        todos = canaisTv(d);
        moCache.set("tv:" + d.itens.length, todos);
      }
      S.tvAdultos = adultosTv(d);
      const porChave = new Map(todos.map((c) => [c.k, c])), vistos = [], ja = /* @__PURE__ */ new Set();
      for (const r of semAdulto(recentes().filter((r2) => r2.t === "live"))) {
        const c = porChave.get(chaveTv(r.nome || ""));
        if (c && !ja.has(c.k)) {
          ja.add(c.k);
          vistos.push(c);
        }
      }
      const pastas = [
        ...vistos.length ? [{ id: "vistos", nome: "\u2B50 Mais assistidos", lista: maisVistosPrimeiro(vistos).slice(0, 30) }] : [],
        ...gruposTv(todos).map((l) => l.id === "adultos" ? l : __spreadProps(__spreadValues({}, l), { lista: maisVistosPrimeiro(l.lista) }))
      ];
      const ini = pastas.find((p) => p.id === params.g) || pastas[0];
      $("#guP").innerHTML = pastas.map((p, i) => `<button class="gu-p fx ${p === ini ? "on" : ""}" data-i="${i}">${p.id === "adultos" ? "\u{1F512} " : ""}${esc(p.nome)}<small>${p.lista.length}</small></button>`).join("");
      const prev = (c) => {
        $("#guV").innerHTML = `<div class="gu-logo"><img src="${im(c.img || "icon.png")}" onerror="this.onerror=null;this.src='icon.png'" alt=""></div>
        <div class="gu-ao">\u25CF AO VIVO</div><h2>${esc(c.nome)}</h2>
        <p class="mut">${(c.vars || []).map((x) => esc(x.q)).join(" \xB7 ")}${c.regioes && c.regioes.length ? " \xB7 outras regi\xF5es" : ""}</p>
        <p class="gu-ok">Aperte <b>OK</b> para assistir \xB7 <b>CH+ / CH\u2212</b> troca de canal</p>`;
      };
      const abrirPasta = (p, foco) => {
        $$("#guP .gu-p").forEach((b) => b.classList.toggle("on", +b.dataset.i === pastas.indexOf(p)));
        if (p.id === "adultos") {
          $("#guC").innerHTML = `<button class="gu-c fx" id="guAd">\u{1F512} Abrir com PIN (${p.lista.length})</button>`;
          $("#guAd").onclick = () => abrirPastaTv("adultos");
          $("#guV").innerHTML = "";
          return;
        }
        const box = $("#guC");
        box.scrollTop = 0;
        box.innerHTML = p.lista.map((c, i) => `<button class="gu-c fx" data-i="${i}"><span class="gu-n">${numCanal(i)}</span><img loading="lazy" src="${im(c.img || "icon.png")}" onerror="this.onerror=null;this.src='icon.png'" alt=""><span class="gu-nm">${esc(c.nome)}</span></button>`).join("");
        $$(".gu-c", box).forEach((b) => {
          const c = p.lista[+b.dataset.i];
          b.onclick = () => {
            S.tvLista = p.lista;
            c.regioes && c.regioes.length || WEB && podeEnviarTv() ? escolherQualidade(c) : tocarCanal(c);
          };
          b.addEventListener("focus", () => prev(c));
        });
        if (p.lista[0]) prev(p.lista[0]);
        if (foco) {
          const f = $(".gu-c", box);
          f && f.focus();
        }
      };
      $$("#guP .gu-p").forEach((b) => {
        const p = pastas[+b.dataset.i];
        b.onclick = () => abrirPasta(p, true);
        b.addEventListener("focus", () => {
          if (!b.classList.contains("on")) abrirPasta(p, false);
        });
      });
      abrirPasta(ini, false);
      setTimeout(() => {
        const f = $("#guC .gu-c");
        if (f && S.tv) f.focus();
      }, 80);
    });
  }
  const MODOS_TV = [["pastas", "Pastas", "TV aberta, TV fechada, Jogos, Not\xEDcias\u2026"], ["categorias", "Categorias do servidor", "as pastas do jeito que v\xEAm do servidor"], ["todos", "Todos os canais", "a lista inteira, numerada, com filtros"]];
  const nomeModoTv = () => (MODOS_TV.find((m) => m[0] === store.get("modoTv", "pastas")) || MODOS_TV[0])[1];
  const botaoModoTv = () => `<button class="btn sec sm fx" id="tvModo">\u2630 ${esc(nomeModoTv())}</button>`;
  function ligarModoTv() {
    const b = $("#tvModo");
    if (b) b.onclick = escolherModoTv;
  }
  function escolherModoTv() {
    const at = store.get("modoTv", "");
    let fixo = store.get("modoTvFixo", true);
    modal(`<h3>Como voc\xEA quer ver os canais?</h3><p>Escolha o jeito que fica mais f\xE1cil para voc\xEA.</p>
    <div class="modo-tv">${MODOS_TV.map(([id, n, d]) => `<button class="btn ${at === id ? "grad" : "sec"} fx" data-m="${id}"><b>${esc(n)}</b><small>${esc(d)}</small></button>`).join("")}</div>
    <button class="btn sec fx modo-fixo" id="mtFixo">${fixo ? "\u{1F4CC} Deixar fixo: SIM" : "\u{1F4CC} Deixar fixo: N\xC3O (pergunta toda vez)"}</button>
    <p class="mut" style="font-size:13px">Fica guardado neste perfil. Para trocar depois, use o bot\xE3o \u2630 no alto do Ao vivo.</p>`, at ? `.modo-tv [data-m="${at}"]` : ".modo-tv .fx");
    $("#mtFixo").onclick = () => {
      fixo = !fixo;
      store.set("modoTvFixo", fixo);
      $("#mtFixo").textContent = fixo ? "\u{1F4CC} Deixar fixo: SIM" : "\u{1F4CC} Deixar fixo: N\xC3O (pergunta toda vez)";
    };
    $$(".modo-tv [data-m]").forEach((b) => b.onclick = () => {
      store.set("modoTv", b.dataset.m);
      S.modoTvEscolhido = true;
      fecharModal();
      toast("Canais: " + nomeModoTv() + (fixo ? " \xB7 fixo" : ""), 1800);
      ir("tv");
    });
  }
  function telaTv(v, params) {
    if (params.modo === "grade") return telaTvGrade(v, params);
    if (!params.modo) {
      if (!store.get("modoTv", "") || !store.get("modoTvFixo", true) && !S.modoTvEscolhido) {
        S.modoTvEscolhido = true;
        setTimeout(escolherModoTv, 400);
      }
      const m = store.get("modoTv", "pastas");
      if (m === "todos") {
        params.modo = "grade";
        params.g = "";
        return telaTvGrade(v, params);
      }
      if (m === "categorias") {
        S.view = { view: "live", params };
        return telaLive(v, params);
      }
    }
    if (document.body.classList.contains("momentos") && !document.body.classList.contains("mobile")) return telaTvGuia(v, params);
    v.innerHTML = `<div class="cat-head"><h1>Ao vivo</h1><span class="mut tv-sub" id="tvN"></span><span class="sp"></span>
    <button class="btn sec sm fx" id="tvUf">\u{1F4CD} ${ufCliente()}</button>${botaoModoTv()}</div>
    <div id="tvDest"></div><div id="tvFil"><div class="loading"><span class="spin"></span> Carregando canais\u2026</div></div>`;
    $("#tvUf").onclick = () => escolherUf(() => render());
    ligarModoTv();
    carregar("live").then((d) => {
      var _a;
      if (((_a = S.view) == null ? void 0 : _a.view) !== "tv" || S.view.params !== params) return;
      let todos = moCache.get("tv:" + d.itens.length);
      if (!todos) {
        todos = canaisTv(d);
        moCache.set("tv:" + d.itens.length, todos);
      }
      S.tvAdultos = adultosTv(d);
      $("#tvN").textContent = `${todos.length} canais`;
      const porChave = new Map(todos.map((c) => [c.k, c])), vistos = [], ja = /* @__PURE__ */ new Set();
      for (const r of semAdulto(recentes().filter((r2) => r2.t === "live"))) {
        const c = porChave.get(chaveTv(r.nome || ""));
        if (c && !ja.has(c.k)) {
          ja.add(c.k);
          vistos.push(c);
        }
      }
      const linhas = [
        ...vistos.length ? [{ id: "vistos", nome: "Seus canais mais assistidos", lista: maisVistosPrimeiro(vistos).slice(0, 20) }] : [],
        ...gruposTv(todos).map((l) => l.id === "adultos" ? l : __spreadProps(__spreadValues({}, l), { lista: maisVistosPrimeiro(l.lista) }))
      ];
      if (!linhas.length) {
        $("#tvFil").innerHTML = '<div class="empty">Nenhum canal encontrado.</div>';
        return;
      }
      const nomeGrupo = new Map(linhas.filter((l) => l.id !== "vistos").map((l) => [l.id, l.nome]));
      destaqueTv(linhas[0].lista[0], linhas[0], nomeGrupo);
      const el = $("#tvFil");
      el.innerHTML = "";
      let n = 0;
      const cartao = (c, ri, i, num2) => `<button class="canal-card fx" data-r="${ri}" data-i="${i}">${num2 ? `<span class="cnum">${numCanal(i)}</span>` : ""}<span class="cimg"><img loading="lazy" decoding="async" src="${im(c.img || "icon.png")}" onerror="this.onerror=null;this.src='icon.png'" alt=""></span><span class="cn">${esc(c.nome)}</span></button>`;
      const pastaAdulta = (l) => `<button class="canal-card pasta-18 fx" data-adultos="1"><span class="cimg">${ic("lock")}</span><span class="cn">Abrir com PIN (${l.lista.length})</span></button>`;
      const lote = () => {
        const ini = n, parte = linhas.slice(n, n + 4);
        n += parte.length;
        el.insertAdjacentHTML("beforeend", parte.map((l, k) => `<section class="row"><h2>${l.id === "vistos" ? esc(l.nome) : `<button class="pasta fx" data-g="${esc(l.id)}">${esc(l.nome)} <span class="mais">Ver todos (${l.lista.length}) \u203A</span></button>`}</h2>
        <div class="rail">${l.id === "adultos" ? pastaAdulta(l) : l.lista.slice(0, 24).map((c, i) => cartao(c, ini + k, i, l.id !== "vistos")).join("")}</div></section>`).join(""));
        $$("[data-adultos]:not([data-ok])", el).forEach((b) => {
          b.dataset.ok = 1;
          b.onclick = () => abrirPastaTv("adultos");
        });
        $$(".pasta:not([data-ok])", el).forEach((b) => {
          b.dataset.ok = 1;
          b.onclick = () => abrirPastaTv(b.dataset.g);
        });
        $$(".canal-card:not([data-ok])", el).forEach((b) => {
          b.dataset.ok = 1;
          const l = linhas[+b.dataset.r], c = l.lista[+b.dataset.i];
          b.onclick = () => {
            S.tvLista = l.lista;
            destaqueTv(c, l, nomeGrupo);
            c.regioes && c.regioes.length || WEB && podeEnviarTv() ? escolherQualidade(c) : tocarCanal(c);
          };
          b.addEventListener("focus", () => destaqueTv(c, l, nomeGrupo));
        });
        if (n < linhas.length) {
          const sen = document.createElement("div");
          sen.className = "sentinela";
          el.appendChild(sen);
          obs.observe(sen);
        }
      };
      const obs = new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting) {
          obs.unobserve(e.target);
          e.target.parentNode && e.target.parentNode.removeChild(e.target);
          lote();
        }
      }), { root: $("#view"), rootMargin: "700px" });
      lote();
      el.addEventListener("focusin", (e) => {
        const r = e.target.closest && e.target.closest(".row");
        if (!r || n >= linhas.length) return;
        const rows = el.querySelectorAll(".row");
        if (Array.prototype.indexOf.call(rows, r) < rows.length - 2) return;
        const sen = el.querySelector(".sentinela");
        if (sen) {
          obs.unobserve(sen);
          sen.parentNode.removeChild(sen);
        }
        lote();
      });
      setTimeout(() => focoInicial(), 30);
    }).catch((e) => {
      $("#tvFil").innerHTML = `<div class="empty">N\xE3o foi poss\xEDvel carregar os canais. ${esc(e.message)}</div>`;
    });
  }
  function abrirPastaTv(g) {
    if (g === "adultos" && !S.liberadoAdulto) return pedirPin("Conte\xFAdo protegido", () => {
      S.liberadoAdulto = true;
      ir("tv", { modo: "grade", g });
    });
    ir("tv", { modo: "grade", g });
  }
  function destaqueTv(c, linha, nomeGrupo) {
    const el = $("#tvDest");
    if (!el || !c) return;
    S.tvDest = { c, linha };
    const qs = [...new Set(c.vars.map((x) => x.q).filter((q) => q && q !== "Padr\xE3o"))];
    const grupo = nomeGrupo.get(pastaTv(c)) || (linha.id !== "vistos" ? linha.nome : "");
    const meta = [grupo, qs.join(" \xB7 "), c.regioes && c.regioes.length ? `${c.regioes.length + 1} regi\xF5es` : ""].filter(Boolean).join("  \xB7  ");
    const favTxt = () => favIds().has(chaveItem(c)) ? "\u2605 Nos favoritos" : "\u2606 Favoritar";
    if (!$("#tdVer")) {
      el.innerHTML = `<div class="tvdest"><div class="info"><span class="aovivo">AO VIVO</span><h1 id="tdNome"></h1><div class="dmeta" id="tdMeta"></div>
      <div class="d-btns"><button class="btn grad fx" id="tdVer">${ic("play")} Assistir</button><button class="btn sec fx" id="tdFav"></button></div></div>
      <div class="tvdlogo"><img id="tdImg" alt=""></div></div>`;
      ativarIcones(el);
      $("#tdVer").onclick = () => {
        const { c: c2, linha: linha2 } = S.tvDest;
        S.tvLista = linha2.lista;
        c2.regioes && c2.regioes.length || WEB && podeEnviarTv() ? escolherQualidade(c2) : tocarCanal(c2);
      };
      $("#tdFav").onclick = () => {
        const { c: c2 } = S.tvDest;
        alternarFav(c2);
        $("#tdFav").textContent = favIds().has(chaveItem(c2)) ? "\u2605 Nos favoritos" : "\u2606 Favoritar";
      };
    }
    $("#tdNome").textContent = c.nome;
    $("#tdMeta").textContent = meta;
    $("#tdFav").textContent = favTxt();
    const img = $("#tdImg");
    img.onerror = () => {
      img.onerror = null;
      img.src = "icon.png";
    };
    img.src = im(c.img || "icon.png");
  }
  function telaTvGrade(v, params) {
    v.innerHTML = `<div class="cat-head"><h1>Ao vivo</h1><span class="mut tv-sub" id="tvN"></span><span class="sp"></span>
    <button class="btn sec sm fx" id="tvUf">\u{1F4CD} ${ufCliente()}</button>${botaoModoTv()}</div>
    <div class="chips" id="tvChips"></div><div class="tvgrid" id="tvGrade"><div class="loading"><span class="spin"></span> Carregando canais\u2026</div></div>`;
    ligarModoTv();
    $("#tvUf").onclick = () => escolherUf(() => telaTvGrade(v, params));
    carregar("live").then((d) => {
      var _a;
      if (((_a = S.view) == null ? void 0 : _a.view) !== "tv" || S.view.params !== params) return;
      let todos = moCache.get("tv:" + d.itens.length);
      if (!todos) {
        todos = canaisTv(d);
        moCache.set("tv:" + d.itens.length, todos);
      }
      S.tvAdultos = adultosTv(d);
      $("#tvN").textContent = `${todos.length} canais`;
      const grupos = [...PASTAS_TV, ["", "Todos"]].map(([id, nome]) => ({ id, nome, n: filtroTv(todos, id).length })).filter((g) => g.n);
      if (params.g === "adultos" && !S.liberadoAdulto) params.g = "abertos";
      if (params.g === void 0 || !grupos.some((g) => g.id === params.g)) params.g = grupos.some((g) => g.id === "abertos") ? "abertos" : "";
      const principais = grupos.map((g) => g.id);
      const desenhar = () => {
        const extra = params.mais || !principais.includes(params.g);
        const vis = grupos.filter((g) => extra || principais.includes(g.id));
        $("#tvChips").innerHTML = vis.map((g) => `<button class="chip fx ${params.g === g.id ? "on" : ""}" data-g="${g.id}">${g.id === "adultos" ? ic("lock") : ""}${esc(g.nome)} <small>${g.n}</small></button>`).join("") + (grupos.length > principais.length ? `<button class="chip fx chip-mais" id="tvMais">${extra ? "\u2212 Menos" : "+ Mais"}</button>` : "");
        ativarIcones($("#tvChips"));
        $$("#tvChips .chip[data-g]").forEach((b) => b.onclick = () => {
          const abrir = () => {
            params.g = b.dataset.g;
            $$("#tvChips .chip[data-g]").forEach((x) => x.classList.toggle("on", x === b));
            gradeTv(todos, params);
          };
          if (b.dataset.g === "adultos" && !S.liberadoAdulto) pedirPin("Conte\xFAdo protegido", () => {
            S.liberadoAdulto = true;
            abrir();
          });
          else abrir();
        });
        if ($("#tvMais")) $("#tvMais").onclick = () => {
          params.mais = !extra;
          if (!params.mais && !principais.includes(params.g)) {
            params.g = "abertos";
            gradeTv(todos, params);
          }
          desenhar();
          setTimeout(() => $("#tvMais") && $("#tvMais").focus(), 30);
        };
      };
      desenhar();
      gradeTv(todos, params);
    }).catch((e) => {
      $("#tvGrade").innerHTML = `<div class="empty">N\xE3o foi poss\xEDvel carregar os canais. ${esc(e.message)}</div>`;
    });
  }
  const FECHADA_RE = /\b(TNT(?! ?SPORTS? ?\d)|MEGAPIX|UNIVERSAL|STUDIO UNIVERSAL|TELECINE|HBO(?! ?MAX)|CINEMAX|SPACE|AXN|SONY|WARNER|TBS|\bFX\b|AMC|A ?& ?E|A ?E\b|TCM|PARAMOUNT (CHANNEL|NETWORK)|STAR CHANNEL|FILM ?& ?ARTS|CANAL BRASIL|PRIME BOX|DISCOVERY|NAT ?GEO|NATIONAL GEOGRAPHIC|HISTORY|\bH2\b|ANIMAL PLANET|TLC|HGTV|FOOD NETWORK|LIFETIME|GNT|MULTISHOW|VIVA|\bBIS\b|\bOFF\b|MTV|COMEDY CENTRAL|\bE ?!|WOOHOO|ARTE ?1|CURTA|ESPN|SPORTV|SPORT ?TV|BAND ?SPORTS?|COMBATE|TNT SPORTS|XSPORTS|GLOBO ?NEWS|CNN|BAND ?NEWS|RECORD ?NEWS|JOVEM PAN|CARTOON|CARTOONITO|DISCOVERY KIDS|GLOOB|GLOOBINHO|NICK|NICKELODEON|DISNEY(?! ?(\+|PLUS))|BOOMERANG|TOONCAST|BABY ?TV|ZOOMOO|RA ?TIM ?BUM|CANAL DO BOI|TERRA ?VIVA|SMITHSONIAN|INVESTIGACAO|ID\b|LOVE NATURE|MAIS ?NA ?TELA|CANAL SONY|SONY MOVIES)\b/;
  const ESTRANGEIRO = /\b(USA|US|UK|LATAM|LATINO|LAT|ARG|ARGENTINA|MEX|MEXICO|MX|CHILE|COL|COLOMBIA|PERU|PT|PORTUGAL|ESPANA|SPAIN|SPANISH|ESP|FR|FRANCE|ITALIA|GERMANY|CANADA|ENGLISH|ENG|INTL|INTERNACIONAL)\b/;
  const ORDEM_FECHADA = [
    /\b(TELECINE|HBO|MEGAPIX|TNT(?! SPORTS)|SPACE|UNIVERSAL|STUDIO|CINEMAX|PARAMOUNT|STAR CHANNEL|SONY MOVIES|TCM|AMC|CANAL BRASIL|PRIME BOX|FILM)/,
    /\b(WARNER|SONY|AXN|FX|TBS|A ?& ?E|A ?E\b|UNIVERSAL TV|COMEDY|MTV|MULTISHOW|GNT|VIVA|TLC|HGTV|FOOD|LIFETIME|OFF|BIS|E ?!|WOOHOO|ARTE ?1|MAIS ?NA ?TELA)/,
    /\b(DISCOVERY(?! KIDS)|NAT ?GEO|NATIONAL GEOGRAPHIC|HISTORY|H2|ANIMAL PLANET|SMITHSONIAN|CURTA|INVESTIGACAO|ID\b|LOVE NATURE|CANAL DO BOI|TERRA ?VIVA)/,
    /\b(ESPN|SPORTV|SPORT ?TV|BAND ?SPORTS?|COMBATE|TNT SPORTS|XSPORTS)/,
    /\b(GLOBO ?NEWS|CNN|BAND ?NEWS|RECORD ?NEWS|JOVEM PAN)/,
    /\b(CARTOON|DISCOVERY KIDS|GLOOB|NICK|DISNEY|BOOMERANG|TOONCAST|BABY|ZOOMOO|RA ?TIM ?BUM)/
  ];
  const ordemFechada = (k) => {
    const i = ORDEM_FECHADA.findIndex((re) => re.test(k));
    return i < 0 ? 9 : i;
  };
  function filtroTv(todos, g) {
    if (g === "adultos") return S.tvAdultos || [];
    if (g === "") return todos.filter((c) => c.grupo !== "regionais");
    return todos.filter((c) => pastaTv(c) === g);
  }
  function gradeTv(todos, params) {
    const lista = params.g === "adultos" ? filtroTv(todos, params.g) : maisVistosPrimeiro(filtroTv(todos, params.g));
    const el = $("#tvGrade");
    el.innerHTML = "";
    if (!lista.length) {
      el.innerHTML = '<div class="empty">Nenhum canal neste grupo.</div>';
      return;
    }
    const porK = new Map(lista.map((c) => [c.k || c.id, c]));
    S.tvLista = lista;
    let n = 0;
    const tpl = (c, i) => `<button class="tvc fx" data-k="${esc(c.k || c.id)}"><span class="cnum">${numCanal(i)}</span><span class="tvlogo"><img loading="lazy" decoding="async" src="${im(c.img || "icon.png")}" onerror="this.onerror=null;this.src='icon.png';this.classList.add('ph')" alt=""></span>
    <span class="tvnm">${esc(c.nome)}</span>${c.vars[0].q !== "Padr\xE3o" ? `<span class="q ${c.vars[0].q.startsWith("4K") ? "k4" : c.vars[0].q.startsWith("FHD") ? "fhd" : ""}">${esc(c.vars[0].q)}</span>` : ""}</button>`;
    const mais = () => {
      const ini = n, parte = lista.slice(n, n + 90);
      n += parte.length;
      el.insertAdjacentHTML("beforeend", parte.map((c, i) => tpl(c, ini + i)).join(""));
      $$(".tvc:not([data-ok])", el).forEach((b) => {
        b.dataset.ok = 1;
        b.onclick = () => {
          const c = porK.get(b.dataset.k);
          c.regioes && c.regioes.length || WEB && podeEnviarTv() ? escolherQualidade(c) : tocarCanal(c);
        };
      });
      if (n < lista.length) {
        const s = document.createElement("div");
        s.className = "tvfim";
        el.appendChild(s);
        const o = new IntersectionObserver((es) => {
          if (es[0].isIntersecting) {
            o.disconnect();
            s.remove();
            mais();
          }
        }, { root: $("#view"), rootMargin: "700px" });
        o.observe(s);
      }
    };
    mais();
  }
  let apTimer = null;
  function vigiarAparelho() {
    clearInterval(apTimer);
    apTimer = setInterval(() => {
      if (S.sess) registrarAparelho();
    }, 18e4);
  }
  function tratarAparelho(r) {
    if (!r || !S.sess) return;
    if (r.bloqueado) return telaBloqueado();
    if ($("#bloq").classList.contains("on")) {
      telas("perfis");
      telaPerfis();
    }
    if (r.msg) mostrarMensagem(r.msg);
    if (r.comando) executarComando(r.comando);
  }
  function mostrarMensagem(m) {
    const t = typeof m === "string" ? { texto: m } : m;
    if (S.msgVista === (t.id || t.texto)) return;
    S.msgVista = t.id || t.texto;
    modal(`<div class="msg-k">\u{1F4AC} MENSAGEM DA CORUJA</div><h3>${esc(t.titulo || "Ol\xE1!")}</h3><p style="white-space:pre-line">${esc(t.texto || "")}</p><div class="m-btns"><button class="btn grad fx" id="mMsgOk">Entendi</button></div>`, "#mMsgOk");
    $("#mMsgOk").onclick = () => {
      fecharModal();
      fn({ acao: "msg_lida", device_id: devId() }).catch(() => {
      });
    };
  }
  function executarComando(c) {
    var _a;
    if (c === "atualizar_lista") {
      S.data = {};
      toast("Atualizando a lista\u2026");
      ["live", "vod", "series"].forEach((t) => carregar(t).catch(() => {
      }));
    } else if (c === "limpar_cache") {
      S.data = {};
      ["prog", "recentes"].forEach((k) => store.del(k));
      toast("Mem\xF3ria do app limpa");
      carregar("live").catch(() => {
      });
    } else if (c === "desconectar") {
      store.del("login");
      S.sess = null;
      S.data = {};
      N && N.playerCmd && N.playerCmd("fechar");
      abrirLogin();
      toast("O suporte desconectou este aparelho. Entre de novo.");
    } else if (c === "forcar_atualizacao") {
      if ((_a = S.cfg) == null ? void 0 : _a.app) telaAtualizar(true);
    }
  }
  function telaBloqueado() {
    try {
      N && N.playerCmd && N.playerCmd("fechar");
    } catch (e) {
    }
    telas("bloq");
    $("#bqZap").onclick = () => zap(`Ol\xE1! Meu app Coruja Connecta est\xE1 bloqueado. C\xF3digo do aparelho: ${S.codigo || ""}`);
  }
  let testeTimer = null;
  function vigiarTeste() {
    clearInterval(testeTimer);
    const conferir = () => {
      var _a;
      if (!((_a = S.sess) == null ? void 0 : _a.teste_fim)) return clearInterval(testeTimer);
      const falta = new Date(S.sess.teste_fim).getTime() - Date.now();
      $$(".teste-falta").forEach((e) => e.textContent = falta > 0 ? `Teste gr\xE1tis \xB7 faltam ${Math.floor(falta / 36e5)}h${String(Math.floor(falta / 6e4) % 60).padStart(2, "0")}` : "");
      if (falta <= 0) {
        clearInterval(testeTimer);
        store.set("teste_usado", true);
        store.del("login");
        telaFimTeste();
      }
    };
    conferir();
    testeTimer = setInterval(conferir, 3e4);
  }
  function telaFimTeste() {
    try {
      N && N.playerCmd && N.playerCmd("fechar");
    } catch (e) {
    }
    S.sess = null;
    telas("fimteste");
    $("#ftZap").onclick = () => zap(`Ol\xE1! Fiz o teste gr\xE1tis da Coruja Connecta e quero assinar. C\xF3digo do aparelho: ${S.codigo || ""}`);
    $("#ftCliente").onclick = abrirLogin;
  }
  async function abrirCelular() {
    const k = store.get("tvk", ""), cod = store.get("tvcod", "");
    if (!k || !window.qrcode) return toast("Indispon\xEDvel agora");
    const r = cod ? await jsonDireto(`${C.SUPABASE_URL}/functions/v1/msx/_/celk/${encodeURIComponent(cod)}.json?k=${encodeURIComponent(k)}`, 8e3) : null;
    if (!(r && r.k)) return toast("Indispon\xEDvel agora");
    const url = `${location.origin}${location.pathname}?k=${encodeURIComponent(r.k)}`;
    const q = qrcode(0, "M");
    q.addData(url);
    q.make();
    modal(`<h3>\u{1F4F1} Minha conta no celular</h3><p>Aponte a c\xE2mera do celular para o QR Code: ele abre a <b>sua conta</b> j\xE1 entrando sozinho.</p>
    <p class="mut">L\xE1 voc\xEA v\xEA a mensalidade, paga pelo Pix, manda o comprovante e pede filmes e s\xE9ries. Os canais continuam s\xF3 aqui na TV.</p>
    <div class="qr-box" style="margin:10px auto">${q.createSvgTag({ cellSize: 5, margin: 0, scalable: true })}</div><div class="m-btns"><button class="btn grad fx" id="mOk">Fechar</button></div>`, "#mOk");
    $("#mOk").onclick = fecharModal;
  }
  function abrirControle() {
    var _a, _b, _c, _d;
    const canal = (_b = (_a = S.sess) == null ? void 0 : _a.aparelho) == null ? void 0 : _b.canal, site = (_d = (_c = S.cfg) == null ? void 0 : _c.app) == null ? void 0 : _d.site_url;
    if (!canal || !site || !window.qrcode) return toast("Controle indispon\xEDvel agora");
    const url = `${site}/controle.html?c=${canal}`;
    const q = qrcode(0, "M");
    q.addData(url);
    q.make();
    modal(`<h3>\u{1F4F1} Controle pelo celular</h3><p>Aponte a c\xE2mera do celular para o QR Code. O celular vira o controle desta TV e voc\xEA pode digitar a busca por ele.</p><div class="qr-box" style="margin:10px auto">${q.createSvgTag({ cellSize: 5, margin: 0, scalable: true })}</div><div class="m-btns"><button class="btn grad fx" id="mOk">Fechar</button></div>`, "#mOk");
    $("#mOk").onclick = fecharModal;
  }
  function teclaRemota(k, v) {
    var _a;
    if (k === "texto") {
      fecharModal();
      if (((_a = S.view) == null ? void 0 : _a.view) !== "busca") ir("busca");
      setTimeout(() => {
        const i = $("#view input");
        if (i) {
          i.value = v || "";
          i.dispatchEvent(new Event("input", { bubbles: true }));
        }
      }, 150);
      return;
    }
    if (N && N.playerCmd && ["playpause", "rew", "ff", "back", "home", "ok"].includes(k) && N.playerCmd(k)) return;
    if (k === "chup" || k === "chdown") return window.__zap && window.__zap(k === "chup" ? 1 : -1);
    if (k === "home") {
      fecharModal();
      if (S.sess && $("#app").classList.contains("on")) return ir("home", {}, true);
      return;
    }
    if (k === "ok") {
      const a = document.activeElement;
      if (a && a !== document.body) a.click();
      else focoInicial();
      return;
    }
    const mapa = { up: "ArrowUp", down: "ArrowDown", left: "ArrowLeft", right: "ArrowRight", back: "Escape" };
    if (mapa[k]) document.dispatchEvent(new KeyboardEvent("keydown", { key: mapa[k], bubbles: true }));
  }
  window.__zap = (d) => {
    const z = S.zap;
    if (!z || !z.lista || !z.lista.length) return;
    z.i = (z.i + d + z.lista.length) % z.lista.length;
    const c = z.lista[z.i], id = c.vars ? varPreferida(c).id : c.id;
    if (c.vars) {
      S.canalAtual = { c, sid: id, base: c.regioes && c.regioes.length ? c : null };
      setTimeout(rotQual, 60);
    }
    addRecente(c, true);
    const url = urlStream("live", id);
    if (N && N.trocar) N.trocar(url, c.nome);
    else tocar(url, c.nome, true, null, 0);
    if (!N) toast(`${String(z.i + 1).padStart(3, "0")} \xB7 ${c.nome}`);
  };
  const RT = () => C.SUPABASE_URL.replace(/^http/, "ws") + "/realtime/v1/websocket?apikey=" + C.SUPABASE_KEY + "&vsn=1.0.0";
  let rtWs = null, rtHb = null;
  function ouvirCelular(canal) {
    try {
      if (rtWs) rtWs.close();
    } catch (e) {
    }
    clearInterval(rtHb);
    let ref = 1;
    const ws = new WebSocket(RT());
    rtWs = ws;
    ws.onopen = () => {
      ws.send(JSON.stringify({ topic: "realtime:" + canal, event: "phx_join", payload: { config: { broadcast: { self: false }, presence: { key: "" }, postgres_changes: [] } }, ref: String(ref++) }));
      rtHb = setInterval(() => {
        try {
          ws.send(JSON.stringify({ topic: "phoenix", event: "heartbeat", payload: {}, ref: String(ref++) }));
        } catch (e) {
        }
      }, 25e3);
    };
    ws.onmessage = (ev) => {
      let m;
      try {
        m = JSON.parse(ev.data);
      } catch (e) {
        return;
      }
      if (m.event !== "broadcast" || !m.payload) return;
      const tipo = m.payload.event, d = m.payload.payload || {};
      if (tipo === "tocar" && S.tv) receberNaTv(d);
      else if (tipo === "tecla") teclaRemota(d.k, d.v);
      else if (tipo === "cmd") {
        if (d.c === "bloquear") telaBloqueado();
        else if (d.c === "aviso") registrarAparelho();
        else executarComando(d.c);
      } else if (tipo === "msg") mostrarMensagem(d);
    };
    ws.onclose = () => {
      clearInterval(rtHb);
      if (rtWs === ws && S.sess) setTimeout(() => S.sess && ouvirCelular(canal), 5e3);
    };
  }
  async function receberNaTv(c) {
    if (!S.sess || !c.t) return;
    toast(`\u{1F4F2} Recebido do celular: ${c.nome || ""}`);
    if ($("#kids").classList.contains("on")) return toast("Saia do modo Kids para assistir o que veio do celular");
    if (c.t === "live") return tocar(urlStream("live", c.id), c.nome, true, null, 0);
    const p = prog();
    if (!p[c.chave] || (p[c.chave].ts || 0) < (c.ts || 0)) {
      p[c.chave] = { pos: c.pos || 0, dur: c.dur || 0, meta: c.meta, ts: c.ts || Date.now() };
      store.set("prog", p);
    } else {
      p[c.chave].pos = c.pos || 0;
      store.set("prog", p);
    }
    continuar(c.chave);
  }
  let tvsCache = null;
  async function enviarParaTv(c) {
    var _a;
    if (!((_a = S.sess) == null ? void 0 : _a.token)) return toast("Entre de novo para usar esta fun\xE7\xE3o");
    let tvs;
    try {
      tvs = tvsCache && Date.now() - tvsCache.t < 6e4 ? tvsCache.l : (await fn({ acao: "tvs", token: S.sess.token, meu_codigo: S.codigo })).tvs;
      tvsCache = { t: Date.now(), l: tvs };
    } catch (e) {
      return toast(e.message);
    }
    if (!tvs.length) return modal(`<h3>\u{1F4FA} Nenhuma TV encontrada</h3><p>Abra o app Coruja Connecta na sua TV ou TV Box, entrando com esta mesma conta (${esc(S.sess.usuario)}). Depois volte aqui e toque de novo em "Na TV".</p><div class="m-btns"><button class="btn grad fx" id="mOk">Entendi</button></div>`, "#mOk"), $("#mOk").onclick = fecharModal;
    const mandar = async (tv) => {
      try {
        const r = await fetch(C.SUPABASE_URL + "/realtime/v1/api/broadcast", {
          method: "POST",
          headers: { "Content-Type": "application/json", apikey: C.SUPABASE_KEY, Authorization: "Bearer " + C.SUPABASE_KEY },
          body: JSON.stringify({ messages: [{ topic: tv.canal, event: "tocar", payload: c }] })
        });
        if (!r.ok) throw 0;
        fecharModal();
        toast("\u{1F4FA} Enviado! J\xE1 est\xE1 abrindo na TV. Seu celular est\xE1 livre.");
      } catch (e) {
        toast("N\xE3o consegui falar com a TV. Ela est\xE1 ligada com o app aberto?");
      }
    };
    if (tvs.length === 1) return mandar(tvs[0]);
    modal(`<h3>Em qual TV?</h3><div class="qbtns">${tvs.map((t, i) => `<button class="qbtn fx" data-i="${i}"><span>\u{1F4FA} ${esc(t.modelo || "TV " + t.codigo)}</span><span class="mut">visto ${new Date(t.visto_em).toLocaleDateString("pt-BR")}</span></button>`).join("")}</div><div class="m-btns"><button class="btn sec fx" id="mX">Cancelar</button></div>`, ".qbtn");
    $$("#modal .qbtn").forEach((b) => b.onclick = () => mandar(tvs[+b.dataset.i]));
    $("#mX").onclick = fecharModal;
  }
  const podeEnviarTv = () => {
    var _a;
    return !S.tv && !!((_a = S.sess) == null ? void 0 : _a.token);
  };
  function pacoteFilme(it, pos) {
    const k = chaveFilme(it);
    return { t: "vod", chave: k, nome: it.nome, pos: pos || 0, ts: Date.now(), meta: { t: "vod", id: it.id, nome: it.nome, img: it.img, ext: it.ext, srv: S.sess.servidor.id } };
  }
  function pacoteEp(serie, e, t, pos) {
    var _a;
    const k = chaveEp(serie.nome, t, e.episode_num);
    return { t: "ep", chave: k, nome: `${serie.nome} \xB7 T${t} E${e.episode_num}`, pos: pos || 0, ts: Date.now(), meta: { t: "ep", id: String(e.id), nome: serie.nome, sub: `T${t} \xB7 E${e.episode_num}`, temp: String(t), ep: String(e.episode_num), img: ((_a = e.info) == null ? void 0 : _a.movie_image) || serie.img, ext: e.container_extension, srv: S.sess.servidor.id, serie: { t: "series", id: serie.id, nome: serie.nome, img: serie.img } } };
  }
  function previa(id) {
    var _a;
    const el = $("#prev");
    if (!el) return;
    S.prevAtual = id;
    const capas = (lista, n = 10) => `<div class="prail">${lista.slice(0, n).map((i) => cartaoPoster(i)).join("")}</div>`;
    const novos = (t) => S.data[t] ? S.data[t].novos || [] : [];
    const hoje = (t) => novos(t).filter((i) => i.added && Date.now() / 1e3 - i.added < 86400).length;
    const cab = (k, h, sub) => `<div class="pk">${k}</div><h2 class="ph2">${h}</h2>${sub ? `<p class="pp">${sub}</p>` : ""}`;
    if (id === "home") {
      const cont = listaContinuar();
      el.innerHTML = cont.length ? cab("CONTINUAR", "De onde voc\xEA parou", "") + `<div class="prail">${cont.slice(0, 8).map(cartaoLargo).join("")}</div>` : cab("NOVIDADES", "Chegou agora na Coruja", "") + capas(novos("vod"));
    } else if (id === "tv") {
      const rc = semAdulto(recentes().filter((r) => r.t === "live"));
      const n = S.data.live ? S.data.live.tv ? S.data.live.tv.length : canaisTv(S.data.live).length : 0;
      el.innerHTML = cab("AO VIVO", n ? `${n} canais, cada um uma vez s\xF3` : "Canais ao vivo", "Aperte OK para abrir a TV.") + (rc.length ? `<div class="prail">${rc.slice(0, 8).map((c) => `<button class="pch fx" data-live="${esc(c.id)}"><img src="${im(c.img || "icon.png")}" onerror="this.src='icon.png'" alt=""><span>${esc(c.nome)}</span></button>`).join("")}</div>` : "");
      $$("#prev [data-live]").forEach((b) => b.onclick = () => abrirItem(rc.find((x) => String(x.id) === b.dataset.live)));
    } else if (id === "vod" || id === "series") {
      const t = id, nome = t === "vod" ? "filmes" : "s\xE9ries", qtd = S.data[t] ? S.data[t].itens.length : 0, h = hoje(t);
      el.innerHTML = cab(`${nome.toUpperCase()}${qtd ? " \xB7 " + qtd.toLocaleString("pt-BR") + " T\xCDTULOS" : ""}`, h ? `Chegaram ${h} ${nome} hoje` : `${nome[0].toUpperCase() + nome.slice(1)} mais novos`, "Aperte OK para ver tudo.") + capas(novos(t));
    } else if (id === "fav") {
      const f = favs();
      el.innerHTML = cab("MINHA LISTA", f.length ? `${f.length} guardados` : "Sua lista est\xE1 vazia", f.length ? "" : "Dentro de um filme, s\xE9rie ou canal, use \u2606 Favoritar para guardar aqui.") + (f.length ? capas(f) : "");
    } else if (id === "busca") {
      el.innerHTML = cab("BUSCAR", "Procure por nome", "Filmes, s\xE9ries e canais de uma vez s\xF3.");
    } else if (id === "config") {
      const venc = (_a = S.sess.cliente) == null ? void 0 : _a.vencimento;
      el.innerHTML = cab("AJUSTES", "Sua conta e o aparelho", `${venc ? "Assinatura ativa at\xE9 " + dataBR(venc) + " \xB7 " : ""}C\xF3digo do aparelho: ${esc(S.codigo || "")}`);
    }
    ativarIcones(el);
    $$("#prev [data-k]").forEach((b) => b.onclick = () => abrirItem(itemPorChave(b.dataset.k)));
    $$("#prev .wide-card").forEach((b) => b.onclick = () => continuar(b.dataset.prog));
  }
  const CORES_PERFIL = { azul: ["#22d3ff", "#3b6bff"], roxo: ["#b026ff", "#4b1d9e"], verde: ["#12b886", "#0b4d3c"], laranja: ["#ffb020", "#c2410c"], rosa: ["#ff4fd8", "#8a1f7a"], kids: ["#ffd23f", "#ff4fd8"] };
  function avatar(p, tam = "") {
    const [a, b] = CORES_PERFIL[p.cor] || CORES_PERFIL.azul;
    return `<span class="av ${tam}" style="background:linear-gradient(135deg,${a},${b})">${p.tipo === "kids" ? "\u{1F9F8}" : esc((p.nome || "?").trim()[0] || "?").toUpperCase()}</span>`;
  }
  async function carregarPerfis(r) {
    try {
      r = r || await fn({ acao: "perfis", token: S.sess.token });
      S.perfis = r.perfis;
      store.set("perfis_" + S.sess.usuario, r.perfis);
    } catch (e) {
      S.perfis = store.get("perfis_" + S.sess.usuario, null) || [{ id: "local", nome: "Principal", tipo: "normal", cor: "azul" }, { id: "kids", nome: "Kids", tipo: "kids", cor: "kids" }];
    }
  }
  function telaPerfis(gerenciar = false) {
    clearInterval(S.heroT);
    store.del("retomar");
    telas("perfis");
    $("#pfTitulo").textContent = gerenciar ? "Gerenciar perfis" : "Quem vai assistir?";
    $("#pfLista").innerHTML = S.perfis.map((p, i) => `<button class="pf fx" data-i="${i}">${avatar(p)}${gerenciar ? '<span class="pf-ed">\u270E</span>' : ""}<b>${esc(p.nome)}</b>${p.tipo === "kids" ? "<small>s\xF3 infantil</small>" : p.pin ? "<small>\u{1F512} com PIN</small>" : ""}</button>`).join("") + (S.perfis.length < 6 ? `<button class="pf fx" id="pfNovo"><span class="av add">+</span><b>Novo perfil</b></button>` : "");
    $("#pfGer").textContent = gerenciar ? "Pronto" : "Gerenciar perfis";
    $("#pfGer").onclick = () => telaPerfis(!gerenciar);
    $$("#pfLista .pf[data-i]").forEach((b) => b.onclick = () => {
      const p = S.perfis[+b.dataset.i];
      gerenciar ? editarPerfil(p) : entrarPerfil(p);
    });
    if ($("#pfNovo")) $("#pfNovo").onclick = () => editarPerfil(null);
    $("#pfModoTv").classList.toggle("on", !!S.tv);
    $("#pfModoCel").classList.toggle("on", !S.tv);
    $("#pfModoTv").onclick = () => {
      if (S.tv) return;
      store.set("modoTela", "tv");
      location.reload();
    };
    $("#pfModoCel").onclick = () => {
      if (!S.tv) return;
      store.set("modoTela", "cel");
      location.reload();
    };
    setTimeout(() => {
      var _a;
      return (_a = $("#pfLista .pf")) == null ? void 0 : _a.focus();
    }, 60);
  }
  function entrarPerfil(p, direto, ret) {
    const abrir = () => {
      S.perfil = p;
      store.set("perfil", p.id);
      S.prevAtual = "home";
      if (p.tipo === "kids") {
        S.kids = true;
        store.set("kids", true);
        return abrirKids();
      }
      S.kids = false;
      store.set("kids", false);
      montarApp();
      telas("app");
      if (ret) {
        S.stack = ret.stack || [];
        S.view = ret.view;
        try {
          render();
        } catch (e) {
          ir("home", {}, true);
        }
      } else ir("home", {}, true);
      baixarProgresso();
      if (!store.get("uf", "")) setTimeout(() => escolherUf(), 900);
    };
    if (p.pin && !direto) pedirPin(`Perfil ${p.nome}`, abrir);
    else abrir();
  }
  function editarPerfil(p) {
    const novo = !p;
    p = p || { nome: "", tipo: "normal", cor: "roxo", pin: false };
    modal(`<h3>${novo ? "Novo perfil" : "Editar perfil"}</h3>
    <label class="field"><span>Nome</span><input id="pfNome" class="fx" maxlength="20" value="${esc(p.nome)}"></label>
    <div class="pf-cores">${Object.keys(CORES_PERFIL).filter((c) => c !== "kids").map((c) => `<button class="fx pf-cor ${p.cor === c ? "on" : ""}" data-c="${c}" style="background:linear-gradient(135deg,${CORES_PERFIL[c].join(",")})"></button>`).join("")}</div>
    <div class="qbtns"><button class="qbtn fx" id="pfTipo"><span>${p.tipo === "kids" ? "\u{1F9F8} Perfil Kids (s\xF3 infantil)" : "\u{1F3AC} Perfil normal"}</span><span class="mut">trocar</span></button>
    ${p.tipo === "kids" ? "" : `<button class="qbtn fx" id="pfPin"><span>${p.pin ? "\u{1F512} Pede PIN para entrar" : "\u{1F513} Entra sem PIN"}</span><span class="mut">trocar</span></button>`}</div>
    <div class="m-btns">${novo ? "" : '<button class="btn sec fx" id="pfDel">Excluir</button>'}<button class="btn sec fx" id="pfX">Cancelar</button><button class="btn grad fx" id="pfOk">Salvar</button></div>`, "#pfNome");
    let cor = p.cor, tipo = p.tipo, pin2 = !!p.pin;
    $$(".pf-cor").forEach((b) => b.onclick = () => {
      cor = b.dataset.c;
      $$(".pf-cor").forEach((x) => x.classList.toggle("on", x === b));
    });
    $("#pfTipo").onclick = () => {
      tipo = tipo === "kids" ? "normal" : "kids";
      $("#pfTipo span").textContent = tipo === "kids" ? "\u{1F9F8} Perfil Kids (s\xF3 infantil)" : "\u{1F3AC} Perfil normal";
    };
    if ($("#pfPin")) $("#pfPin").onclick = () => {
      pin2 = !pin2;
      $("#pfPin span").textContent = pin2 ? "\u{1F512} Pede PIN para entrar" : "\u{1F513} Entra sem PIN";
    };
    $("#pfX").onclick = fecharModal;
    const salvar = async (acao, extra) => {
      try {
        const r = await fn(__spreadValues({ acao, token: S.sess.token }, extra));
        await carregarPerfis(r);
        fecharModal();
        telaPerfis(true);
      } catch (e) {
        toast(e.message);
      }
    };
    $("#pfOk").onclick = () => {
      const nome = $("#pfNome").value.trim();
      if (!nome) return toast("Escreva um nome");
      salvar("perfil_salvar", { perfil: { id: p.id, nome, tipo, cor: tipo === "kids" ? "kids" : cor, pin: tipo === "kids" ? false : pin2 } });
    };
    if ($("#pfDel")) $("#pfDel").onclick = () => pedirPin("Excluir perfil", () => salvar("perfil_excluir", { id: p.id }));
  }
  async function abrirItem(it) {
    if (!it) return;
    if (it.t === "live") {
      const d = await carregar("live").catch(() => null);
      return escolherQualidade((d == null ? void 0 : d.porId.get(it.id)) || __spreadProps(__spreadValues({}, it), { vars: it.vars || [{ q: "Padr\xE3o", id: it.id }] }));
    }
    if (it.adulto && !S.liberadoAdulto) return pedirPin("Conte\xFAdo protegido", () => {
      S.liberadoAdulto = true;
      abrirItem(it);
    });
    if ($("#kids").classList.contains("on")) return kidsDetalhe(it);
    ir("detalhe", { t: it.t, id: it.id, it });
  }
  function telaDetalhe(v, { it }) {
    addRecente(it);
    const fav = favIds().has(chaveItem(it));
    v.innerHTML = `<div class="detail"><div class="d-bg ${it.fundo ? "" : "blur"}" id="dBg" style="background-image:url('${esc(fundoUrl(it.fundo || it.img))}')"></div>
    <div class="d-body"><img class="d-poster ${it.img ? "" : "ph"}" src="${im(it.img || "icon.png")}" onerror="this.onerror=null;this.src='icon.png';this.classList.add('ph')" alt="">
    <div class="d-info"><h1>${esc(it.nome)}</h1><div class="d-meta" id="dMeta">${it.tag ? `<span class="pill">${esc(it.tag)}</span>` : ""}${it.nota ? `<span class="stars">\u2605 ${(+it.nota).toFixed(1)}</span>` : ""}<span class="mut">Carregando detalhes\u2026</span></div>
    <p class="d-plot" id="dPlot">${esc(it.plot || "")}</p>
    <div class="d-btns" id="dBtns"></div></div></div>
    <div class="seasons" id="dSeasons"></div><div class="eps" id="dEps"></div></div>`;
    const favBtn = `<button class="btn glass fx" id="dFav">${fav ? "\u2605 Favorito" : "\u2606 Favoritar"}</button>`;
    if (it.t === "vod") {
      const p = prog()[chaveFilme(it)];
      const tem = p && p.pos > 6e4 && (!p.dur || p.pos < p.dur * 0.94);
      const tvBtn = podeEnviarTv() ? `<button class="btn glass fx" id="dTv">${ic("cast")} Na TV</button>` : "";
      $("#dBtns").innerHTML = tem ? `<button class="btn grad fx" id="dCont">${ic("play")} Continuar \xB7 ${fmtTempo(p.pos)}</button><button class="btn glass fx" id="dIni">Do in\xEDcio</button>${tvBtn}${favBtn}` : `<button class="btn grad fx" id="dPlay">${ic("play")} Assistir</button>${tvBtn}${favBtn}`;
      if ($("#dTv")) $("#dTv").onclick = () => enviarParaTv(pacoteFilme(it, tem ? p.pos : 0));
      const ext = () => it.ext;
      if ($("#dCont")) {
        $("#dCont").onclick = () => tocarFilme(it, p.pos);
        $("#dIni").onclick = () => tocarFilme(it, 0);
      } else $("#dPlay").onclick = () => tocarFilme(it, 0);
      xt("get_vod_info", { vod_id: it.id }).then((d) => {
        var _a;
        const i = d.info || {};
        if ((_a = d.movie_data) == null ? void 0 : _a.container_extension) it.ext = d.movie_data.container_extension;
        const fundo = Array.isArray(i.backdrop_path) ? i.backdrop_path[0] : i.backdrop_path;
        if (fundo && $("#dBg")) {
          $("#dBg").style.backgroundImage = `url('${fundoUrl(fundo)}')`;
          $("#dBg").classList.remove("blur");
        }
        metaDetalhe(it, [String(i.releasedate || i.year || "").slice(0, 4), i.genre, i.duration ? String(i.duration).replace(/^00:/, "") : "", i.age || i.mpaa_rating ? `<span class="pill">${esc(i.age || i.mpaa_rating)}</span>` : ""], i.plot || i.description, i.rating);
      }).catch(() => metaDetalhe(it, [], ""));
    } else {
      $("#dBtns").innerHTML = `<button class="btn grad fx hidden" id="dCont"></button>${favBtn}`;
      xt("get_series_info", { series_id: it.id }).then((d) => detalheSerie(it, d)).catch(() => {
        metaDetalhe(it, [], "");
        $("#dEps").innerHTML = '<div class="empty">N\xE3o foi poss\xEDvel carregar os epis\xF3dios.</div>';
      });
    }
    $("#dFav").onclick = () => {
      $("#dFav").textContent = alternarFav(it) ? "\u2605 Favorito" : "\u2606 Favoritar";
    };
  }
  function metaDetalhe(it, partes, plot, nota) {
    if (!$("#dMeta")) return;
    const n = num(nota) || it.nota;
    $("#dMeta").innerHTML = [it.tag ? `<span class="pill">${esc(it.tag)}</span>` : "", n ? `<span class="stars">\u2605 ${(+n).toFixed(1)}</span>` : "", ...partes.filter(Boolean).map((p) => p.startsWith("<") ? p : `<span>${esc(p)}</span>`)].filter(Boolean).join('<span class="mut">\xB7</span>');
    if (plot) $("#dPlot").textContent = plot;
  }
  function detalheSerie(it, d) {
    const eps = d.episodes || {};
    const temps = Object.keys(eps).sort((a, b) => +a - +b);
    const i = d.info || {};
    const fundo = Array.isArray(i.backdrop_path) ? i.backdrop_path[0] : "";
    if (fundo && $("#dBg")) {
      $("#dBg").style.backgroundImage = `url('${fundoUrl(fundo)}')`;
      $("#dBg").classList.remove("blur");
    }
    metaDetalhe(it, [String(i.releaseDate || i.year || "").slice(0, 4), i.genre, `${temps.length} temporada${temps.length > 1 ? "s" : ""}`], i.plot, i.rating);
    guardarEps(it.id, eps);
    let ultimo = null;
    const acharUltimo = () => {
      const p = prog();
      ultimo = null;
      temps.forEach((t) => (eps[t] || []).forEach((e) => {
        const x = p[chaveEp(it.nome, t, e.episode_num)];
        if (x && (!ultimo || x.ts > ultimo.x.ts)) ultimo = { e, t, x };
      }));
      if (ultimo && $("#dCont")) {
        $("#dCont").classList.remove("hidden");
        $("#dCont").innerHTML = `${ic("play")} Continuar T${ultimo.t} \xB7 E${ultimo.e.episode_num}`;
        $("#dCont").onclick = () => tocarEpisodio(it, ultimo.e, ultimo.t, ultimo.x.pos < (ultimo.x.dur || 1) * 0.94 ? ultimo.x.pos : 0);
      }
    };
    acharUltimo();
    $("#dSeasons").innerHTML = temps.map((t) => `<button class="chip fx" data-t="${esc(t)}">Temporada ${esc(t)}</button>`).join("");
    let tAtual = null;
    S.detEps = () => {
      if (!$("#dEps")) return;
      acharUltimo();
      let alvo = null;
      if (S.epTocado) temps.forEach((t2) => (eps[t2] || []).forEach((e) => {
        if (String(e.id) === S.epTocado) alvo = { t: t2, id: String(e.id) };
      }));
      const t = alvo ? alvo.t : tAtual;
      if (t != null) mostrar(t);
      const b = alvo ? $$("#dEps .ep").find((x) => x.dataset.id === alvo.id) : null;
      if (b) {
        b.focus();
        b.scrollIntoView({ block: "nearest" });
      }
    };
    const mostrar = (t) => {
      tAtual = t;
      $$("#dSeasons .chip").forEach((b) => b.classList.toggle("on", b.dataset.t === t));
      const pr = prog();
      $("#dEps").innerHTML = (eps[t] || []).map((e) => {
        var _a, _b, _c;
        const x = pr[chaveEp(it.nome, t, e.episode_num)];
        const pct = x && x.dur ? Math.min(100, Math.round(x.pos / x.dur * 100)) : 0;
        return `<button class="ep fx" data-id="${esc(e.id)}"><img loading="lazy" class="${((_a = e.info) == null ? void 0 : _a.movie_image) || it.img ? "" : "ph"}" src="${im(((_b = e.info) == null ? void 0 : _b.movie_image) || it.img || "icon.png")}" onerror="this.onerror=null;this.src='icon.png';this.classList.add('ph')" alt="">
      <div><b>${esc(e.episode_num)}. ${esc(String(e.title || "").replace(it.nome, "").replace(/^[\s\-–:]+/, "") || "Epis\xF3dio " + e.episode_num)}</b><small>${esc(((_c = e.info) == null ? void 0 : _c.duration) || "")}${pct >= 94 ? " \xB7 \u2713 assistido" : ""}</small></div>${pct ? `<div class="pbar"><i style="width:${pct}%"></i></div>` : ""}</button>`;
      }).join("") || '<div class="empty">Nenhum epis\xF3dio.</div>';
      $$("#dEps .ep").forEach((b) => b.onclick = () => {
        const e = (eps[t] || []).find((x2) => String(x2.id) === b.dataset.id);
        const x = prog()[chaveEp(it.nome, t, e.episode_num)];
        const pos = x && x.pos > 6e4 && x.pos < (x.dur || 1) * 0.94 ? x.pos : 0;
        if (!podeEnviarTv()) return tocarEpisodio(it, e, t, pos);
        modal(`<h3>T${esc(t)} \xB7 E${esc(e.episode_num)}</h3><p>Onde voc\xEA quer assistir?</p><div class="qbtns"><button class="qbtn fx" id="mAqui"><span>${ic("play")} Neste celular</span></button><button class="qbtn fx" id="mTv"><span>${ic("cast")} Na TV</span><span class="mut">o celular fica livre</span></button></div>`, "#mAqui");
        $("#mAqui").onclick = () => {
          fecharModal();
          tocarEpisodio(it, e, t, pos);
        };
        $("#mTv").onclick = () => enviarParaTv(pacoteEp(it, e, t, pos));
      });
    };
    $$("#dSeasons .chip").forEach((b) => b.onclick = () => mostrar(b.dataset.t));
    if (temps.length) mostrar(ultimo ? ultimo.t : temps[0]);
    else $("#dEps").innerHTML = '<div class="empty">Nenhum epis\xF3dio dispon\xEDvel.</div>';
  }
  const normTitulo = (n) => semAcento(n).toLowerCase().replace(/\[[^\]]*\]/g, " ").replace(/\((?:[^)]*\b(?:leg|dub|4k|fhd|hd|sd|uhd)\b[^)]*)\)/gi, " ").replace(/\b(4k|uhd|fhd|full ?hd|hd|sd|h ?265|hevc|leg|legendado|dub|dublado|nacional|cinema|cam|ts)\b/g, " ").replace(/[^a-z0-9]+/g, " ").trim();
  const chaveFilme = (it) => "f:" + normTitulo(it.nome);
  const chaveEp = (serieNome, t, ep) => `e:${normTitulo(serieNome)}:${+t || t}:${+ep || ep}`;
  function urlStream(tipo, id, ext) {
    const s = S.sess, base = s.servidor.dns, u = encodeURIComponent(s.usuario), p = encodeURIComponent(s.senha);
    if (tipo === "live") return `${base}/live/${u}/${p}/${id}.m3u8`;
    if (tipo === "vod") return `${base}/movie/${u}/${p}/${id}.${ext || "mp4"}`;
    return `${base}/series/${u}/${p}/${id}.${ext || "mp4"}`;
  }
  function tocarFilme(it, inicio) {
    const k = chaveFilme(it);
    salvarMeta(k, __spreadValues({ t: "vod", id: it.id, nome: it.nome, img: it.img, ext: it.ext, srv: S.sess.servidor.id }, marca18("vod", it)));
    tocar(urlStream("vod", it.id, it.ext), it.nome, false, k, inicio);
  }
  const marca18 = (t, it) => itemAdulto(t, it) ? { adulto: true } : S.data[t] ? { ok18: true } : {};
  const metaEp = (serie, e, temp) => {
    var _a;
    return __spreadProps(__spreadValues({}, marca18("series", serie)), { t: "ep", id: String(e.id), nome: serie.nome, sub: `T${temp} \xB7 E${e.episode_num}`, temp: String(temp), ep: String(e.episode_num), img: ((_a = e.info) == null ? void 0 : _a.movie_image) || serie.img, ext: e.container_extension, srv: S.sess.servidor.id, serie: { t: "series", id: serie.id, nome: serie.nome, img: serie.img } });
  };
  function tocarEpisodio(serie, e, temp, inicio) {
    const nome = `${serie.nome} \xB7 T${temp} E${e.episode_num}`;
    const k = chaveEp(serie.nome, temp, e.episode_num);
    salvarMeta(k, metaEp(serie, e, temp));
    S.epTocado = String(e.id);
    tocar(urlStream("series", e.id, e.container_extension), nome, false, k, inicio);
  }
  S.epsCache = {};
  function guardarEps(serieId, eps) {
    if (serieId != null && eps) S.epsCache[String(serieId)] = eps;
  }
  const listaEps = (eps) => Object.keys(eps || {}).sort((a, b) => +a - +b).flatMap((t) => (eps[t] || []).slice().sort((x, y) => (+x.episode_num || 0) - (+y.episode_num || 0)).map((e) => ({ e, t })));
  async function proximoEp(chave) {
    const p = prog()[chave], m = p && p.meta;
    if (!m || m.t !== "ep" || !m.serie || m.srv && S.sess && m.srv !== S.sess.servidor.id) return null;
    let eps = S.epsCache[String(m.serie.id)];
    if (!eps) {
      try {
        eps = (await xt("get_series_info", { series_id: m.serie.id })).episodes;
        guardarEps(m.serie.id, eps);
      } catch (e) {
        return null;
      }
    }
    const l = listaEps(eps), i = l.findIndex((x) => String(x.e.id) === String(m.id));
    return i >= 0 && l[i + 1] ? { serie: m.serie, e: l[i + 1].e, t: l[i + 1].t } : null;
  }
  async function proximoQualquer(chave) {
    if (String(chave).startsWith("canal:")) {
      const [, sid, n] = String(chave).split(":");
      let d = S.canalDados;
      if (!d) {
        try {
          d = S.canalDados = await (await fetch(CANAL_BASE + "episodios.json?t=" + Math.floor(Date.now() / 6e5), { cache: "no-store" })).json();
        } catch (e2) {
          return null;
        }
      }
      const se = (d.series || []).find((x) => x.id === sid);
      if (!se) return null;
      const i = se.episodios.findIndex((x) => String(x.n) === String(n)), e = i >= 0 && se.episodios[i + 1];
      if (!e) return null;
      const k2 = "canal:" + se.id + ":" + e.n;
      return {
        k: k2,
        nome: `${se.nome} \xB7 Ep. ${e.n} \xB7 ${e.titulo}`,
        url: CANAL_BASE + (S.tv ? e.tv || e.cel : e.cel || e.tv),
        comecar: () => {
          const vs = store.get("canalVistos", {});
          vs[se.id + e.n] = 1;
          store.set("canalVistos", vs);
        }
      };
    }
    const prox = await proximoEp(chave);
    if (!prox) return null;
    const k = chaveEp(prox.serie.nome, prox.t, prox.e.episode_num);
    return {
      k,
      nome: `${prox.serie.nome} \xB7 T${prox.t} E${prox.e.episode_num}`,
      url: urlStream("series", prox.e.id, prox.e.container_extension),
      comecar: () => {
        salvarMeta(k, metaEp(prox.serie, prox.e, prox.t));
        S.epTocado = String(prox.e.id);
      }
    };
  }
  window.__fimVideo = async (chave, dur, pedido) => {
    if (pedido) {
      const px2 = await proximoQualquer(chave);
      if (!px2) {
        N && N.playerCmd ? N.playerCmd("semproximo") : toast("Este \xE9 o \xFAltimo epis\xF3dio.");
        return;
      }
      px2.comecar();
      if (N && N.proximoJa) return N.proximoJa(px2.url, px2.nome, px2.k);
      if (N && N.proximo) return N.proximo(px2.url, px2.nome, px2.k);
      pararContagem();
      const volta = S.voltarAtual;
      tocar(px2.url, px2.nome, false, px2.k, 0);
      S.voltarAtual = volta;
      return;
    }
    const p = prog();
    if (p[chave] && dur > 0) {
      p[chave].pos = dur;
      p[chave].dur = dur;
      p[chave].ts = Date.now();
      store.set("prog", p);
      enviarProgresso(chave);
    }
    const fechar = () => {
      if (N) {
        if (N.playerCmd) N.playerCmd("fechar");
      } else fecharPlayerWeb();
    };
    if (store.get("autoProximo", true) === false) return fechar();
    const px = await proximoQualquer(chave);
    if (!px) return fechar();
    if (N) {
      if (N.proximo) {
        px.comecar();
        N.proximo(px.url, px.nome, px.k);
      }
      return;
    }
    contagemWeb(px.nome, () => {
      px.comecar();
      const volta = S.voltarAtual;
      tocar(px.url, px.nome, false, px.k, 0);
      S.voltarAtual = volta;
    });
  };
  let proxT = null;
  function pararContagem() {
    clearInterval(proxT);
    proxT = null;
    const el = $("#pProx");
    if (el) el.remove();
  }
  function contagemWeb(nome, seguir) {
    pararContagem();
    if (!$("#player").classList.contains("on")) return;
    let s = 10;
    $("#player").insertAdjacentHTML("beforeend", `<div class="p-prox" id="pProx"><small>Pr\xF3ximo epis\xF3dio em <b id="pProxS">${s}</b> s</small><div class="t">${esc(nome)}</div>
    <div class="m-btns"><button class="btn grad fx" id="pProxJa">\u25B6 Assistir agora</button><button class="btn sec fx" id="pProxX">Cancelar</button></div></div>`);
    const ja = () => {
      pararContagem();
      seguir();
    };
    $("#pProxJa").onclick = ja;
    $("#pProxX").onclick = () => {
      pararContagem();
      fecharPlayerWeb();
    };
    setTimeout(() => $("#pProxJa") && $("#pProxJa").focus(), 30);
    proxT = setInterval(() => {
      s--;
      if ($("#pProxS")) $("#pProxS").textContent = s;
      if (s <= 0) ja();
    }, 1e3);
  }
  function lembrarTela(tocando) {
    try {
      if (S.portal || S.kids || !S.sess || !S.perfil || !S.view) return;
      store.set("retomar", { u: S.sess.usuario, perfil: S.perfil.id, view: S.view, stack: S.stack.slice(-8), ts: Date.now(), tocando: !!tocando });
    } catch (e) {
    }
  }
  function retomada(usuario) {
    const r = store.get("retomar", null);
    if (!r || r.u !== usuario || !r.view) return null;
    return Date.now() - r.ts < (r.tocando ? 4 * 36e5 : 30 * 6e4) ? r : null;
  }
  function salvarMeta(chave, meta) {
    const p = prog();
    p[chave] = __spreadProps(__spreadValues({}, p[chave] || { pos: 0, dur: 0 }), { meta, ts: Date.now() });
    store.set("prog", p);
  }
  window.__progresso = (chave, pos, dur) => {
    var _a, _b, _c;
    const p = prog();
    if (!p[chave]) return;
    p[chave].pos = pos;
    p[chave].dur = dur;
    p[chave].ts = Date.now();
    const ks = Object.keys(p).sort((a, b) => p[b].ts - p[a].ts);
    ks.slice(300).forEach((k) => delete p[k]);
    store.set("prog", p);
    enviarProgresso(chave);
    lembrarTela(false);
    const foco = document.activeElement && document.activeElement !== document.body ? document.activeElement : null;
    if (((_a = S.view) == null ? void 0 : _a.view) === "home" && !S.tv) montarFileiras();
    else if (((_b = S.view) == null ? void 0 : _b.view) === "home" && S.tv && S.prevAtual === "home") previa("home");
    if (((_c = S.view) == null ? void 0 : _c.view) === "detalhe") {
      if (S.detEps) S.detEps();
      else render();
    }
    if (foco && !document.body.contains(foco)) setTimeout(focoInicial, 80);
  };
  async function continuar(chave) {
    const p = prog()[chave];
    if (!p) return;
    const m = p.meta, mesmo = !m.srv || m.srv === S.sess.servidor.id;
    if (mesmo) {
      if (m.t === "vod") return tocar(urlStream("vod", m.id, m.ext), m.nome, false, chave, p.pos);
      return tocar(urlStream("series", m.id, m.ext), `${m.nome} \xB7 ${m.sub}`, false, chave, p.pos);
    }
    toast("Procurando neste servidor\u2026");
    try {
      if (m.t === "vod") {
        const d2 = await carregar("vod");
        const it = d2.itens.find((i) => chaveFilme(i) === chave);
        if (!it) return toast("Este filme n\xE3o est\xE1 dispon\xEDvel neste servidor");
        return tocarFilme(it, p.pos);
      }
      const d = await carregar("series");
      const alvo = normTitulo(m.nome);
      const serie = d.itens.find((i) => normTitulo(i.nome) === alvo);
      if (!serie) return toast("Esta s\xE9rie n\xE3o est\xE1 dispon\xEDvel neste servidor");
      const info = await xt("get_series_info", { series_id: serie.id });
      const e = ((info.episodes || {})[m.temp] || []).find((x) => String(+x.episode_num) === String(+m.ep));
      if (!e) return toast("Este epis\xF3dio n\xE3o est\xE1 dispon\xEDvel neste servidor");
      tocarEpisodio(serie, e, m.temp, p.pos);
    } catch (e) {
      toast("N\xE3o foi poss\xEDvel abrir agora");
    }
  }
  let progFila = /* @__PURE__ */ new Set(), progT = null;
  function enviarProgresso(chave) {
    var _a;
    if (!((_a = S.sess) == null ? void 0 : _a.token)) return;
    progFila.add(chave);
    clearTimeout(progT);
    progT = setTimeout(() => {
      const p = prog();
      const pid = S.perfil ? S.perfil.id + "|" : "";
      const itens = [...progFila].filter((k) => p[k]).map((k) => ({ chave: pid + k, dados: p[k], atualizado: p[k].ts }));
      progFila = /* @__PURE__ */ new Set();
      if (itens.length) fn({ acao: "prog_salvar", token: S.sess.token, itens }).catch(() => {
      });
    }, 1500);
  }
  async function baixarProgresso() {
    var _a, _b;
    if (!((_a = S.sess) == null ? void 0 : _a.token)) return;
    try {
      let { itens } = await fn({ acao: "prog_listar", token: S.sess.token });
      const pid = S.perfil ? S.perfil.id + "|" : "";
      itens = (itens || []).filter((i) => pid ? i.chave.startsWith(pid) : !i.chave.includes("|")).map((i) => __spreadProps(__spreadValues({}, i), { chave: i.chave.slice(pid.length) }));
      const p = prog();
      let mudou = false;
      for (const i of itens || []) {
        if (!i.dados || !i.dados.meta) continue;
        if (!p[i.chave] || (p[i.chave].ts || 0) < i.atualizado) {
          p[i.chave] = __spreadProps(__spreadValues({}, i.dados), { ts: i.atualizado });
          mudou = true;
        }
      }
      if (mudou) {
        store.set("prog", p);
        if (((_b = S.view) == null ? void 0 : _b.view) === "home") montarFileiras();
      }
      const nuvem = new Set((itens || []).map((i) => i.chave));
      Object.keys(p).filter((k) => !nuvem.has(k) && p[k].meta && /^[fe]:/.test(k)).slice(0, 50).forEach(enviarProgresso);
    } catch (e) {
    }
  }
  function alternarTelaCheia() {
    const d = document, v = $("#video"), noPlayer = $("#player").classList.contains("on");
    const aviso = () => toast('Esta TV n\xE3o deixa aumentar por aqui. Saia da Coruja e, na tela inicial do Media Station, use "Abrir em tela cheia".', 8e3);
    try {
      if (d.fullscreenElement || d.webkitFullscreenElement) {
        (d.exitFullscreen || d.webkitExitFullscreen).call(d);
        return;
      }
      const antes = innerHeight;
      const alvos = noPlayer && WEB ? [[v, v.requestFullscreen || v.webkitRequestFullscreen || v.webkitEnterFullscreen], [d.documentElement, d.documentElement.requestFullscreen || d.documentElement.webkitRequestFullscreen]] : [[d.documentElement, d.documentElement.requestFullscreen || d.documentElement.webkitRequestFullscreen]];
      const tentar = (i) => {
        if (i >= alvos.length) return aviso();
        const [el, f] = alvos[i];
        if (!f) return tentar(i + 1);
        let r;
        try {
          r = f.call(el);
        } catch (e) {
          return tentar(i + 1);
        }
        const conferir = () => setTimeout(() => {
          if (!(d.fullscreenElement || d.webkitFullscreenElement || v.webkitDisplayingFullscreen) && innerHeight <= antes) tentar(i + 1);
        }, 900);
        if (r && r.then) r.then(conferir, () => tentar(i + 1));
        else conferir();
      };
      tentar(0);
    } catch (e) {
      aviso();
    }
  }
  function telaCheia() {
    if (!WEB || !S.tv || !/Android|AFT|Fire ?TV/i.test(navigator.userAgent)) return;
    const d = document, el = d.documentElement;
    if (d.fullscreenElement || d.webkitFullscreenElement) return;
    try {
      const r = (el.requestFullscreen || el.webkitRequestFullscreen || function() {
      }).call(el);
      if (r && r.catch) r.catch(() => {
      });
    } catch (e) {
    }
  }
  let diagPlayerN = 0;
  function diagWeb(o, aoVivo, d) {
    window.__diagPlayer && window.__diagPlayer({ o, d: d || "", tipo: aoVivo ? "canal" : "filme/serie", ts: !!S.soTs, onde: N ? "windows" : "media-station", modelo: navigator.userAgent.slice(0, 120) });
  }
  window.__diagPlayer = (d) => {
    try {
      if (diagPlayerN++ > 20) return;
      fetch(`${C.SUPABASE_URL}/rest/v1/tv_diag`, {
        method: "POST",
        headers: { apikey: C.SUPABASE_KEY, Authorization: "Bearer " + C.SUPABASE_KEY, "Content-Type": "application/json", Prefer: "return=minimal" },
        body: JSON.stringify({ dados: __spreadValues({ motivo: d.onde ? d.onde + "-player" : "apk-player", versao: versaoApp(), cod: store.get("tvcod", "") || S.codigo || store.get("codigo", "") || "" }, d) })
      }).catch(() => {
      });
    } catch (e) {
    }
  };
  if (WEB) {
    const diag = (motivo) => {
      try {
        fetch(`${C.SUPABASE_URL}/rest/v1/tv_diag`, {
          method: "POST",
          headers: { apikey: C.SUPABASE_KEY, Authorization: "Bearer " + C.SUPABASE_KEY, "Content-Type": "application/json", Prefer: "return=minimal" },
          body: JSON.stringify({ dados: { motivo, ua: navigator.userAgent, w: innerWidth, h: innerHeight, sw: screen.width, sh: screen.height, dpr: devicePixelRatio, topo: window.top === window, tv: !!S.tv, cod: store.get("tvcod", ""), vv: window.visualViewport ? [visualViewport.width, visualViewport.height, visualViewport.scale] : null, doc: [document.documentElement.clientWidth, document.documentElement.clientHeight], css: (document.querySelector('link[href*="app.css"]') || {}).href || "", tela: (document.querySelector(".screen.on") || {}).id || "", ks: (() => {
            const r = $("#kSair") && $("#kSair").getBoundingClientRect();
            return r ? [Math.round(r.left), Math.round(r.top), Math.round(r.width)] : null;
          })() } })
        }).catch(() => {
        });
      } catch (e) {
      }
    };
    setTimeout(() => diag("inicio"), 4e3);
    window.diagTv = diag;
    let jaRes = 0;
    addEventListener("resize", () => {
      if (jaRes++ < 2) setTimeout(() => diag("resize"), 800);
    });
    ["keydown", "click"].forEach((ev) => addEventListener(ev, telaCheia, true));
    const redesenhar = () => setTimeout(() => {
      document.body.style.display = "none";
      void document.body.offsetHeight;
      document.body.style.display = "";
      dispatchEvent(new Event("resize"));
    }, 120);
    ["fullscreenchange", "webkitfullscreenchange"].forEach((ev) => document.addEventListener(ev, redesenhar));
  }
  const barraPropria = () => !!S.tv && !(N && N.play);
  function tocar(url, titulo, aoVivo, chave, inicio) {
    if (S.portal) return toast("No celular fica s\xF3 a sua conta. Os canais s\xE3o na TV.");
    lembrarTela(true);
    if (N && N.play) return N.play(url, titulo || "", !!aoVivo, chave || "", inicio || 0);
    const viaApp = (x) => N && N.streamBase ? N.streamBase() + encodeURIComponent(x) : x;
    $("#pTitle").textContent = titulo || "";
    const v = $("#video");
    S.webChave = chave;
    S.webAoVivo = !!aoVivo;
    $("#player").classList.add("on");
    const deOnde = document.activeElement && !document.activeElement.closest("#modal, #player") ? document.activeElement : null;
    S.voltarAtual = S.voltarPara || (deOnde ? () => {
      if (document.body.contains(deOnde)) {
        deOnde.focus();
        deOnde.scrollIntoView({ block: "nearest" });
      }
    } : null);
    S.voltarPara = null;
    if (S.tv) {
      v.controls = false;
      v.tabIndex = -1;
      setTimeout(() => {
        const b = $("#player [data-back]");
        b && b.focus();
      }, 300);
    }
    $("#pCheia").classList.add("hidden");
    $("#pCheia").onclick = alternarTelaCheia;
    aplicarAjusteVideo(v);
    prepararTransmitir(v);
    prepararBarra(v, !!aoVivo);
    if (barraPropria() && store.get("dicaVoltar", 0) < 3) {
      store.set("dicaVoltar", store.get("dicaVoltar", 0) + 1);
      setTimeout(() => toast(N ? "Para sair do canal ou filme, aperte Esc ou clique em \u2190 Voltar" : "Para sair do canal ou filme, aperte VOLTAR no controle", 4e3), 1500);
    }
    limparPlayerWeb();
    const comecar = () => {
      v.onloadedmetadata = () => {
        if (inicio) v.currentTime = inicio / 1e3;
      };
      const tentativas = [];
      if (/\.m3u8($|\?)/.test(url)) {
        const urlTs = viaApp(url.replace(/\.m3u8($|\?)/, ".ts$1"));
        if (S.tsNativoRuim === void 0) S.tsNativoRuim = !/Tizen|Web0S|webOS/i.test(navigator.userAgent) || store.get("tsNativoRuim", false);
        if (S.soTs === void 0 && store.get("soTs", false)) S.soTs = true;
        const ts = () => (S.tsNativoRuim ? Promise.reject() : viaTsNativo(v, urlTs)).catch(() => {
          if (!S.tsNativoRuim) {
            S.tsNativoRuim = true;
            store.set("tsNativoRuim", true);
          }
          return respiro(v, 1500).then(() => viaTs(v, urlTs));
        });
        if (aoVivo && S.soTs) tentativas.push(ts);
        if (!v.canPlayType("application/vnd.apple.mpegurl")) tentativas.push(() => viaHls(v, viaApp(url)).catch((e) => {
          if (aoVivo && e && e.lista) {
            S.soTs = true;
            store.set("soTs", true);
          }
          throw e;
        }));
        if (!(aoVivo && S.soTs)) tentativas.push(() => viaNativo(v, viaApp(url), aoVivo ? 9e3 : 0).catch((e) => {
          if (aoVivo) {
            S.soTs = true;
            store.set("soTs", true);
          }
          throw e;
        }));
        if (aoVivo && !S.soTs) tentativas.push(ts);
      } else tentativas.push(() => viaNativo(v, viaApp(url)));
      let n = 0;
      const gen = S.playGen = (S.playGen || 0) + 1;
      S.tentando = true;
      const proxima = () => {
        if (gen !== S.playGen) return;
        if (n >= tentativas.length) {
          S.tentando = false;
        }
        if (n >= tentativas.length) {
          diagWeb("erro", aoVivo);
          toast(aoVivo ? "Este canal n\xE3o abriu agora. Tente outro canal ou volte mais tarde." : "Este conte\xFAdo n\xE3o abriu agora. Tente outra qualidade ou volte mais tarde.", 4e3);
          return setTimeout(() => {
            if ($("#player").classList.contains("on") && v.currentTime < 0.5) fecharPlayerWeb();
          }, 3500);
        }
        const at = tentativas[n++];
        (n > 1 ? respiro(v, 1200) : Promise.resolve()).then(() => gen === S.playGen && at()).then(() => {
          if (gen === S.playGen) S.tentando = false;
        }).catch(proxima);
      };
      S.webFalhou = proxima;
      proxima();
    };
    comecar();
    let ultimo = -1, paradoDesde = Date.now(), religou = 0;
    clearInterval(S.vigiaT);
    S.vigiaT = setInterval(() => {
      if (!$("#player").classList.contains("on")) return clearInterval(S.vigiaT);
      if (v.paused && v.currentTime > 0.5) {
        paradoDesde = Date.now();
        return;
      }
      if (v.currentTime !== ultimo) {
        ultimo = v.currentTime;
        paradoDesde = Date.now();
        return;
      }
      if (S.tentando && Date.now() - paradoDesde < 4e4) return;
      if (Date.now() - paradoDesde < (v.currentTime > 0.5 ? 2e4 : 3e4)) return;
      paradoDesde = Date.now();
      diagWeb("travado", aoVivo, (v.currentTime > 0.5 ? "parou no meio" : "nunca come\xE7ou") + " religou=" + religou);
      if (aoVivo && religou < 3) {
        religou++;
        limparPlayerWeb();
        setTimeout(() => {
          if ($("#player").classList.contains("on")) comecar();
        }, 3e3);
      } else if (!aoVivo && religou < 1) {
        religou++;
        const pos = v.currentTime;
        limparPlayerWeb();
        if (pos > 1) inicio = Math.floor(pos * 1e3);
        setTimeout(() => {
          if ($("#player").classList.contains("on")) comecar();
        }, 3e3);
      } else toast("A conex\xE3o est\xE1 lenta. Se n\xE3o voltar, tente outra qualidade.", 4e3);
    }, 5e3);
    setTimeout(() => $("#player .player-back").focus(), 50);
  }
  const AJUSTES_VIDEO = [["contain", "Normal"], ["cover", "Preencher a tela"], ["fill", "Esticar"]];
  function aplicarAjusteVideo(v) {
    const i = Math.max(0, AJUSTES_VIDEO.findIndex((a) => a[0] === store.get("ajusteVideo", "contain")));
    v.style.objectFit = AJUSTES_VIDEO[i][0];
    return AJUSTES_VIDEO[i][1];
  }
  function trocarAjusteVideo() {
    const i = Math.max(0, AJUSTES_VIDEO.findIndex((a) => a[0] === store.get("ajusteVideo", "contain")));
    store.set("ajusteVideo", AJUSTES_VIDEO[(i + 1) % AJUSTES_VIDEO.length][0]);
    toast("Imagem: " + aplicarAjusteVideo($("#video")), 1800);
  }
  function prepararBarra(v, aoVivo) {
    if (!$("#pBar")) {
      $("#player").insertAdjacentHTML("beforeend", `<div class="p-bar" id="pBar"><div class="p-linha" id="pLinha"><i></i></div><div class="p-row">
      <div class="p-btns"><button class="btn glass fx p-live" id="pCanalMenos">\u25BC Canal</button><button class="btn glass fx p-vod" id="pVolta">\u23EA 10 s</button><button class="btn grad fx" id="pPlay">\u23F8 Pausar</button><button class="btn glass fx p-vod" id="pAvanca">10 s \u23E9</button><button class="btn glass fx p-vod p-ep" id="pProxEp">\u23ED Pr\xF3ximo epis\xF3dio</button><button class="btn glass fx p-live" id="pCanalMais">\u25B2 Canal</button><button class="btn glass fx p-live" id="pQual">\u2699 Qualidade</button><button class="btn glass fx p-live" id="pReg">\u{1F4CD} Regi\xE3o</button></div>
      <div class="p-tempo" id="pTempo"></div>
      <div class="p-btns p-dir"><button class="btn glass fx" id="pTela">\u{1F5BC} Imagem</button><button class="btn glass fx" id="pCheiaB">\u26F6 Tela cheia</button></div></div></div>`);
      $("#pCanalMais").onclick = () => {
        window.__zap && window.__zap(1);
        mostrarBarra();
      };
      $("#pCanalMenos").onclick = () => {
        window.__zap && window.__zap(-1);
        mostrarBarra();
      };
      $("#pPlay").onclick = () => {
        alternarPausa();
        mostrarBarra();
      };
      $("#pQual").onclick = () => {
        window.__qualidade();
        mostrarBarra();
      };
      $("#pReg").onclick = () => {
        window.__regiao();
        mostrarBarra();
      };
      $("#pVolta").onclick = () => {
        v.currentTime = Math.max(0, v.currentTime - 10);
        mostrarBarra();
      };
      $("#pProxEp").onclick = () => {
        if (S.webChave) window.__fimVideo(S.webChave, 0, true);
      };
      $("#pAvanca").onclick = () => {
        if (v.duration) v.currentTime = Math.min(v.duration - 1, v.currentTime + 10);
        mostrarBarra();
      };
      $("#pTela").onclick = () => {
        trocarAjusteVideo();
        mostrarBarra();
      };
      $("#pCheiaB").onclick = () => {
        alternarTelaCheia();
        mostrarBarra();
      };
      $("#pLinha").onclick = (e) => {
        if (!v.duration || S.webAoVivo) return;
        const r = e.currentTarget.getBoundingClientRect();
        v.currentTime = Math.max(0, Math.min(v.duration - 1, (e.clientX - r.left) / r.width * v.duration));
        mostrarBarra();
      };
      const rotulo = () => {
        if ($("#pPlay")) $("#pPlay").textContent = v.paused ? "\u25B6 Continuar" : "\u23F8 Pausar";
      };
      v.addEventListener("play", rotulo);
      v.addEventListener("pause", () => {
        rotulo();
        if (barraPropria() && $("#player").classList.contains("on")) mostrarBarra();
      });
      v.addEventListener("timeupdate", () => {
        if ($("#player").classList.contains("ctl")) tempoBarra(v);
      });
      let ultimo = 0;
      $("#player").addEventListener("mousemove", () => {
        const t = Date.now();
        if (t - ultimo > 300 && barraPropria()) {
          ultimo = t;
          mostrarBarra();
        }
      });
      v.addEventListener("click", () => {
        if (!barraPropria()) return;
        alternarPausa();
        mostrarBarra();
      });
      v.addEventListener("dblclick", () => {
        if (barraPropria()) alternarTelaCheia();
      });
    }
    $("#pBar").classList.toggle("vivo", !!aoVivo);
    {
      const pm = (prog()[S.webChave] || {}).meta;
      $("#pBar").classList.toggle("ep", !aoVivo && (!!pm && pm.t === "ep" || String(S.webChave || "").startsWith("canal:")));
    }
    if (aoVivo) rotQual();
    $("#pBar").classList.toggle("hidden", !barraPropria());
    $("#player").classList.toggle("mouse", !!N);
    $("#player").classList.remove("ctl");
    if (barraPropria()) setTimeout(() => mostrarBarra(true), 400);
  }
  function tempoBarra(v) {
    const el = $("#pTempo");
    if (!el) return;
    const f = (x) => {
      x = Math.max(0, Math.floor(x || 0));
      const h = Math.floor(x / 3600), m = Math.floor(x % 3600 / 60), s = x % 60;
      return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(s).padStart(2, "0");
    };
    el.innerHTML = S.webAoVivo ? '<span class="p-aovivo">\u25CF AO VIVO</span>' : v.duration ? `${f(v.currentTime)} / ${f(v.duration)}` : "";
    const ln = $("#pLinha");
    if (ln) {
      ln.classList.toggle("hidden", !!S.webAoVivo || !v.duration);
      ln.firstChild.style.width = (v.duration ? Math.min(100, v.currentTime / v.duration * 100) : 0) + "%";
    }
  }
  function alternarPausa() {
    const v = $("#video");
    if (v.paused) {
      const r = v.play();
      if (r && r.catch) r.catch(() => {
      });
    } else v.pause();
  }
  function mostrarBarra(focar) {
    const p = $("#player");
    if (!p.classList.contains("on") || !barraPropria()) return;
    p.classList.add("ctl");
    tempoBarra($("#video"));
    if (focar || !p.contains(document.activeElement)) {
      const b = $("#pPlay");
      b && b.focus();
    }
    clearTimeout(S.barT);
    S.barT = setTimeout(() => {
      if (!$("#video").paused && !$("#modal").classList.contains("on")) p.classList.remove("ctl");
    }, 5e3);
  }
  function prepararTransmitir(v) {
    if (!$("#pCast")) $("#pCheia").insertAdjacentHTML("afterend", '<button class="btn glass fx player-cast hidden" id="pCast">\u{1F4FA} Transmitir</button>');
    const b = $("#pCast");
    b.classList.add("hidden");
    if (!WEB || S.tv) return;
    if (v.webkitShowPlaybackTargetPicker && window.WebKitPlaybackTargetAvailabilityEvent) {
      if (!v._castOk) {
        v._castOk = 1;
        v.addEventListener("webkitplaybacktargetavailabilitychanged", (e) => {
          if ($("#player").classList.contains("on")) b.classList.toggle("hidden", e.availability !== "available");
        });
      }
      b.onclick = () => {
        try {
          v.webkitShowPlaybackTargetPicker();
        } catch (e) {
        }
      };
    } else if (v.remote && v.remote.watchAvailability) {
      const olhar = () => {
        try {
          v.remote.cancelWatchAvailability().catch(() => {
          });
        } catch (e) {
        }
        try {
          v.remote.watchAvailability((ok) => b.classList.toggle("hidden", !ok)).catch(() => b.classList.add("hidden"));
        } catch (e) {
        }
      };
      v.addEventListener("playing", olhar, { once: true });
      b.onclick = () => {
        try {
          v.remote.prompt().catch(() => {
          });
        } catch (e) {
        }
      };
    }
  }
  const carregarLib = (glob, src) => window[glob] ? Promise.resolve() : new Promise((ok, erro) => {
    const sc = document.createElement("script");
    sc.src = src;
    sc.onload = ok;
    sc.onerror = erro;
    document.head.appendChild(sc);
  });
  function respiro(v, ms) {
    if (S.hls) {
      try {
        S.hls.destroy();
      } catch (e) {
      }
      S.hls = null;
    }
    if (S.ts) {
      try {
        S.ts.destroy();
      } catch (e) {
      }
      S.ts = null;
    }
    try {
      v.removeAttribute("src");
      v.load();
    } catch (e) {
    }
    if (N && N.pararVideo) N.pararVideo();
    return new Promise((r) => setTimeout(r, ms));
  }
  function viaTsNativo(v, url) {
    return new Promise((ok, erro) => {
      let feito = false;
      const fim = (bom) => {
        if (feito) return;
        feito = true;
        clearTimeout(t);
        v.removeEventListener("playing", tocando);
        v.onerror = null;
        if (bom) ok();
        else {
          v.removeAttribute("src");
          v.load();
          erro(new Error("ts nativo"));
        }
      };
      const tocando = () => fim(true);
      const t = setTimeout(() => fim(false), 8e3);
      v.addEventListener("playing", tocando);
      v.onerror = () => fim(false);
      v.src = url;
      v.play().catch((e) => {
        if (!(e && e.name === "NotAllowedError")) fim(false);
      });
    });
  }
  function viaNativo(v, url, ms) {
    return new Promise((ok, erro) => {
      let feito = false;
      const fim = (bom) => {
        if (feito) return;
        feito = true;
        clearTimeout(t);
        v.onerror = null;
        if (bom) ok();
        else {
          v.removeAttribute("src");
          v.load();
          erro(new Error("nativo"));
        }
      };
      const t = ms ? setTimeout(() => {
        if (v.currentTime < 0.2 && v.readyState < 3) fim(false);
        else fim(true);
      }, ms) : 0;
      v.onerror = () => fim(false);
      v.src = url;
      v.play().then(() => {
        if (!ms) fim(true);
        else if (v.currentTime > 0 || v.readyState >= 3) fim(true);
      }).catch((e) => e && e.name === "NotAllowedError" ? fim(true) : fim(false));
      if (ms) v.addEventListener("playing", function pl() {
        v.removeEventListener("playing", pl);
        fim(true);
      });
    });
  }
  async function viaHls(v, url) {
    await carregarLib("Hls", "lib/hls.min.js");
    if (!window.Hls.isSupported()) throw new Error("sem hls");
    return new Promise((ok, erro) => {
      const h = S.hls = new Hls({ lowLatencyMode: false, enableWorker: true, backBufferLength: 10, maxBufferLength: 30, maxMaxBufferLength: 60, liveSyncDurationCount: 4, maxBufferSize: 40 * 1e3 * 1e3, capLevelToPlayerSize: true, startFragPrefetch: true, fragLoadingMaxRetry: 6, manifestLoadingMaxRetry: 4, levelLoadingMaxRetry: 4 });
      h.on(Hls.Events.MANIFEST_PARSED, () => {
        v.play().catch(() => {
        });
        ok();
      });
      let tentou = 0;
      h.on(Hls.Events.ERROR, (_, d) => {
        if (!d.fatal) return;
        if (/manifest/i.test(d.details || "")) {
          h.destroy();
          S.hls = null;
          const e = new Error(d.details);
          e.lista = true;
          return erro(e);
        }
        if (tentou < 3 && d.type === Hls.ErrorTypes.MEDIA_ERROR) {
          tentou++;
          return h.recoverMediaError();
        }
        if (tentou < 3 && d.type === Hls.ErrorTypes.NETWORK_ERROR) {
          tentou++;
          return setTimeout(() => h.startLoad(), 1e3);
        }
        h.destroy();
        S.hls = null;
        erro();
      });
      h.loadSource(url);
      h.attachMedia(v);
    });
  }
  async function viaTs(v, url) {
    for (let i = 0; ; i++) {
      try {
        return await viaTs1(v, url);
      } catch (e) {
        if (!(e && e.ocupado) || i >= 2 || !$("#player").classList.contains("on")) throw e;
        await new Promise((r) => setTimeout(r, 3e3));
      }
    }
  }
  async function viaTs1(v, url) {
    await carregarLib("mpegts", "lib/mpegts.js");
    if (!window.mpegts.isSupported()) throw new Error("sem mpegts");
    return new Promise((ok, erro) => {
      const pl = S.ts = mpegts.createPlayer({ type: "mpegts", isLive: true, url }, { enableStashBuffer: true, stashInitialSize: 512 * 1024, liveBufferLatencyChasing: false, lazyLoad: false, autoCleanupSourceBuffer: true });
      pl.on(mpegts.Events.MEDIA_INFO, (mi) => console.log("MPEGTS_INFO video=" + (mi && mi.videoCodec) + " audio=" + (mi && mi.audioCodec) + " " + (mi && mi.width) + "x" + (mi && mi.height)));
      pl.on(mpegts.Events.ERROR, (t, d, info) => {
        console.log("MPEGTS_ERRO " + t + " " + d + " " + JSON.stringify(info || {}).slice(0, 160));
        pl.destroy();
        S.ts = null;
        const e = new Error(d);
        e.ocupado = !!(info && (info.code === 503 || info.code === 429));
        erro(e);
      });
      pl.attachMediaElement(v);
      pl.load();
      setTimeout(() => {
        if (S.ts === pl && v.currentTime < 0.5) console.log("MPEGTS_PARADO ready=" + v.readyState + " net=" + v.networkState + " err=" + (v.error && v.error.code) + " buf=" + (v.buffered.length ? v.buffered.end(0).toFixed(1) : 0) + " " + JSON.stringify(pl.statisticsInfo || {}).slice(0, 160));
      }, 12e3);
      Promise.resolve(pl.play()).then(ok).catch(() => ok());
    });
  }
  function limparPlayerWeb() {
    const v = $("#video");
    pararContagem();
    if (S.hls) {
      try {
        S.hls.destroy();
      } catch (e) {
      }
      S.hls = null;
    }
    if (S.ts) {
      try {
        S.ts.destroy();
      } catch (e) {
      }
      S.ts = null;
    }
    v.onerror = null;
    v.pause();
    v.removeAttribute("src");
    v.load();
    if (N && N.pararVideo) N.pararVideo();
  }
  function fecharPlayerWeb() {
    clearTimeout(S.usoT);
    const v = $("#video");
    if (!$("#player").classList.contains("on")) return;
    if (S.webChave && v.duration) window.__progresso(S.webChave, Math.floor(v.currentTime * 1e3), Math.floor(v.duration * 1e3));
    limparPlayerWeb();
    clearInterval(S.vigiaT);
    $("#player").classList.remove("on", "ctl");
    clearTimeout(S.barT);
    focoInicial();
    lembrarTela(false);
    const volta = S.voltarAtual;
    S.voltarAtual = null;
    if (volta) setTimeout(volta, 80);
  }
  let saindoWeb = false, ultimoBack = 0, marcaValida = false, marcas = 0;
  const marcaHistorico = () => {
    try {
      history.pushState({ cc: "app" }, "");
      marcas++;
    } catch (e) {
    }
  };
  if (WEB) {
    marcaHistorico();
    const comGesto = (e) => {
      if (saindoWeb || marcaValida) return;
      if (e.type === "keydown" && (e.keyCode === 10009 || e.keyCode === 461 || e.key === "Escape" || e.key === "GoBack" || e.key === "BrowserBack" || e.key === "Backspace")) return;
      marcaValida = true;
      marcaHistorico();
    };
    ["keydown", "mousedown", "touchstart"].forEach((ev) => addEventListener(ev, comGesto, true));
    addEventListener("popstate", () => {
      if (saindoWeb) return;
      marcas = Math.max(0, marcas - 1);
      marcaValida = false;
      marcaHistorico();
      if (Date.now() - ultimoBack < 700) return;
      voltar();
    });
  }
  function sairWeb() {
    saindoWeb = true;
    try {
      history.go(-(marcas + 1));
    } catch (e) {
    }
  }
  $("#player [data-back]").onclick = fecharPlayerWeb;
  $("#video").addEventListener("ended", () => {
    const v = $("#video");
    if (!S.webAoVivo && S.webChave) window.__fimVideo(S.webChave, Math.floor((v.duration || 0) * 1e3));
  });
  const resumo = (it) => ({ t: it.t, id: it.id, nome: it.nome, img: it.img, tag: it.tag, nota: it.nota, ext: it.ext, added: it.added, vars: it.vars });
  function alternarFav(it) {
    const k = chaveItem(it);
    let f = favs();
    const tem = f.some((x) => chaveItem(x) === k);
    f = tem ? f.filter((x) => chaveItem(x) !== k) : [resumo(it), ...f].slice(0, 300);
    store.set("favs", f);
    toast(tem ? "Removido dos favoritos" : "Adicionado aos favoritos \u2B50");
    return !tem;
  }
  function addRecente(it, zapeando) {
    if (itemAdulto(tipoDe(it), it)) return;
    const k = chaveItem(it);
    store.set("recentes", [resumo(it), ...recentes().filter((x) => chaveItem(x) !== k)].slice(0, 60));
    clearTimeout(S.usoT);
    if (!zapeando) contarUso(it);
    else S.usoT = setTimeout(() => contarUso(it), 9e4);
  }
  const chaveUso = (it) => it.t === "live" || tipoDe(it) === "live" ? "live:" + chaveTv(it.nome || "") : chaveItem(it);
  function contarUso(it) {
    const u = __spreadValues({}, store.get("uso", {})), k = chaveUso(it), agora = Date.now(), a = u[k] || [0, 0];
    if (agora - a[1] < 6e4) return;
    u[k] = [a[0] + 1, agora];
    const ks = Object.keys(u);
    if (ks.length > 400) ks.sort((x, y) => u[x][1] - u[y][1]).slice(0, ks.length - 400).forEach((x) => delete u[x]);
    store.set("uso", u);
  }
  function pontosUso(it) {
    const a = store.get("uso", {})[chaveUso(it)];
    if (!a) return 0;
    const dias = (Date.now() - a[1]) / 864e5;
    return a[0] * Math.pow(0.5, dias / 30);
  }
  function lembrar(nome, fn2) {
    const u = store.get("uso", {}), r = recentes(), chave = [
      S.perfil && S.perfil.id,
      Object.keys(u).length,
      r.length,
      r[0] && chaveItem(r[0]),
      Object.keys(prog()).length,
      S.data.vod && S.data.vod.itens.length,
      S.data.series && S.data.series.itens.length
    ].join("|");
    S.lembra = S.lembra || {};
    const c = S.lembra[nome];
    if (c && c.k === chave) return c.v;
    const v = fn2();
    S.lembra[nome] = { k: chave, v };
    return v;
  }
  function maisVistosPrimeiro(lista) {
    const rec = /* @__PURE__ */ new Map();
    recentes().forEach((r, i) => {
      const k = chaveUso(r);
      if (!rec.has(k)) rec.set(k, 0.6 / (1 + i));
    });
    if (!Object.keys(store.get("uso", {})).length && !rec.size) return lista;
    const pts = /* @__PURE__ */ new Map();
    lista.forEach((i) => {
      const p = pontosUso(i) + (rec.get(chaveUso(i)) || 0);
      if (p > 0.05) pts.set(i, p);
    });
    if (!pts.size) return lista;
    return [...[...pts.keys()].sort((a, b) => pts.get(b) - pts.get(a)), ...lista.filter((i) => !pts.has(i))];
  }
  function telaFav(v) {
    v.innerHTML = `<div class="cat-head"><h1>Favoritos</h1></div><div class="grid" id="grade"></div>`;
    gradeInfinita($("#grade"), favs(), (i) => cartaoPoster(i));
    if (!favs().length) $("#grade").innerHTML = '<div class="empty">Voc\xEA ainda n\xE3o favoritou nada.<br>Use o bot\xE3o \u2606 Favoritar em um filme, s\xE9rie ou canal.</div>';
  }
  function telaRec(v) {
    const cont = listaContinuar();
    v.innerHTML = `${cont.length ? `<section class="row"><h2>Continuar assistindo</h2><div class="rail">${cont.map(cartaoLargo).join("")}</div></section>` : ""}
    <div class="cat-head"><h1>Vistos recentemente</h1></div><div class="grid" id="grade"></div>`;
    ligarCartoes(v, itemPorChave);
    gradeInfinita($("#grade"), semAdulto(recentes()), (i) => cartaoPoster(i));
    if (!semAdulto(recentes()).length) $("#grade").innerHTML = '<div class="empty">Nada assistido ainda.</div>';
  }
  function telaBusca(v) {
    v.innerHTML = `<div class="cat-head"><input class="inp fx" id="qBusca" placeholder="Digite o nome do canal, filme ou s\xE9rie" autocomplete="off"></div><div id="qRes"><div class="empty">Comece a digitar para buscar.</div></div>`;
    let t;
    $("#qBusca").oninput = (e) => {
      clearTimeout(t);
      t = setTimeout(() => buscar(e.target.value), 300);
    };
    setTimeout(() => $("#qBusca").focus(), 80);
  }
  async function buscar(q) {
    q = q.trim().toLowerCase();
    const el = $("#qRes");
    if (!el) return;
    if (q.length < 2) {
      el.innerHTML = '<div class="empty">Digite pelo menos 2 letras.</div>';
      return;
    }
    el.innerHTML = '<div class="loading"><span class="spin"></span> Buscando\u2026</div>';
    const [l, f, s] = await Promise.all(["live", "vod", "series"].map((t) => carregar(t).catch(() => null)));
    const ach = (d) => d ? d.itens.filter((i) => !i.adulto && (i.nl || (i.nl = i.nome.toLowerCase())).includes(q)).slice(0, 40) : [];
    const grupos = [["Canais", ach(l)], ["Filmes", ach(f)], ["S\xE9ries", ach(s)]].filter((g) => g[1].length);
    if (!$("#qRes")) return;
    el.innerHTML = grupos.length ? grupos.map(([t, it]) => `<section class="row"><h2>${t} <small>${it.length}</small></h2><div class="rail">${it.map((i) => cartaoPoster(i)).join("")}</div></section>`).join("") : '<div class="empty">Nada encontrado.</div>';
    ligarCartoes(el, itemPorChave);
  }
  function telaConfig(v) {
    var _a;
    const s = S.sess, ui = s.user_info || {};
    const venc = ((_a = s.cliente) == null ? void 0 : _a.vencimento) || (ui.exp_date ? new Date(ui.exp_date * 1e3).toISOString().slice(0, 10) : "");
    const idAp = S.codigo || store.get("codigo", "") || "\u2014";
    const nova = S.cfg.app.versao_atual && versaoMenor(versaoApp(), S.cfg.app.versao_atual);
    const mobile = document.body.classList.contains("mobile");
    v.innerHTML = `<div class="settings"><h1>Ajustes</h1>
  ${mobile ? `<div class="set"><h3>${ic("star")} Atalhos</h3><div class="d-btns" style="justify-content:flex-start">
    <button class="btn sec fx" data-go="fav">${ic("star")} Favoritos</button><button class="btn sec fx" data-go="rec">${ic("clock")} Recentes</button><button class="btn sec fx" id="cPerfis">${ic("user")} Trocar perfil</button></div></div>` : ""}
  <div class="set"><h3>${ic("user")} Minha conta</h3>
    <div class="set-row"><div><b>Usu\xE1rio</b><p>${s.teste ? "Teste gr\xE1tis" : esc(s.usuario)}</p></div><div><b>Assinatura ativa at\xE9</b><p>${dataBR(venc)}</p></div><div><b>Telas simult\xE2neas</b><p>${esc(ui.max_connections || "\u2014")}</p></div></div>
    <div class="set-row"><div><b>Tela</b><p>Se o controle n\xE3o andar ou a tela ficar pequena, troque aqui.</p></div><div class="d-btns" style="justify-content:flex-end"><button class="btn ${S.tv ? "grad" : "sec"} fx" id="cModoTv">\u{1F4FA} TV</button><button class="btn ${S.tv ? "sec" : "grad"} fx" id="cModoCel">\u{1F4F1} Celular</button></div></div>
    ${S.tv || document.body.classList.contains("mobile") ? `<div class="set-row"><div><b>Tamanho da tela</b><p>A imagem passa da borda da tela ou sobra espa\xE7o? Ajuste aqui (agora em ${tamanhoTela()}%).</p></div><button class="btn sec fx" id="cTela">\u26F6 Ajustar tela</button></div>` : ""}
    ${WEB && S.tv ? `<div class="set-row"><div><b>Conta no celular</b><p>Abra a sua conta no celular para pagar, mandar comprovante e pedir filmes.</p></div><button class="btn sec fx" id="cCel">\u{1F4F1} Abrir no celular</button></div>` : ""}
    <div class="set-row"><div><b>Renovar plano</b><p>Pix com QR Code, comprovante e pedidos de conte\xFAdo.</p></div><button class="btn grad fx" id="cRen">${ic("card")} Minha conta</button></div>
    <div class="set-row"><div><b>Sair da conta</b><p>Desconecta este aparelho.</p></div><button class="btn sec fx" id="cSair">${ic("logout")} Sair</button></div></div>
  <div class="set"><h3>${ic("shield")} Controle dos pais</h3>
    <div class="set-row"><div><b>PIN</b><p>Protege conte\xFAdo adulto e a sa\xEDda do modo Kids. O PIN inicial \xE9 0000.</p></div><button class="btn sec fx" id="cPin">Alterar PIN</button></div></div>
  <div class="set"><h3>${ic("clock")} Hist\xF3rico</h3>
    <div class="set-row"><div><b>Limpar hist\xF3rico</b><p>Apaga "Continuar assistindo" e "Recentes" deste aparelho. Os favoritos continuam.</p></div><button class="btn sec fx" id="cHist">Limpar</button></div></div>
  <div class="set"><h3>${ic("refresh")} Conte\xFAdo</h3>
    <div class="set-row"><div><b>Atualizar lista</b><p>Busca de novo canais, filmes e s\xE9ries no servidor.</p></div><button class="btn sec fx" id="cAtu">${ic("refresh")} Atualizar</button></div></div>
  <div class="set"><h3>${ic("play")} S\xE9ries</h3>
    <div class="set-row"><div><b>Pr\xF3ximo epis\xF3dio autom\xE1tico</b><p>Quando um epis\xF3dio acaba, o pr\xF3ximo come\xE7a sozinho em 10 segundos.</p></div><button class="btn sec fx" id="cAuto">${store.get("autoProximo", true) === false ? "Desligado" : "Ligado"}</button></div></div>
  <div class="set"><h3>${ic("info")} Aparelho e suporte</h3>
    <div class="set-row"><div><b>C\xF3digo do aparelho</b><div class="devid">${esc(idAp)}</div><p>${esc(S.cfg.app.suporte_texto || "")}</p></div>
    <button class="btn zap fx" id="cZap">${ic("zap")} Falar no WhatsApp</button></div>
    <div class="set-row fx" tabindex="0"><div><b>Vers\xE3o do app</b><p>${esc(versaoApp())}${nova ? ` \xB7 nova vers\xE3o ${esc(S.cfg.app.versao_atual)} dispon\xEDvel` : ""}</p></div>${nova ? '<button class="btn grad fx" id="cVer">Atualizar app</button>' : ""}</div></div>
  </div>`;
    $$("[data-go]", v).forEach((b) => b.onclick = () => ir(b.dataset.go));
    if ($("#cCel")) $("#cCel").onclick = abrirCelular;
    if ($("#cPerfis")) $("#cPerfis").onclick = () => telaPerfis();
    $("#cRen").onclick = () => ir("conta");
    $("#cModoTv").onclick = () => {
      store.set("modoTela", "tv");
      location.reload();
    };
    $("#cModoCel").onclick = () => {
      store.set("modoTela", "cel");
      location.reload();
    };
    $("#cSair").onclick = () => {
      store.del("login");
      S.sess = null;
      S.data = {};
      S.stack = [];
      clearInterval(apTimer);
      abrirLogin();
    };
    $("#cPin").onclick = () => pin() ? pedirPin("PIN atual", () => novoPin()) : novoPin();
    $("#cHist").onclick = () => {
      store.del("prog");
      store.del("recentes");
      toast("Hist\xF3rico limpo");
    };
    if ($("#cTela")) $("#cTela").onclick = ajustarTela;
    $("#cAuto").onclick = () => {
      const liga = store.get("autoProximo", true) === false;
      store.set("autoProximo", liga);
      $("#cAuto").textContent = liga ? "Ligado" : "Desligado";
    };
    $("#cAtu").onclick = () => {
      S.data = {};
      toast("Atualizando a lista\u2026");
      ["live", "vod", "series"].forEach((t) => carregar(t).catch(() => {
      }));
    };
    $("#cZap").onclick = () => zap(`Ol\xE1! Preciso de ajuda com o app Coruja Connecta. Usu\xE1rio: ${s.usuario} \xB7 ID: ${idAp}`);
    if ($("#cVer")) $("#cVer").onclick = () => telaAtualizar(false);
  }
  function novoPin(depois, titulo = "Novo PIN", texto = "Escolha 4 n\xFAmeros.") {
    modal(`<h3>${esc(titulo)}</h3><p>${esc(texto)}</p><div class="pin">${[0, 1, 2, 3].map((i) => `<input class="fx" inputmode="numeric" maxlength="1">`).join("")}</div>
  <div class="m-btns"><button class="btn sec fx" id="pX">Cancelar</button><button class="btn grad fx" id="pOk">Salvar</button></div>`, ".pin input");
    const ins = $$(".pin input");
    ins.forEach((inp, i) => inp.addEventListener("input", () => {
      inp.value = inp.value.replace(/\D/g, "").slice(-1);
      if (inp.value && ins[i + 1]) ins[i + 1].focus();
    }));
    $("#pX").onclick = fecharModal;
    $("#pOk").onclick = () => {
      const v = ins.map((i) => i.value).join("");
      if (v.length !== 4) return toast("Digite 4 n\xFAmeros");
      store.set("pin", v);
      fecharModal();
      toast(depois ? "PIN criado" : "PIN alterado");
      if (typeof depois === "function") depois();
    };
  }
  const brl = (v) => Number(v || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  function pixChave(k) {
    k = String(k || "").trim();
    if (/@/.test(k) || /^[0-9a-f]{8}-[0-9a-f]{4}-/i.test(k)) return k;
    const d = k.replace(/\D/g, "");
    const cpfOk = (c) => {
      if (c.length !== 11 || /^(\d)\1+$/.test(c)) return false;
      for (const t of [9, 10]) {
        let s = 0;
        for (let i = 0; i < t; i++) s += +c[i] * (t + 1 - i);
        if (s * 10 % 11 % 10 !== +c[t]) return false;
      }
      return true;
    };
    if (/^\+/.test(k) || /\(/.test(k)) return "+" + (d.startsWith("55") ? d : "55" + d);
    if (d.length === 14) return d;
    if (d.length === 11 && cpfOk(d) && !/\d{2}\s?9\d{4}/.test(k.replace(/\D/g, " "))) return d;
    if (d.length === 10 || d.length === 11) return "+55" + d;
    if (d.length === 13 && d.startsWith("55")) return "+" + d;
    return k;
  }
  function pixCopiaCola(chave, valor, nome) {
    const f = (id, v) => id + String(v.length).padStart(2, "0") + v;
    const lim = (t, n) => String(t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9 ]/g, "").toUpperCase().slice(0, n) || "CORUJA";
    let p = f("00", "01") + f("26", f("00", "br.gov.bcb.pix") + f("01", pixChave(chave))) + f("52", "0000") + f("53", "986") + (valor > 0 ? f("54", Number(valor).toFixed(2)) : "") + f("58", "BR") + f("59", lim(nome, 25)) + f("60", "SAO PAULO") + f("62", f("05", "***")) + "6304";
    let crc = 65535;
    for (let i = 0; i < p.length; i++) {
      crc ^= p.charCodeAt(i) << 8;
      for (let j = 0; j < 8; j++) crc = crc & 32768 ? (crc << 1 ^ 4129) & 65535 : crc << 1 & 65535;
    }
    return p + crc.toString(16).toUpperCase().padStart(4, "0");
  }
  function copiar(txt, msg) {
    if (N && N.copy) {
      N.copy(txt);
      return toast(msg);
    }
    (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => toast(msg)).catch(() => modal(`<h3>Copie o c\xF3digo</h3><textarea class="pix-txt" readonly>${esc(txt)}</textarea><div class="m-btns"><button class="btn grad fx" onclick="fecharModal()">Fechar</button></div>`));
  }
  function arquivoParaEnvio(file) {
    return new Promise((ok, err) => {
      if (file.size > 15 * 1024 * 1024) return err(new Error("Arquivo grande demais."));
      const rd = new FileReader();
      rd.onerror = () => err(new Error("N\xE3o deu para ler o arquivo."));
      rd.onload = () => {
        if (!/^image\//.test(file.type)) return ok(rd.result);
        const img = new Image();
        img.onload = () => {
          const k = Math.min(1, 1600 / Math.max(img.width, img.height)), c = document.createElement("canvas");
          c.width = Math.round(img.width * k);
          c.height = Math.round(img.height * k);
          c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
          ok(c.toDataURL("image/jpeg", 0.82));
        };
        img.onerror = () => ok(rd.result);
        img.src = rd.result;
      };
      rd.readAsDataURL(file);
    });
  }
  function pagarVencido(pix, usuario) {
    var _a, _b;
    if (!pix) return;
    const cc = pixCopiaCola(pix, 0, ((_b = (_a = S.cfg) == null ? void 0 : _a.app) == null ? void 0 : _b.nome) || "Coruja Connecta");
    modal(`<h3>\u{1F4B3} Renove seu plano</h3><p>Seu plano venceu. Pague pelo Pix e mande o comprovante no WhatsApp: a Coruja libera na hora.</p>
  <div class="pix-box" style="justify-content:center"><div class="pix-qr" id="pvQr"></div></div>
  <p class="mut" style="font-size:13px;text-align:center">Chave: ${esc(pix)}</p>
  <div class="m-btns"><button class="btn sec fx" id="pvCC">Copiar Pix</button><button class="btn sec fx" id="pvX">Fechar</button><button class="btn zap fx" id="pvZap">Mandar comprovante</button></div>`);
    if (window.qrcode) {
      const q = qrcode(0, "M");
      q.addData(cc);
      q.make();
      $("#pvQr").innerHTML = q.createSvgTag({ cellSize: 5, margin: 2, scalable: true });
    } else $("#pvQr").remove();
    $("#pvCC").onclick = () => copiar(cc, "Pix copia e cola copiado!");
    $("#pvX").onclick = fecharModal;
    $("#pvZap").onclick = () => zap(`Ol\xE1! Fiz o Pix para renovar meu plano Coruja Connecta${usuario ? ". Usu\xE1rio: " + usuario : ""}. Segue o comprovante:`);
  }
  async function telaConta(v) {
    var _a;
    v.innerHTML = `<div class="settings"><h1>Minha conta</h1><div class="set"><p class="mut"><span class="spin"></span> Carregando\u2026</p></div></div>`;
    if (S.sess.teste) {
      v.querySelector(".set").innerHTML = `<h3>${ic("card")} Teste gr\xE1tis</h3><div class="set-row"><div><b>Gostou?</b><p>Fale com a Coruja e assine o plano que preferir.</p></div><button class="btn zap fx" id="ctZap">${ic("zap")} Quero assinar</button></div>`;
      $("#ctZap").onclick = () => zap("Ol\xE1! Fiz o teste gr\xE1tis e quero assinar a Coruja Connecta.");
      return focoInicial();
    }
    let d;
    try {
      d = await fn({ acao: "minha_conta", token: S.sess.token });
    } catch (e) {
      v.querySelector(".set").innerHTML = `<p class="err">${esc(e.message)}</p>`;
      return;
    }
    if (((_a = S.view) == null ? void 0 : _a.view) !== "conta") return;
    const c = d.cliente, pix = d.pix || S.cfg.app.pix || "";
    const st = !c ? "" : c.dias === null ? "" : c.dias < 0 ? `<span class="st-tag bad">Venceu h\xE1 ${-c.dias} dia(s)</span>` : c.dias <= 5 ? `<span class="st-tag warn">${c.dias === 0 ? "Vence hoje" : "Vence em " + c.dias + " dia(s)"}</span>` : `<span class="st-tag ok">Em dia</span>`;
    const cc = pix ? pixCopiaCola(pix, c ? c.valor : 0, d.nome_pix) : "";
    const comp = d.comprovante;
    const compTxt = !comp ? "" : comp.status === "pendente" ? "\u23F3 Comprovante recebido. Aguarde a confirma\xE7\xE3o." : comp.status === "confirmado" ? "\u2705 \xDAltimo pagamento confirmado." : "\u26A0\uFE0F O \xFAltimo comprovante n\xE3o foi aceito. Fale com a Coruja.";
    const pedSt = (s) => s === "atendido" ? "\u2705 Adicionado" : s === "recusado" ? "\u2014 N\xE3o dispon\xEDvel" : "\u23F3 Pedido";
    v.innerHTML = `<div class="settings conta"><h1>Minha conta</h1>
  ${WEB && S.tv && store.get("tvk", "") ? `<div class="set"><div class="set-row"><div><b>\u{1F4F1} Abrir no celular</b><p>QR Code: sua conta no celular, j\xE1 entrando sozinha \u2014 Pix, comprovante e pedidos.</p></div><button class="btn grad fx" id="ctCel">Mostrar QR Code</button></div></div>` : ""}
  <div class="set"><h3>${ic("user")} ${esc((c == null ? void 0 : c.nome) || S.sess.usuario)} ${st}</h3>
    ${c ? `<div class="set-row"><div><b>Plano</b><p>${esc(c.plano || "\u2014")}</p></div><div><b>Valor</b><p>${brl(c.valor)}</p></div><div><b>Vencimento</b><p>${dataBR(c.vencimento)}</p></div></div>` : `<div class="set-row"><div><p>Seu cadastro ainda n\xE3o est\xE1 ligado a este acesso. Para renovar, use o Pix abaixo e mande o comprovante no WhatsApp.</p></div></div>`}
    ${compTxt ? `<div class="set-row"><div><p>${compTxt}</p></div></div>` : ""}</div>
  ${pix ? `<div class="set"><h3>${ic("card")} Renovar com Pix</h3>
    <div class="pix-box"><div class="pix-qr" id="pixQr"></div><div class="pix-info">
      <p>${S.tv ? "Abra o app do seu banco no celular, escolha <b>Pix \u2192 Pagar com QR Code</b> e aponte para a tela." : "Toque em <b>Copiar Pix copia e cola</b> e cole no app do seu banco (Pix \u2192 Copia e cola)."}</p>
      ${c && c.valor ? `<p class="pix-val">${brl(c.valor)}</p>` : ""}
      <div class="d-btns" style="justify-content:flex-start"><button class="btn grad fx" id="cpCC">Copiar Pix copia e cola</button><button class="btn sec fx" id="cpCh">Copiar chave</button></div>
      <p class="mut" style="font-size:13px">Chave: ${esc(pix)}</p></div></div></div>` : ""}
  <div class="set"><h3>${ic("check")} J\xE1 paguei</h3>
    ${c ? S.tv ? `<div class="set-row"><div><b>Envie o comprovante pelo celular</b><p>Abra a Coruja no celular \u2192 Minha conta, ou mande pelo WhatsApp.</p></div><button class="btn zap fx" id="cpZap">${ic("zap")} WhatsApp</button></div>` : `<div class="set-row"><div><b>Enviar comprovante</b><p>Foto ou PDF do Pix. A Coruja confere e renova seu plano.</p></div><label class="btn grad fx" tabindex="0">Escolher arquivo<input type="file" id="cpArq" accept="image/*,application/pdf" hidden></label></div>
      <div class="set-row"><div><p>Preferir o WhatsApp?</p></div><button class="btn sec fx" id="cpZap">${ic("zap")} Mandar no WhatsApp</button></div>` : `<div class="set-row"><div><p>Mande o comprovante no WhatsApp.</p></div><button class="btn zap fx" id="cpZap">${ic("zap")} WhatsApp</button></div>`}</div>
  ${c ? `<div class="set"><h3>${ic("film")} Pedir filme, s\xE9rie ou canal</h3>
    <div class="ped-tipos" id="pdTipos"><button class="fx on" data-t="filme">\u{1F3AC} Filme</button><button class="fx" data-t="serie">\u{1F4FA} S\xE9rie</button><button class="fx" data-t="canal">\u{1F4E1} Canal</button></div>
    <div class="ped-form"><input class="fx" id="pdNome" placeholder="Nome do filme" maxlength="120"><input class="fx" id="pdAno" placeholder="Ano" inputmode="numeric" maxlength="4"></div>
    <div class="ped-serie hidden" id="pdSerie"><div class="ped-tipos" id="pdQual"><button class="fx on" data-q="toda">S\xE9rie inteira</button><button class="fx" data-q="temp">Uma temporada</button><button class="fx" data-q="ep">Um epis\xF3dio</button></div>
      <div class="ped-form"><input class="fx hidden" id="pdTemp" placeholder="Temporada" inputmode="numeric" maxlength="3"><input class="fx hidden" id="pdEp" placeholder="Epis\xF3dio" inputmode="numeric" maxlength="4"></div></div>
    ${S.tv ? "" : `<div class="set-row"><div><b>Foto do cartaz (opcional)</b><p id="pdFotoTxt">Ajuda a achar o certo.</p></div><label class="btn sec fx" tabindex="0">Escolher foto<input type="file" id="pdFoto" accept="image/*" hidden></label></div>`}
    <div class="d-btns" style="justify-content:flex-start"><button class="btn grad fx" id="pdOk">Enviar pedido</button></div>
    <p class="mut" style="font-size:13px">Filmes ainda no cinema n\xE3o entram. Avisamos quando chegar.</p>
    ${(d.pedidos || []).length ? `<div class="ped-lista">${d.pedidos.map((x) => `<div><b>${{ filme: "\u{1F3AC} ", serie: "\u{1F4FA} ", canal: "\u{1F4E1} " }[x.tipo] || ""}${esc(x.conteudo)}${x.ano ? ` (${x.ano})` : ""}${x.temporada ? ` \xB7 T${esc(x.temporada)}` : ""}${x.episodio ? ` E${esc(x.episodio)}` : ""}</b><span>${pedSt(x.status)}</span></div>`).join("")}</div>` : ""}</div>` : ""}
  </div>`;
    if ($("#ctCel")) $("#ctCel").onclick = abrirCelular;
    if (cc && window.qrcode) {
      const q = qrcode(0, "M");
      q.addData(cc);
      q.make();
      $("#pixQr").innerHTML = q.createSvgTag({ cellSize: 5, margin: 2, scalable: true });
    } else if ($("#pixQr")) $("#pixQr").remove();
    if ($("#cpCC")) $("#cpCC").onclick = () => copiar(cc, "Pix copia e cola copiado!");
    if ($("#cpCh")) $("#cpCh").onclick = () => copiar(pix, "Chave Pix copiada!");
    $("#cpZap").onclick = () => zap(`Ol\xE1! Fiz o Pix para renovar meu plano Coruja Connecta. Usu\xE1rio: ${S.sess.usuario}. Segue o comprovante:`);
    if ($("#cpArq")) $("#cpArq").onchange = async (e) => {
      const f = e.target.files[0];
      if (!f) return;
      toast("Enviando comprovante\u2026", 8e3);
      try {
        await fn({ acao: "comprovante", token: S.sess.token, arquivo: await arquivoParaEnvio(f) });
        toast("Comprovante enviado! \u2713");
        telaConta(v);
      } catch (er) {
        toast(er.message);
      }
    };
    if ($("#pdOk")) {
      let tipo = "filme", qual = "toda", foto = "";
      const ajustar = () => {
        $$("#pdTipos button").forEach((b) => b.classList.toggle("on", b.dataset.t === tipo));
        $$("#pdQual button").forEach((b) => b.classList.toggle("on", b.dataset.q === qual));
        $("#pdNome").placeholder = { filme: "Nome do filme", serie: "Nome da s\xE9rie", canal: "Nome do canal" }[tipo];
        $("#pdAno").classList.toggle("hidden", tipo === "canal");
        $("#pdSerie").classList.toggle("hidden", tipo !== "serie");
        $("#pdTemp").classList.toggle("hidden", qual === "toda");
        $("#pdEp").classList.toggle("hidden", qual !== "ep");
      };
      $$("#pdTipos button").forEach((b) => b.onclick = () => {
        tipo = b.dataset.t;
        ajustar();
      });
      $$("#pdQual button").forEach((b) => b.onclick = () => {
        qual = b.dataset.q;
        ajustar();
      });
      if ($("#pdFoto")) $("#pdFoto").onchange = async (e) => {
        const f = e.target.files[0];
        if (!f) return;
        try {
          foto = await arquivoParaEnvio(f);
          $("#pdFotoTxt").textContent = "\u2713 Foto escolhida";
        } catch (er) {
          toast(er.message);
        }
      };
      const pedir = async () => {
        const conteudo = $("#pdNome").value.trim();
        if (conteudo.length < 2) return toast("Escreva o nome");
        if (tipo === "serie" && qual !== "toda" && !$("#pdTemp").value.trim()) return toast("Diga qual temporada");
        if (tipo === "serie" && qual === "ep" && !$("#pdEp").value.trim()) return toast("Diga qual epis\xF3dio");
        $("#pdOk").disabled = true;
        try {
          await fn({
            acao: "sugerir",
            token: S.sess.token,
            tipo,
            conteudo,
            ano: tipo === "canal" ? "" : $("#pdAno").value.trim(),
            temporada: tipo === "serie" && qual !== "toda" ? $("#pdTemp").value.trim() : "",
            episodio: tipo === "serie" && qual === "ep" ? $("#pdEp").value.trim() : "",
            imagem: foto
          });
          toast("Pedido enviado! \u2713");
          telaConta(v);
        } catch (er) {
          toast(er.message);
          $("#pdOk").disabled = false;
        }
      };
      $("#pdOk").onclick = pedir;
      $("#pdNome").addEventListener("keydown", (e) => e.key === "Enter" && pedir());
      ajustar();
    }
    ativarIcones(v);
    setTimeout(() => focoInicial(), 60);
  }
  function modalVencimento() {
    var _a;
    const s = S.sess;
    const pix = s.pix || S.cfg.app.pix;
    const venc = (_a = s.cliente) == null ? void 0 : _a.vencimento;
    modal(`<h3>\u23F0 Seu plano</h3>${s.alerta ? `<p>${esc(s.alerta)}</p>` : ""}
  ${venc ? `<div class="info-row"><span>Vencimento</span><b>${dataBR(venc)}</b></div>` : ""}
  ${pix ? `<div class="info-row"><span>Chave Pix</span><b>${esc(pix)}</b></div>` : ""}
  <div class="m-btns">${pix && N && N.copy ? '<button class="btn sec fx" id="mPix">Copiar Pix</button>' : ""}<button class="btn sec fx" id="mFechar">Fechar</button><button class="btn grad fx" id="mZap">${s.teste ? "Assinar" : "Pagar com Pix"}</button></div>`);
    $("#mFechar").onclick = () => {
      fecharModal();
      mostrarAvisos();
    };
    $("#mZap").onclick = () => {
      fecharModal();
      if (s.teste) return zap(`Ol\xE1! Quero assinar a Coruja Connecta.`);
      ir("conta");
    };
    if ($("#mPix")) $("#mPix").onclick = () => {
      N.copy(pix);
      toast("Pix copiado!");
    };
  }
  function mostrarAvisos() {
    var _a;
    const vistos = store.get("avisos_vistos", []);
    const novos = (((_a = S.sess) == null ? void 0 : _a.avisos) || []).filter((a2) => !vistos.includes(a2.id));
    if (!novos.length) return;
    const a = novos[0];
    const icn = { promocao: "\u{1F381}", manutencao: "\u{1F6E0}\uFE0F", info: "\u{1F4E3}" }[a.tipo] || "\u{1F4E3}";
    modal(`<h3>${icn} ${esc(a.titulo)}</h3><p>${esc(a.mensagem)}</p><div class="m-btns">
  ${a.tipo === "promocao" ? '<button class="btn sec fx" id="mQuero">Quero!</button>' : ""}<button class="btn grad fx" id="mOk">Entendi</button></div>`);
    const marcar = () => {
      store.set("avisos_vistos", [...vistos, a.id].slice(-100));
      fecharModal();
      setTimeout(mostrarAvisos, 300);
    };
    $("#mOk").onclick = marcar;
    if ($("#mQuero")) $("#mQuero").onclick = () => {
      zap(`Ol\xE1! Tenho interesse na promo\xE7\xE3o: ${a.titulo}`);
      marcar();
    };
  }
  const KTABS = [["canal", "t6", "\u{1F989}", "Canal da Coruja"], ["live", "t1", "\u{1F4FA}", "TV infantil"], ["h24", "t5", "\u{1F501}", "24 horas"], ["vod", "t2", "\u{1F37F}", "Filmes"], ["series", "t3", "\u{1F3AC}", "S\xE9ries"], ["fav", "t4", "\u{1F49C}", "Favoritos"]];
  function entrarKids() {
    var _a;
    if (((_a = S.cfg) == null ? void 0 : _a.app) && !S.cfg.app.kids_ativo) return toast("Modo Kids desativado");
    S.kids = true;
    store.set("kids", true);
    abrirKids();
  }
  function abrirKids() {
    $("#kTabs").innerHTML = KTABS.map(([id, c, e, n]) => `<button class="k-tab ${c} fx" data-t="${id}"><span class="e">${e}</span>${n}</button>`).join("");
    $$("#kTabs .k-tab").forEach((b) => b.onclick = () => {
      S.kidsTab = b.dataset.t;
      S.kStack = [];
      renderKids({});
    });
    $("#kSair").onclick = sairKids;
    ativarIcones($("#kids"));
    telas("kids");
    S.kStack = [];
    renderKids({});
    if (window.diagTv) setTimeout(() => window.diagTv("kids"), 1500);
  }
  function sairKids() {
    pedirPin("Sair do Kids", () => {
      S.kids = false;
      store.set("kids", false);
      telaPerfis();
    });
  }
  async function renderKids(params, deVolta) {
    $$("#kTabs .k-tab").forEach((b) => b.classList.toggle("on", b.dataset.t === S.kidsTab));
    const v = $("#kView");
    v.scrollTop = 0;
    const tab = S.kidsTab;
    if (tab === "fav") {
      const f = store.get("kfavs", []);
      v.innerHTML = f.length ? `<div class="k-grid">${f.map(kCard).join("")}</div>` : '<div class="empty">Toque em \u2661 dentro de um desenho para guardar aqui!</div>';
      ligarKids(v, (k) => f.find((x) => chaveItem(x) === k));
      setTimeout(focoInicial, 50);
      return;
    }
    v.innerHTML = '<div class="loading"><span class="spin"></span> Carregando\u2026</div>';
    if (tab === "canal") return canalCoruja(v);
    try {
      const d = await carregar(tab === "h24" ? "live" : tab);
      if (S.kidsTab !== tab || !$("#kids").classList.contains("on")) return;
      const fonte = tab === "h24" ? "live" : tab;
      const nomeCat = (c) => semAcento(c.nome).toUpperCase();
      const cats = d.cats.filter((c) => !c.adulto && !BLOQ_KIDS.test(c.nome) && (fonte === "live" ? c.kids : KIDS_CAT_VOD.test(nomeCat(c)) && !NAO_KIDS_CAT.test(nomeCat(c))));
      const kidsIds = new Set(cats.map((c) => c.id));
      const nomeK = (i) => semAcento(i.nome).toUpperCase();
      let itens = fonte === "live" ? d.itens.filter((i) => !i.adulto && !BLOQ_KIDS.test(i.nome) && KIDS_CANAL.test(nomeK(i)) && !NAO_KIDS_CANAL.test(nomeK(i)) && !h24(i.nome) && !ESTRANGEIRO.test(nomeK(i))) : d.itens.filter((i) => !i.adulto && !BLOQ_KIDS.test(i.nome) && !BLOQ_KIDS_TITULO.test(nomeK(i)) && i.cats.some((c) => kidsIds.has(c)));
      if (fonte !== "live") {
        const catPor = new Map(d.cats.map((c) => [c.id, c]));
        const ok = new Set(itens.map(chaveItem));
        const fam = d.itens.filter((i) => !i.adulto && !ok.has(chaveItem(i)) && !BLOQ_KIDS.test(i.nome) && !BLOQ_KIDS_TITULO.test(nomeK(i)) && KIDS_FAMOSOS.test(nomeK(i)) && !i.cats.some((id) => {
          const c = catPor.get(id);
          return c && (c.adulto || BLOQ_KIDS.test(c.nome));
        }));
        if (fam.length) {
          itens = itens.concat(fam.map((i) => __spreadProps(__spreadValues({}, i), { cats: [...i.cats, "__fam"] })));
          cats.unshift({ id: "__fam", nome: "\u2B50 Desenhos famosos" });
          kidsIds.add("__fam");
        }
      }
      if (fonte !== "live") {
        const desenho = new Set(cats.filter((c) => /DESENHO|ANIMAC|CARTOON|PIXAR|DREAMWORKS/.test(nomeCat(c))).map((c) => c.id));
        itens.sort((a, b) => (b.cats.some((c) => desenho.has(c)) ? 1 : 0) - (a.cats.some((c) => desenho.has(c)) ? 1 : 0));
        cats.sort((a, b) => (desenho.has(b.id) ? 1 : 0) - (desenho.has(a.id) ? 1 : 0));
      }
      if (fonte === "live") {
        const vistos = /* @__PURE__ */ new Set();
        itens = itens.filter((i) => {
          const k = chaveTv(i.nome);
          if (vistos.has(k)) return false;
          vistos.add(k);
          return true;
        }).sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR", { numeric: true }));
      }
      if (tab === "h24") {
        const catTxt = new Map(d.cats.map((c) => [c.id, c]));
        const cats24 = (i) => i.cats.map((id) => catTxt.get(id)).filter(Boolean);
        itens = d.itens.filter((i) => {
          if (i.adulto || BLOQ_KIDS.test(i.nome) || BLOQ_KIDS_TITULO.test(nomeK(i)) || NAO_KIDS_CANAL.test(nomeK(i))) return false;
          const cs = cats24(i);
          if (cs.some((c) => c.adulto || BLOQ_KIDS.test(c.nome))) return false;
          if (!(h24(i.nome) || cs.some((c) => h24(c.nome)))) return false;
          return i.cats.some((c) => kidsIds.has(c)) || cs.some((c) => c.kids || KIDS_NOME.test(nomeCat(c))) || KIDS_NOME.test(nomeK(i));
        });
        {
          const vistos = /* @__PURE__ */ new Set();
          itens = itens.filter((i) => {
            const k = chaveTv(i.nome);
            if (vistos.has(k)) return false;
            vistos.add(k);
            return true;
          }).sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR", { numeric: true }));
        }
        v.innerHTML = itens.length ? '<div class="k-desfile" aria-hidden="true"><span>\u{1F981}</span><span>\u{1F418}</span><span>\u{1F992}</span><span>\u{1F422}</span><span>\u{1F427}</span><span>\u{1F98A}</span><span>\u{1F43B}</span></div><h2 class="k-tit"><span>\u{1F501}</span>Desenhos sem parar</h2><div class="k-grid" id="kGrid"></div>' : '<div class="empty">Nenhum canal 24 horas infantil neste servidor.</div>';
        if (itens.length) {
          const el = $("#kGrid");
          const mapa = new Map(itens.map((i) => [chaveItem(i), i]));
          el.innerHTML = itens.slice(0, 300).map(kCard).join("");
          ligarKids(el, (k) => mapa.get(k));
        }
        setTimeout(focoInicial, 60);
        return;
      }
      const sel = fonte === "live" ? "" : params.cat || cats[0] && cats[0].id || "";
      const lista = sel ? itens.filter((i) => i.cats.includes(sel)) : itens;
      if (fonte === "live") {
        const usadas = new Set(itens.flatMap((i) => i.cats));
        for (let j = cats.length - 1; j >= 0; j--) if (!usadas.has(cats[j].id)) cats.splice(j, 1);
      }
      const TIT = { live: ["\u{1F4FA}", "TV da crian\xE7ada"], vod: ["\u{1F37F}", "Filmes para assistir"], series: ["\u{1F3AC}", "Desenhos e s\xE9ries"] }[tab] || ["\u2B50", ""];
      v.innerHTML = (fonte === "live" ? itens.length : cats.length) ? `<h2 class="k-tit"><span>${TIT[0]}</span>${TIT[1]}</h2>${fonte === "live" ? "" : `<div class="k-chips">${cats.map((c) => `<button class="k-chip fx ${sel === c.id ? "on" : ""}" data-c="${esc(c.id)}">${esc(c.nome.replace(/^.*?[|:]\s*/, ""))}</button>`).join("")}</div>`}<div class="k-grid" id="kGrid"></div>` : '<div class="empty">Ainda n\xE3o encontramos conte\xFAdo infantil neste servidor.</div>';
      $$(".k-chip", v).forEach((b) => b.onclick = () => renderKids({ cat: b.dataset.c }));
      if ($("#kGrid")) {
        const el = $("#kGrid");
        let n = 0;
        const mapa = new Map(lista.map((i) => [chaveItem(i), i]));
        const mais = () => {
          const parte = lista.slice(n, n + 60);
          n += parte.length;
          el.insertAdjacentHTML("beforeend", parte.map(kCard).join(""));
          ligarKids(el, (k) => mapa.get(k));
          if (n < lista.length) {
            const s = document.createElement("div");
            el.appendChild(s);
            const o = new IntersectionObserver((es) => {
              if (es[0].isIntersecting) {
                o.disconnect();
                s.remove();
                mais();
              }
            }, { root: v, rootMargin: "700px" });
            o.observe(s);
          }
        };
        if (!lista.length) el.innerHTML = '<div class="empty">Nada nesta categoria.</div>';
        else mais();
      }
    } catch (e) {
      v.innerHTML = `<div class="empty">N\xE3o foi poss\xEDvel carregar. ${esc(e.message)}</div>`;
    }
    setTimeout(focoInicial, 60);
  }
  const CANAL_BASE = window.CANAL_BASE || (location.protocol === "https:" ? "https://raw.githubusercontent.com/corujaconnecta/tv/main/canal/" : "http://tv.corujaconnecta.com.br/canal/");
  async function canalCoruja(v, serieId) {
    let d;
    try {
      const r = await fetch(CANAL_BASE + "episodios.json?t=" + Math.floor(Date.now() / 6e5), { cache: "no-store" });
      d = S.canalDados = await r.json();
    } catch (e) {
      v.innerHTML = '<div class="empty">N\xE3o foi poss\xEDvel abrir o Canal da Coruja agora. Tente de novo daqui a pouco.</div>';
      return;
    }
    if (S.kidsTab !== "canal") return;
    const series = d.series || [], img = (f) => CANAL_BASE + esc(f);
    const se = serieId && series.find((x) => x.id === serieId);
    if (!se) {
      v.innerHTML = `<div class="cc-cab"><b>\u{1F989} Canal da Coruja</b><span>S\xE9ries feitas por n\xF3s</span></div>
      <div class="k-grid cc-series">${series.map((x) => `<button class="k-card cc-pos fx" data-s="${esc(x.id)}"><img loading="lazy" src="${img(x.capa)}" alt=""><span>${esc(x.nome)}</span><small>${x.episodios.length} epis\xF3dios</small></button>`).join("")}</div>` || '<div class="empty">S\xE9ries chegando em breve!</div>';
      $$(".cc-pos", v).forEach((b) => b.onclick = () => canalCoruja(v, b.dataset.s));
      return setTimeout(focoInicial, 60);
    }
    const vistos = store.get("canalVistos", {});
    const prox = se.episodios.find((e) => !vistos[se.id + e.n]) || se.episodios[0];
    v.innerHTML = `<div class="cc-serie">
    <button class="cc-volta fx">\u2039 S\xE9ries</button>
    <div class="cc-topo"><img src="${img(se.capa)}" alt=""><div><small>\u{1F989} Canal da Coruja \xB7 ${esc(se.sub || "")}</small><h2>${esc(se.nome)}</h2>
      ${se.desc ? `<p>${esc(se.desc)}</p>` : ""}<button class="cc-play fx" data-n="${prox.n}">\u25B6 ${vistos[se.id + prox.n] ? "Assistir de novo" : prox === se.episodios[0] && !Object.keys(vistos).some((k) => k.startsWith(se.id)) ? "Assistir" : "Continuar"} \xB7 Ep. ${prox.n}</button></div></div>
    <h3 class="cc-temp">Epis\xF3dios</h3>
    <div class="cc-lista">${se.episodios.map((e) => `<button class="cc-ep fx" data-n="${e.n}"><span class="cc-th"><img loading="lazy" src="${img(e.capa)}" alt="">${vistos[se.id + e.n] ? '<i class="cc-ok">\u2713</i>' : ""}</span>
      <span class="cc-tx"><b>${e.n}. ${esc(e.titulo)}</b><small>${e.dur ? Math.max(1, Math.round(e.dur / 60)) + " min" : ""}</small></span></button>`).join("")}</div></div>`;
    const tocaEp = (n) => {
      const e = se.episodios.find((x) => String(x.n) === String(n));
      if (!e) return;
      const vs = store.get("canalVistos", {});
      vs[se.id + e.n] = 1;
      store.set("canalVistos", vs);
      tocar(CANAL_BASE + (S.tv ? e.tv || e.cel : e.cel || e.tv), `${se.nome} \xB7 Ep. ${e.n} \xB7 ${e.titulo}`, false, "canal:" + se.id + ":" + e.n, 0);
    };
    $$(".cc-ep, .cc-play", v).forEach((b) => b.onclick = () => tocaEp(b.dataset.n));
    $(".cc-volta", v).onclick = () => canalCoruja(v);
    setTimeout(() => {
      const b = $(".cc-play", v);
      b && b.focus ? b.focus() : focoInicial();
    }, 60);
  }
  const kCard = (it) => `<button class="k-card fx ${it.t === "live" ? "kch" : ""}" data-k="${esc(chaveItem(it))}"><img loading="lazy" class="${it.img ? "" : "ph"}" src="${im(it.img || "icon.png")}" onerror="this.onerror=null;this.src='icon.png';this.classList.add('ph')" alt=""><span>${esc(it.nome)}</span></button>`;
  function ligarKids(raiz, fonte) {
    $$(".k-card:not([data-ok])", raiz).forEach((b) => {
      b.dataset.ok = 1;
      b.onclick = () => {
        const it = fonte(b.dataset.k);
        it && (it.t === "live" ? escolherQualidade(it) : kidsDetalhe(it));
      };
    });
  }
  async function kidsDetalhe(it) {
    const kf = store.get("kfavs", []);
    const tem = kf.some((x) => chaveItem(x) === chaveItem(it));
    const favTxt = (t) => t ? "\u{1F49C} Guardado" : "\u2661 Guardar";
    if (it.t === "vod") {
      modal(`<h3>${esc(it.nome)}</h3><div class="m-btns" style="justify-content:flex-start"><button class="btn grad fx" id="kPlay">\u25B6 Assistir</button><button class="btn sec fx" id="kFav">${favTxt(tem)}</button><button class="btn sec fx" id="kX">Fechar</button></div>`);
      $("#kPlay").onclick = () => {
        fecharModal();
        const p = prog()[chaveFilme(it)];
        tocarFilme(it, p && p.pos < (p.dur || 1) * 0.94 ? p.pos : 0);
      };
    } else {
      modal(`<h3>${esc(it.nome)}</h3><div id="kEps" class="qbtns"><div class="loading"><span class="spin"></span></div></div><div class="m-btns"><button class="btn sec fx" id="kFav">${favTxt(tem)}</button><button class="btn sec fx" id="kX">Fechar</button></div>`);
      try {
        const d = await xt("get_series_info", { series_id: it.id });
        const eps = d.episodes || {};
        guardarEps(it.id, eps);
        const lista = Object.keys(eps).sort((a, b) => +a - +b).flatMap((t) => (eps[t] || []).map((e) => ({ e, t })));
        $("#kEps").innerHTML = lista.slice(0, 200).map(({ e, t }, i) => {
          var _a;
          return `<button class="qbtn fx" data-i="${i}"><span>\u25B6 T${esc(t)} \xB7 E${esc(e.episode_num)}</span><span class="mut">${esc(((_a = e.info) == null ? void 0 : _a.duration) || "")}</span></button>`;
        }).join("") || "<p>Sem epis\xF3dios.</p>";
        $$("#kEps .qbtn").forEach((b) => b.onclick = () => {
          const { e, t } = lista[+b.dataset.i];
          fecharModal();
          tocarEpisodio(it, e, t, 0);
        });
        setTimeout(() => {
          var _a;
          return (_a = $("#kEps .qbtn")) == null ? void 0 : _a.focus();
        }, 30);
      } catch (e) {
        $("#kEps").innerHTML = "<p>N\xE3o foi poss\xEDvel carregar.</p>";
      }
    }
    $("#kX").onclick = fecharModal;
    $("#kFav").onclick = () => {
      let f = store.get("kfavs", []);
      const k = chaveItem(it);
      const t = f.some((x) => chaveItem(x) === k);
      f = t ? f.filter((x) => chaveItem(x) !== k) : [resumo(it), ...f].slice(0, 100);
      store.set("kfavs", f);
      $("#kFav").textContent = favTxt(!t);
    };
  }
  function raizAtiva() {
    if ($("#modal").classList.contains("on")) return $("#modal");
    if ($("#player").classList.contains("on")) return $("#player");
    return $$(".screen.on")[0];
  }
  function focaveis() {
    const r = raizAtiva();
    return r ? $$(".fx", r).filter((e) => e.offsetParent !== null && !e.disabled && !e.closest(".slide:not(.on)")) : [];
  }
  function focoInicial(forcar) {
    if (!S.tv && !forcar) return;
    const r = raizAtiva();
    if (!r) return;
    if (r.contains(document.activeElement) && document.activeElement !== document.body) return;
    const pref = { login: $("#lUser").value ? "#lBtn" : "#lUser", app: document.body.classList.contains("menu-largo") ? "#nav .nav-it.on" : "#view .mo-card, #view .mo-chip.on, #view .fx", kids: "#kView .fx, #kTabs .k-tab", perfis: "#pfLista .pf" }[r.id];
    const el = pref && pref.split(",").map((x) => $(x.trim())).find(Boolean) || focaveis()[0];
    el && el.focus({ preventScroll: false });
  }
  function mover(dir) {
    const els = focaveis();
    const atual = document.activeElement;
    if (!els.includes(atual)) {
      focoInicial(true);
      if (!els.includes(document.activeElement) && els[0]) els[0].focus();
      return;
    }
    const a = atual.getBoundingClientRect(), ac = { x: a.left + a.width / 2, y: a.top + a.height / 2 };
    let melhor = null, nota = Infinity;
    for (const e of els) {
      if (e === atual) continue;
      const r = e.getBoundingClientRect();
      if (!r.width) continue;
      const c = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      const dx = c.x - ac.x, dy = c.y - ac.y;
      const hor = dir === "left" || dir === "right";
      const ok = { left: r.right <= a.left + 4, right: r.left >= a.right - 4, up: r.bottom <= a.top + 4, down: r.top >= a.bottom - 4 }[dir];
      if (!ok) continue;
      const prim = hor ? Math.abs(dx) : Math.abs(dy), sec = hor ? Math.abs(dy) : Math.abs(dx);
      const n = prim + sec * (hor ? 3 : 1.6);
      if (n < nota) {
        nota = n;
        melhor = e;
      }
    }
    if (melhor) {
      melhor.focus({ preventScroll: true });
      melhor.scrollIntoView({ block: "nearest", inline: "nearest", behavior: S.tv ? "auto" : "smooth" });
    } else if (dir === "down" || dir === "up") {
      let el = atual.parentElement;
      while (el && el !== document.body && !(el.scrollHeight > el.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(el).overflowY))) el = el.parentElement;
      if (el && el !== document.body) el.scrollBy({ top: (dir === "down" ? 1 : -1) * el.clientHeight * 0.6, behavior: S.tv ? "auto" : "smooth" });
    }
  }
  const TECLA_CANAL_MAIS = (e) => e.key === "ChannelUp" || e.key === "PageUp" || e.keyCode === 427 || e.keyCode === 33 || e.keyCode === 166;
  const TECLA_CANAL_MENOS = (e) => e.key === "ChannelDown" || e.key === "PageDown" || e.keyCode === 428 || e.keyCode === 34 || e.keyCode === 167;
  try {
    if (window.tizen && tizen.tvinputdevice) ["ChannelUp", "ChannelDown", "MediaPlayPause", "MediaPlay", "MediaPause"].forEach((k) => {
      try {
        tizen.tvinputdevice.registerKey(k);
      } catch (e) {
      }
    });
  } catch (e) {
  }
  const TECLAS = { 37: "ArrowLeft", 38: "ArrowUp", 39: "ArrowRight", 40: "ArrowDown", 19: "ArrowUp", 20: "ArrowDown", 21: "ArrowLeft", 22: "ArrowRight" };
  document.addEventListener("keydown", (ev) => {
    var _a;
    const nome = ev.key && ev.key !== "Unidentified" ? ev.key : TECLAS[ev.keyCode] || ev.key;
    const e = { key: nome, keyCode: ev.keyCode, preventDefault: () => ev.preventDefault() };
    const tag = (_a = document.activeElement) == null ? void 0 : _a.tagName;
    if (ev.keyCode === 23 && nome !== "Enter") {
      ev.preventDefault();
      const a = document.activeElement;
      if (a && a !== document.body) return a.click();
      return focoInicial(true);
    }
    if ($("#player").classList.contains("on") && barraPropria() && !$("#modal").classList.contains("on") && !$("#pProx")) {
      const ehVoltar = e.keyCode === 10009 || e.keyCode === 461 || e.key === "Escape" || e.key === "GoBack" || e.key === "BrowserBack" || e.key === "Backspace";
      const ehMidia = e.key === "MediaPlayPause" || e.key === "MediaPlay" || e.key === "MediaPause" || e.keyCode === 10252 || e.keyCode === 415 || e.keyCode === 179;
      if (ehMidia) {
        e.preventDefault();
        alternarPausa();
        return mostrarBarra();
      }
      const teclaCanal = TECLA_CANAL_MAIS(e) || TECLA_CANAL_MENOS(e);
      if (!ehVoltar && !teclaCanal && !$("#player").classList.contains("ctl")) {
        e.preventDefault();
        return mostrarBarra(true);
      }
      if (!ehVoltar && !teclaCanal) mostrarBarra();
    }
    if ($("#player").classList.contains("on") && S.webAoVivo) {
      const sobe = !S.tv && e.key === "ArrowUp" || TECLA_CANAL_MAIS(e);
      const desce = !S.tv && e.key === "ArrowDown" || TECLA_CANAL_MENOS(e);
      if (sobe || desce) {
        e.preventDefault();
        return window.__zap && window.__zap(sobe ? 1 : -1);
      }
    }
    const mapa = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down" };
    if (mapa[e.key] && !S.tv && !S.portal && tag !== "INPUT" && tag !== "TEXTAREA" && !("ontouchstart" in window)) {
      e.preventDefault();
      store.set("modoTela", "tv");
      return location.reload();
    }
    if (mapa[e.key]) {
      if (tag === "INPUT" && (e.key === "ArrowLeft" || e.key === "ArrowRight") && document.activeElement.value) return;
      if (tag === "SELECT" && (e.key === "ArrowUp" || e.key === "ArrowDown")) return;
      if ((e.key === "ArrowLeft" || e.key === "ArrowRight") && $("#hero") && $("#hero").contains(document.activeElement) && (S.heroSlides || []).length > 1) {
        e.preventDefault();
        return heroIr(e.key === "ArrowRight" ? 1 : -1);
      }
      e.preventDefault();
      mover(mapa[e.key]);
      return;
    }
    if ((e.key === "Enter" || e.keyCode === 23) && (!document.activeElement || document.activeElement === document.body)) {
      e.preventDefault();
      return focoInicial(true);
    }
    if (e.keyCode === 10009 || e.keyCode === 461 || e.key === "Escape" || e.key === "GoBack" || e.key === "BrowserBack" || e.key === "Backspace" && tag !== "INPUT") {
      e.preventDefault();
      ultimoBack = Date.now();
      voltar();
    }
  });
  $$("[data-back]").forEach((b) => {
    if (!b.onclick) b.onclick = voltar;
  });
  const relogio = () => {
    const c = $("#clock");
    if (c) c.textContent = (/* @__PURE__ */ new Date()).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  };
  setInterval(relogio, 15e3);
  relogio();
  window.addEventListener("resize", () => {
    if (!S.tv) document.body.classList.toggle("mobile", innerWidth < 900);
  });
  ativarIcones();
  iniciar();
})();
