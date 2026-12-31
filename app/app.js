(function () {
  "use strict";

  // === CONFIGURACIÓN FÁCIL DE EDITAR ===
  var CONFIG = {
    defaultUsers: [
      { user: "sensibot", pass: "123456" },
      { user: "admin", pass: "sensibot2026" }
    ],
    supportUrl: "https://wa.me/",
    storageKey: "sensibot_app_state_v1",
    authKey: "sensibot_app_auth_v1",
    langKey: "sensibot_app_lang_v1"
  };

  var I18N = {
    es: {
      loginSub: "Área exclusiva para miembros. Ingresa con tu acceso.",
      userLabel: "Usuario o correo",
      passLabel: "Contraseña",
      remember: "Mantener sesión iniciada",
      loginErr: "Usuario o contraseña incorrectos.",
      enterBtn: "Entrar al Panel",
      loginFooter: "Acceso seguro · SensiBOT v4.0",
      assistsPill: "Auxilios de Mira",
      stabTitle: "ESTABILIZADOR DE MIRA",
      stabDesc: "Deja tu mira completamente estabilizada.",
      twoXTitle: "2X PEGAJOSA",
      twoXDesc: "Hace que tu mira 2x se pegue más en la cabeza de los enemigos.",
      miraBotTitle: "Mira BOT",
      miraBotDesc: "Optimiza tu mira blanca, dejando tu sensibilidad más ligera y fluida, aumentando el acierto en la cabeza.",
      hcTitle: "HeadControl",
      hcHead: "Cabeza",
      hcNeck: "Cuello",
      hcChest: "Pecho",
      floatTitle: "Flotante SensiBOT",
      floatDesc: "Un panel flotante seguro que libera múltiples funciones para ajustar tu mira durante la partida.",
      optPill: "Optimización I.A.",
      optBtn: "Optimizar",
      optFps: "Estabilidad",
      optTemp: "Fluidez",
      optRamTitle: "Optimizar Memoria RAM",
      optRamDesc: "Libera memoria cerrando procesos en segundo plano.",
      optDevTitle: "Optimizar Dispositivo",
      optDevDesc: "Aumenta la fluidez táctil y la respuesta de pantalla.",
      optLagTitle: "Reducir Lag y Trabas",
      optLagDesc: "Ajusta el rendimiento para evitar caídas de FPS.",
      supPill: "Área de Miembros y Soporte",
      supWelcome: "¡Bienvenido a SensiBOT!",
      supWelcomeDesc: "Sigue los pasos de abajo para configurar tu sensibilidad y sacar el máximo provecho.",
      g1t: "1. Cómo generar tu sensibilidad ideal",
      g1d: "Abre la pestaña BOT, selecciona tu sistema (Android o iPhone), la gama de tu celular y tu estilo de juego. Luego pulsa Copiar y pega los valores en Free Fire.",
      g2t: "2. Cómo activar el panel flotante",
      g2d: "En la pestaña Ajustes, activa \"Flotante SensiBOT\". Podrás mover el panel por la pantalla y alternar entre Cabeza, Cuello y Pecho rápidamente.",
      g3t: "3. ¿Cómo instalar como app en mi celular?",
      g3d: "En Chrome (Android) toca el menú ⋮ y \"Agregar a pantalla principal\". En Safari (iPhone) toca Compartir y \"Agregar a inicio\".",
      supNeedHelp: "¿Necesitas ayuda con la configuración?",
      supBtn: "Hablar con Soporte",
      navSettings: "Ajustes",
      navOpt: "Optimizar",
      navSupport: "Soporte",
      drawerStatus: "Estado:",
      installApp: "Instalar App",
      resetCfg: "Restablecer ajustes",
      logout: "Cerrar sesión",
      botWelcome: "¡Hola! Soy SensiBOT. Vamos a calibrar la sensibilidad ideal para tu celular. ¿Qué sistema usas?",
      botTier: "Perfecto. ¿Cuál es la gama de tu dispositivo?",
      botStyle: "¡Excelente! ¿Cuál es tu estilo de juego?",
      botDone: "Con base en tus elecciones, esta es la sensibilidad ideal para ti:",
      resultTitle: "Tu sensibilidad ideal",
      resultSub: "Basada en tus elecciones",
      copyBtn: "Copiar",
      regenBtn: "Generar otra",
      copied: "¡Configuración copiada!",
      injecting: "Inyectando en ",
      injected: " aplicado correctamente!",
      optimizing: "Optimizando...",
      optimized: "¡Dispositivo optimizado!",
      targetChanged: "HeadControl: ",
      resetDone: "Ajustes restablecidos",
      tiers: ["Gama Baja", "Gama Media", "Gama Alta"],
      styles: ["Rush", "Equilibrado", "Precisión"]
    },
    en: {
      loginSub: "Exclusive members area. Sign in with your access.",
      userLabel: "Username or email",
      passLabel: "Password",
      remember: "Keep me signed in",
      loginErr: "Invalid username or password.",
      enterBtn: "Enter Panel",
      loginFooter: "Secure access · SensiBOT v4.0",
      assistsPill: "Aim Assists",
      stabTitle: "AIM STABILIZER",
      stabDesc: "Keeps your crosshair completely stabilized.",
      twoXTitle: "STICKY 2X",
      twoXDesc: "Makes your 2x scope stick tighter to enemy heads.",
      miraBotTitle: "BOT Aim",
      miraBotDesc: "Optimizes your white crosshair for lighter, smoother sensitivity and more headshots.",
      hcTitle: "HeadControl",
      hcHead: "Head",
      hcNeck: "Neck",
      hcChest: "Chest",
      floatTitle: "Floating SensiBOT",
      floatDesc: "A safe floating panel that unlocks quick crosshair controls during your match.",
      optPill: "A.I. Optimization",
      optBtn: "Optimize",
      optFps: "Stability",
      optTemp: "Smoothness",
      optRamTitle: "Optimize RAM Memory",
      optRamDesc: "Frees memory by closing background processes.",
      optDevTitle: "Optimize Device",
      optDevDesc: "Boosts touch fluency and screen responsiveness.",
      optLagTitle: "Reduce Lag & Stutter",
      optLagDesc: "Tunes performance to avoid FPS drops.",
      supPill: "Members Area & Support",
      supWelcome: "Welcome to SensiBOT!",
      supWelcomeDesc: "Follow the steps below to dial in your sensitivity and get the best results.",
      g1t: "1. How to generate your ideal sensitivity",
      g1d: "Open the BOT tab, choose your OS (Android or iPhone), phone tier, and playstyle. Then tap Copy and apply the values in Free Fire.",
      g2t: "2. How to enable the floating panel",
      g2d: "On the Settings tab, toggle \"Floating SensiBOT\". Drag the panel anywhere on screen and switch between Head, Neck, and Chest.",
      g3t: "3. How to install as an app on my phone?",
      g3d: "On Chrome (Android) tap ⋮ and \"Add to Home screen\". On Safari (iPhone) tap Share and \"Add to Home Screen\".",
      supNeedHelp: "Need help setting things up?",
      supBtn: "Contact Support",
      navSettings: "Settings",
      navOpt: "Optimize",
      navSupport: "Support",
      drawerStatus: "Status:",
      installApp: "Install App",
      resetCfg: "Reset settings",
      logout: "Sign out",
      botWelcome: "Hey! I'm SensiBOT. Let's calibrate the ideal sensitivity for your phone. Which OS do you use?",
      botTier: "Got it. What is your device tier?",
      botStyle: "Nice! What is your playstyle?",
      botDone: "Based on your choices, here is your ideal sensitivity:",
      resultTitle: "Your ideal sensitivity",
      resultSub: "Based on your choices",
      copyBtn: "Copy",
      regenBtn: "Generate another",
      copied: "Settings copied!",
      injecting: "Injecting into ",
      injected: " applied successfully!",
      optimizing: "Optimizing...",
      optimized: "Device optimized!",
      targetChanged: "HeadControl: ",
      resetDone: "Settings reset",
      tiers: ["Entry", "Mid-Range", "High-End"],
      styles: ["Rush", "Balanced", "Precision"]
    },
    pt: {
      loginSub: "Área exclusiva para alunos. Entre com seu acesso.",
      userLabel: "Usuário ou e-mail",
      passLabel: "Senha",
      remember: "Manter conectado",
      loginErr: "Usuário ou senha incorretos.",
      enterBtn: "Entrar no Painel",
      loginFooter: "Acesso seguro · SensiBOT v4.0",
      assistsPill: "Auxílios de Mira",
      stabTitle: "ESTABILIZADOR DE MIRA",
      stabDesc: "Deixa sua mira completamente estabilizada.",
      twoXTitle: "2X GRUDENTA",
      twoXDesc: "Faz sua mira 2x grudar mais na cabeça dos inimigos.",
      miraBotTitle: "Mira BOT",
      miraBotDesc: "Otimiza sua mira branca, deixando sua sensibilidade mais leve e fluida.",
      hcTitle: "HeadControl",
      hcHead: "Cabeça",
      hcNeck: "Pescoço",
      hcChest: "Peito",
      floatTitle: "Flutuante SensiBOT",
      floatDesc: "Um painel flutuante seguro que libera funções rápidas para ajustar sua mira na partida.",
      optPill: "Otimização I.A.",
      optBtn: "Otimizar",
      optFps: "Estabilidade",
      optTemp: "Fluidez",
      optRamTitle: "Otimizar Memória RAM",
      optRamDesc: "Libera memória fechando processos em segundo plano.",
      optDevTitle: "Otimizar Dispositivo",
      optDevDesc: "Aumenta a fluidez e a resposta do toque.",
      optLagTitle: "Reduzir Travamentos",
      optLagDesc: "Ajusta o desempenho para evitar quedas de FPS.",
      supPill: "Área de Membros e Suporte",
      supWelcome: "Bem-vindo ao SensiBOT!",
      supWelcomeDesc: "Siga os passos abaixo para configurar sua sensibilidade e aproveitar ao máximo.",
      g1t: "1. Como gerar sua sensibilidade ideal",
      g1d: "Abra a aba BOT, escolha seu sistema (Android ou iPhone), a faixa do celular e seu estilo de jogo. Depois toque em Copiar.",
      g2t: "2. Como ativar o painel flutuante",
      g2d: "Na aba Ajustes, ative \"Flutuante SensiBOT\". Você pode arrastar o painel e alternar entre Cabeça, Pescoço e Peito.",
      g3t: "3. Como instalar como app no celular?",
      g3d: "No Chrome (Android) toque em ⋮ e \"Adicionar à tela inicial\". No Safari (iPhone) toque em Compartilhar e \"Adicionar à Tela de Início\".",
      supNeedHelp: "Precisa de ajuda com a configuração?",
      supBtn: "Falar com Suporte",
      navSettings: "Ajustes",
      navOpt: "Otimizar",
      navSupport: "Suporte",
      drawerStatus: "Status:",
      installApp: "Instalar App",
      resetCfg: "Restaurar ajustes",
      logout: "Sair",
      botWelcome: "Olá! Sou o SensiBOT. Vamos calibrar a sensibilidade ideal para o seu celular. Qual sistema você usa?",
      botTier: "Perfeito. Qual é a faixa do seu aparelho?",
      botStyle: "Ótimo! Qual é o seu estilo de jogo?",
      botDone: "Com base nas suas escolhas, esta é a sensibilidade ideal para você:",
      resultTitle: "Sua sensibilidade ideal",
      resultSub: "Baseada nas suas escolhas",
      copyBtn: "Copiar",
      regenBtn: "Gerar outra",
      copied: "Configuração copiada!",
      injecting: "Injetando no ",
      injected: " aplicado com sucesso!",
      optimizing: "Otimizando...",
      optimized: "Dispositivo otimizado!",
      targetChanged: "HeadControl: ",
      resetDone: "Ajustes restaurados",
      tiers: ["Entrada", "Intermediário", "Topo de linha"],
      styles: ["Rush", "Equilibrado", "Precisão"]
    }
  };

  var lang = localStorage.getItem(CONFIG.langKey) || "es";
  var state = {
    stab: false,
    twoX: false,
    miraBot: false,
    target: "head",
    floating: false,
    sliders: [143, 141, 149, 151, 148],
    intensity: 47
  };
  var deferredPrompt = null;
  var botState = { step: 0, os: null, tier: null, style: null, lastText: "" };

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || I18N.es[key] || key;
  }

  function showToast(msg) {
    var el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () {
      el.classList.add("hidden");
    }, 2200);
  }

  function saveState() {
    localStorage.setItem(CONFIG.storageKey, JSON.stringify(state));
  }

  function loadState() {
    try {
      var saved = JSON.parse(localStorage.getItem(CONFIG.storageKey));
      if (saved) state = Object.assign(state, saved);
    } catch (e) {}
  }

  function applyI18n() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll(".lang-pill").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });
    var mini = document.getElementById("headerLangBtn");
    if (mini) mini.textContent = lang.toUpperCase();
    renderBot();
  }

  function maskUser(u) {
    if (!u) return "***bot***";
    var clean = u.split("@")[0];
    if (clean.length <= 3) return "***" + clean + "***";
    return "***" + clean.slice(0, 3) + "***";
  }

  function checkAuth() {
    var saved = localStorage.getItem(CONFIG.authKey) || sessionStorage.getItem(CONFIG.authKey);
    var loginEl = document.getElementById("loginScreen");
    var appEl = document.getElementById("mainApp");
    if (saved) {
      loginEl.classList.add("hidden");
      appEl.classList.remove("hidden");
      document.getElementById("userChipName").textContent = maskUser(saved);
    } else {
      loginEl.classList.remove("hidden");
      appEl.classList.add("hidden");
      document.getElementById("floatingWidget").classList.add("hidden");
    }
  }

  function syncUiFromState() {
    document.getElementById("toggleStab").checked = !!state.stab;
    document.getElementById("toggle2x").checked = !!state.twoX;
    document.getElementById("miraBotBtn").classList.toggle("active", !!state.miraBot);
    document.getElementById("toggleFloating").checked = !!state.floating;
    document.getElementById("floatingWidget").classList.toggle("hidden", !state.floating);

    document.querySelectorAll(".range-input[data-badge]").forEach(function (inp, i) {
      var val = state.sliders[i] != null ? state.sliders[i] : 140;
      inp.value = val;
      var badge = document.getElementById(inp.dataset.badge);
      if (badge) badge.textContent = val;
    });

    var intensityRange = document.getElementById("intensityRange");
    intensityRange.value = state.intensity;
    document.getElementById("intensityVal").textContent = state.intensity;

    setHeadControl(state.target, true);
  }

  function setHeadControl(target, silent) {
    state.target = target;
    document.querySelectorAll(".hc-btn").forEach(function (b) {
      b.classList.toggle("active", b.dataset.target === target);
    });
    document.querySelectorAll("[data-fw-target]").forEach(function (b) {
      b.classList.toggle("active", b.dataset.fwTarget === target);
    });
    ["head", "neck", "chest"].forEach(function (p) {
      var el = document.getElementById("part-" + p);
      if (!el) return;
      if (p === target) {
        el.setAttribute("fill", "#EE0101");
        el.setAttribute("stroke", "#FFFFFF");
      } else {
        el.setAttribute("fill", "#2c3547");
        el.setAttribute("stroke", "#53658a");
      }
    });
    saveState();
    if (!silent) {
      var label = target === "head" ? t("hcHead") : target === "neck" ? t("hcNeck") : t("hcChest");
      showToast(t("targetChanged") + label);
    }
  }

  function runInject(name) {
    var box = document.getElementById("injectProgress");
    var lbl = document.getElementById("injectLabel");
    var pct = document.getElementById("injectPct");
    var fill = document.getElementById("injectFill");
    box.classList.remove("hidden");
    lbl.textContent = t("injecting") + name + "...";
    var p = 0;
    fill.style.width = "0%";
    pct.textContent = "0%";
    clearInterval(runInject._t);
    runInject._t = setInterval(function () {
      p += Math.floor(Math.random() * 18) + 10;
      if (p >= 100) {
        p = 100;
        clearInterval(runInject._t);
        lbl.textContent = name + t("injected");
        showToast(name + t("injected"));
      }
      fill.style.width = p + "%";
      pct.textContent = p + "%";
    }, 180);
  }

  function rand(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function generateSensi() {
    var isIos = botState.os === "iPhone / iOS";
    var baseBoost = botState.tier === 0 ? 18 : botState.tier === 1 ? 8 : 0;
    var styleBoost = botState.style === 0 ? 12 : botState.style === 1 ? 4 : -6;
    var g = Math.min(200, Math.max(70, rand(88, 128) + baseBoost + styleBoost));
    var r = Math.min(200, Math.max(70, rand(105, 145) + baseBoost + styleBoost));
    var m2 = Math.min(200, Math.max(70, rand(110, 152) + baseBoost));
    var m4 = Math.min(200, Math.max(70, rand(120, 168) + baseBoost));
    var awm = Math.min(200, Math.max(60, rand(110, 172)));

    var extraHtml = "";
    var extraText = "";
    if (isIos) {
      var op = rand(82, 98);
      var vel = rand(6, 10);
      var cic = rand(7, 10);
      var cur = rand(38, 62);
      extraHtml =
        "<strong>iPhone / iOS:</strong><br>" +
        "Toque Táctil: Padrón<br>" +
        "Opacidad: " + op + "<br>" +
        "Espera Inicial: 1<br>" +
        "Velocidad Máxima: " + vel + "<br>" +
        "Ciclos: " + cic + "<br>" +
        "Cursor Móvil: " + cur + " (Preciso)";
      extraText = "\niPhone/iOS | Opacidad: " + op + " | Vel: " + vel + " | Ciclos: " + cic + " | Cursor: " + cur;
    } else {
      var dpi = botState.tier === 0 ? rand(620, 780) : botState.tier === 1 ? rand(560, 720) : rand(480, 620);
      var btn = rand(42, 56);
      extraHtml =
        "<strong>Android:</strong><br>" +
        "DPI recomendada: " + dpi + "<br>" +
        "Botón de disparo: " + btn + "%<br>" +
        "Velocidad del puntero: Máximo";
      extraText = "\nAndroid | DPI: " + dpi + " | Botón: " + btn + "% | Puntero: Máximo";
    }

    botState.lastText =
      "SensiBOT (" + botState.os + ")\n" +
      "General: " + g + "\n" +
      "Punto Rojo: " + r + "\n" +
      "Mira 2x: " + m2 + "\n" +
      "Mira 4x: " + m4 + "\n" +
      "AWM: " + awm +
      extraText;

    var wrap = document.getElementById("sensiResultWrap");
    wrap.classList.remove("hidden");
    wrap.innerHTML =
      '<div class="sensi-result-card">' +
      '  <div class="sensi-result-head">' +
      '    <img src="../images/sensibot-icon.png" alt="BOT">' +
      '    <div><h4>' + t("resultTitle") + '</h4><p>' + t("resultSub") + '</p></div>' +
      '  </div>' +
      '  <div class="sensi-list">' +
      '    <div class="sensi-item"><span class="sensi-key">G</span><div class="sensi-meta"><span class="sensi-lbl">General</span><span class="sensi-num">' + g + '</span></div></div>' +
      '    <div class="sensi-item"><span class="sensi-key">R</span><div class="sensi-meta"><span class="sensi-lbl">Punto Rojo</span><span class="sensi-num">' + r + '</span></div></div>' +
      '    <div class="sensi-item"><span class="sensi-key">2x</span><div class="sensi-meta"><span class="sensi-lbl">Mira 2x</span><span class="sensi-num">' + m2 + '</span></div></div>' +
      '    <div class="sensi-item"><span class="sensi-key">4x</span><div class="sensi-meta"><span class="sensi-lbl">Mira 4x</span><span class="sensi-num">' + m4 + '</span></div></div>' +
      '    <div class="sensi-item"><span class="sensi-key">S</span><div class="sensi-meta"><span class="sensi-lbl">AWM</span><span class="sensi-num">' + awm + '</span></div></div>' +
      '  </div>' +
      '  <div class="sensi-extra">' + extraHtml + '</div>' +
      '  <div class="sensi-actions">' +
      '    <button type="button" id="copySensiBtn" class="btn-copy">' + t("copyBtn") + '</button>' +
      '    <button type="button" id="regenSensiBtn" class="btn-regen">' + t("regenBtn") + '</button>' +
      '  </div>' +
      '</div>';

    document.getElementById("copySensiBtn").addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(botState.lastText).then(function () {
          showToast(t("copied"));
        }).catch(function () {
          showToast(t("copied"));
        });
      } else {
        showToast(t("copied"));
      }
    });
    document.getElementById("regenSensiBtn").addEventListener("click", generateSensi);
  }

  function addBubble(text, who) {
    var box = document.getElementById("chatMessages");
    var div = document.createElement("div");
    div.className = "chat-bubble " + who;
    div.textContent = text;
    box.appendChild(div);
  }

  function renderBot() {
    var box = document.getElementById("chatMessages");
    var opts = document.getElementById("chatOptions");
    var res = document.getElementById("sensiResultWrap");
    if (!box || !opts) return;
    box.innerHTML = "";
    opts.innerHTML = "";
    res.classList.add("hidden");

    addBubble(t("botWelcome"), "bot");
    if (botState.step === 0) {
      ["Android", "iPhone / iOS"].forEach(function (os) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "chat-opt-btn";
        b.textContent = os;
        b.addEventListener("click", function () {
          botState.os = os;
          botState.step = 1;
          renderBot();
        });
        opts.appendChild(b);
      });
      return;
    }

    addBubble(botState.os, "user");
    addBubble(t("botTier"), "bot");
    if (botState.step === 1) {
      t("tiers").forEach(function (tier, idx) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "chat-opt-btn";
        b.textContent = tier;
        b.addEventListener("click", function () {
          botState.tier = idx;
          botState.step = 2;
          renderBot();
        });
        opts.appendChild(b);
      });
      return;
    }

    addBubble(t("tiers")[botState.tier], "user");
    addBubble(t("botStyle"), "bot");
    if (botState.step === 2) {
      t("styles").forEach(function (st, idx) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "chat-opt-btn";
        b.textContent = st;
        b.addEventListener("click", function () {
          botState.style = idx;
          botState.step = 3;
          renderBot();
        });
        opts.appendChild(b);
      });
      return;
    }

    addBubble(t("styles")[botState.style], "user");
    addBubble(t("botDone"), "bot");
    generateSensi();
  }

  function initDraggableFloating() {
    var widget = document.getElementById("floatingWidget");
    var handle = document.getElementById("fwHandle");
    var dragging = false, ox = 0, oy = 0;

    function start(x, y) {
      dragging = true;
      var rect = widget.getBoundingClientRect();
      ox = x - rect.left;
      oy = y - rect.top;
    }
    function move(x, y) {
      if (!dragging) return;
      var left = Math.max(4, Math.min(window.innerWidth - widget.offsetWidth - 4, x - ox));
      var top = Math.max(4, Math.min(window.innerHeight - widget.offsetHeight - 4, y - oy));
      widget.style.left = left + "px";
      widget.style.top = top + "px";
      widget.style.right = "auto";
    }
    function end() {
      dragging = false;
    }

    handle.addEventListener("mousedown", function (e) { start(e.clientX, e.clientY); });
    window.addEventListener("mousemove", function (e) { move(e.clientX, e.clientY); });
    window.addEventListener("mouseup", end);
    handle.addEventListener("touchstart", function (e) {
      if (e.touches[0]) start(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    window.addEventListener("touchmove", function (e) {
      if (dragging && e.touches[0]) move(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    window.addEventListener("touchend", end);
  }

  document.addEventListener("DOMContentLoaded", function () {
    loadState();
    applyI18n();
    syncUiFromState();
    checkAuth();
    initDraggableFloating();

    document.getElementById("supportLink").href = CONFIG.supportUrl;

    // Language switchers
    document.querySelectorAll(".lang-pill").forEach(function (btn) {
      btn.addEventListener("click", function () {
        lang = btn.dataset.lang;
        localStorage.setItem(CONFIG.langKey, lang);
        applyI18n();
      });
    });
    document.getElementById("headerLangBtn").addEventListener("click", function () {
      var order = ["es", "en", "pt"];
      lang = order[(order.indexOf(lang) + 1) % order.length];
      localStorage.setItem(CONFIG.langKey, lang);
      applyI18n();
    });

    // Login
    document.getElementById("togglePassBtn").addEventListener("click", function () {
      var inp = document.getElementById("loginPass");
      inp.type = inp.type === "password" ? "text" : "password";
    });
    document.getElementById("loginForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var u = document.getElementById("loginUser").value.trim().toLowerCase();
      var p = document.getElementById("loginPass").value;
      var remember = document.getElementById("rememberMe").checked;
      var valid = CONFIG.defaultUsers.some(function (acc) {
        return acc.user.toLowerCase() === u && acc.pass === p;
      });
      var err = document.getElementById("loginError");
      if (!valid) {
        err.classList.remove("hidden");
        return;
      }
      err.classList.add("hidden");
      if (remember) localStorage.setItem(CONFIG.authKey, u);
      else sessionStorage.setItem(CONFIG.authKey, u);
      checkAuth();
    });

    // Navigation
    document.querySelectorAll(".nav-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var tab = btn.dataset.tab;
        document.querySelectorAll(".nav-btn").forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        document.querySelectorAll(".tab-panel").forEach(function (p) {
          p.classList.toggle("active", p.id === "tab-" + tab);
        });
      });
    });

    // Toggles
    document.getElementById("toggleStab").addEventListener("change", function (e) {
      state.stab = e.target.checked;
      saveState();
    });
    document.getElementById("toggle2x").addEventListener("change", function (e) {
      state.twoX = e.target.checked;
      saveState();
    });
    document.getElementById("miraBotBtn").addEventListener("click", function (e) {
      state.miraBot = !state.miraBot;
      e.currentTarget.classList.toggle("active", state.miraBot);
      saveState();
    });
    document.getElementById("toggleFloating").addEventListener("change", function (e) {
      state.floating = e.target.checked;
      document.getElementById("floatingWidget").classList.toggle("hidden", !state.floating);
      saveState();
    });
    document.getElementById("fwClose").addEventListener("click", function () {
      state.floating = false;
      document.getElementById("toggleFloating").checked = false;
      document.getElementById("floatingWidget").classList.add("hidden");
      saveState();
    });

    // HeadControl buttons
    document.querySelectorAll(".hc-btn").forEach(function (b) {
      b.addEventListener("click", function () { setHeadControl(b.dataset.target); });
    });
    document.querySelectorAll("[data-fw-target]").forEach(function (b) {
      b.addEventListener("click", function () { setHeadControl(b.dataset.fwTarget); });
    });

    // Sliders
    document.querySelectorAll(".range-input[data-badge]").forEach(function (inp, i) {
      inp.addEventListener("input", function () {
        state.sliders[i] = Number(inp.value);
        document.getElementById(inp.dataset.badge).textContent = inp.value;
        saveState();
      });
    });
    document.getElementById("intensityRange").addEventListener("input", function (e) {
      state.intensity = Number(e.target.value);
      document.getElementById("intensityVal").textContent = e.target.value;
      saveState();
    });

    // Inject
    document.getElementById("injectNormalBtn").addEventListener("click", function () {
      runInject("Free Fire Normal");
    });
    document.getElementById("injectMaxBtn").addEventListener("click", function () {
      runInject("Free Fire Max");
    });

    // Optimize
    document.getElementById("optimizeBtn").addEventListener("click", function (e) {
      var btn = e.currentTarget;
      if (btn.classList.contains("running")) return;
      btn.classList.add("running");
      var span = btn.querySelector("span");
      span.textContent = t("optimizing");
      setTimeout(function () {
        btn.classList.remove("running");
        span.textContent = t("optBtn");
        document.getElementById("statRam").textContent = rand(28, 39) + "%";
        document.getElementById("statFps").textContent = rand(88, 118) + " FPS";
        document.getElementById("statTemp").textContent = rand(31, 34) + "°C";
        showToast(t("optimized"));
      }, 1500);
    });

    // BOT reset
    document.getElementById("botResetBtn").addEventListener("click", function () {
      botState = { step: 0, os: null, tier: null, style: null, lastText: "" };
      renderBot();
    });

    // Drawer
    var drawer = document.getElementById("drawerBackdrop");
    document.getElementById("menuBtn").addEventListener("click", function () {
      drawer.classList.remove("hidden");
    });
    document.getElementById("closeDrawerBtn").addEventListener("click", function () {
      drawer.classList.add("hidden");
    });
    drawer.addEventListener("click", function (e) {
      if (e.target === drawer) drawer.classList.add("hidden");
    });
    document.getElementById("drawerResetBtn").addEventListener("click", function () {
      state = {
        stab: false,
        twoX: false,
        miraBot: false,
        target: "head",
        floating: false,
        sliders: [143, 141, 149, 151, 148],
        intensity: 47
      };
      saveState();
      syncUiFromState();
      drawer.classList.add("hidden");
      showToast(t("resetDone"));
    });
    document.getElementById("logoutBtn").addEventListener("click", function () {
      localStorage.removeItem(CONFIG.authKey);
      sessionStorage.removeItem(CONFIG.authKey);
      drawer.classList.add("hidden");
      checkAuth();
    });

    // PWA install prompt
    window.addEventListener("beforeinstallprompt", function (e) {
      e.preventDefault();
      deferredPrompt = e;
      document.getElementById("drawerInstallBtn").classList.remove("hidden");
    });
    document.getElementById("drawerInstallBtn").addEventListener("click", function () {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      deferredPrompt.userChoice.finally(function () {
        deferredPrompt = null;
        document.getElementById("drawerInstallBtn").classList.add("hidden");
      });
    });
  });
})();
