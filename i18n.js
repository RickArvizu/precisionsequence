/* Precision Sequence language toggle */
(function () {
  var PACK = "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";
  var DICT = {};
  var DESC = {};
  var SIZE = { Blend: "Mezcla", Standard: "Estándar" };
  var PURITY = { "Research Grade": "Grado de investigación" };
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, NOSCRIPT: 1 };
  var KEY = "ps-lang";
  var lang = "en";
  try { lang = localStorage.getItem(KEY) === "es" ? "es" : "en"; } catch (e) {}

  function translateString(value) {
    if (lang !== 'es' || value == null) return value;
    var s = String(value);
    if (DICT[s]) return DICT[s];
    var trimmed = s.trim();
    if (DICT[trimmed] && trimmed !== s) {
      return s.replace(trimmed, DICT[trimmed]);
    }
    var miles = trimmed.match(/^Distance: ([0-9.]+) miles$/);
    if (miles) return s.replace(trimmed, 'Distancia: ' + miles[1] + ' millas');
    var add = trimmed.match(/^Add (\$[0-9.,]+) for free shipping$/);
    if (add) return s.replace(trimmed, 'Añada ' + add[1] + ' para envío gratis');
    var fee = trimmed.match(/^Shipping (\$[0-9.,]+)$/);
    if (fee) return s.replace(trimmed, 'Envío ' + fee[1]);
    var count = trimmed.match(/^(\d+) products?$/);
    if (count) return s.replace(trimmed, count[1] + (count[1] === '1' ? ' producto' : ' productos'));
    var applied = trimmed.match(/^(.+?) is applied\. Prices include this code\.?$/);
    if (applied) {
      var label = DICT[applied[1]] || applied[1];
      return s.replace(trimmed, label + ' está aplicado. Los precios incluyen este código.');
    }
    var appliedShort = trimmed.match(/^(.+?) is applied\.$/);
    if (appliedShort) {
      var label2 = DICT[appliedShort[1]] || appliedShort[1];
      return s.replace(trimmed, label2 + ' está aplicado.');
    }
    var meta = trimmed.match(/^(.*?) · (.*?)(?: purity)?$/);
    if (meta) {
      var size = SIZE[meta[1]] || meta[1];
      var purity = PURITY[meta[2]] || meta[2];
      var suffix = / purity$/.test(trimmed) ? ' de pureza' : '';
      if (size !== meta[1] || purity !== meta[2] || suffix) {
        return s.replace(trimmed, size + ' · ' + purity + suffix);
      }
    }
    return s;
  }

  window.psLang = lang;
  window.psT = translateString;
  window.psCat = function (c) { return translateString(c); };
  window.psSize = function (s) { return SIZE[s] && lang === 'es' ? SIZE[s] : s; };
  window.psPurity = function (s) { return PURITY[s] && lang === 'es' ? PURITY[s] : s; };
  window.psDesc = function (p) { return lang === 'es' && p && DESC[p.id] ? DESC[p.id] : (p ? p.description : ''); };
  window.psConfirmPay = function (total) {
    return lang === 'es'
      ? '¿Confirmar el pago de ' + total + ' (incluye la entrega)?\n\nSe abrirá un pago de Square con este importe exacto.'
      : 'Confirm payment of ' + total + ' (includes delivery)?\n\nThis will open a Square checkout with this exact amount.';
  };

  function css() {
    if (document.getElementById('ps-lang-css')) return;
    var style = document.createElement('style');
    style.id = 'ps-lang-css';
    style.textContent = '.ps-lang{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 10px;border-radius:999px;border:1px solid rgba(255,255,255,.35);background:transparent;color:#fff;font:700 12px/1 Inter,system-ui,sans-serif;letter-spacing:.04em;cursor:pointer}.ps-lang .dim{opacity:.45}.ps-lang-track{width:44px;height:24px;border-radius:999px;background:#08240c;position:relative;flex:0 0 auto}.ps-lang-knob{position:absolute;top:2px;left:2px;width:20px;height:20px;border-radius:50%;background:#4CAF50;transition:transform .2s ease}.ps-lang.on-es .ps-lang-knob{transform:translateX(20px)}.ps-lang.light{color:#1c1c1c;border-color:#d7ddd7;background:#fff}.ps-lang.light .ps-lang-track{background:#e7eee7}@media (prefers-reduced-motion:reduce){.ps-lang-knob{transition:none}}';
    document.head.appendChild(style);
  }

  function button(id, light) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = id;
    btn.className = 'ps-lang' + (lang === 'es' ? ' on-es' : '') + (light ? ' light' : '');
    btn.setAttribute('role', 'switch');
    btn.setAttribute('aria-checked', lang === 'es' ? 'true' : 'false');
    btn.setAttribute('aria-label', lang === 'es' ? 'Idioma: español. Cambiar a inglés' : 'Language: English. Switch to Spanish');
    btn.innerHTML = '<span class="' + (lang === 'en' ? '' : 'dim') + '">EN</span><span class="ps-lang-track" aria-hidden="true"><span class="ps-lang-knob"></span></span><span class="' + (lang === 'es' ? '' : 'dim') + '">ES</span>';
    btn.addEventListener('click', function () {
      try { localStorage.setItem(KEY, lang === 'es' ? 'en' : 'es'); } catch (e) {}
      location.reload();
    });
    return btn;
  }

  function mount() {
    css();
    document.documentElement.lang = lang;
    if (!document.getElementById('psLangToggle')) {
      var tools = document.querySelector('header .shrink-0');
      if (tools) tools.insertBefore(button('psLangToggle', false), tools.firstChild);
    }
    var gate = document.getElementById('ageGate');
    if (gate && !document.getElementById('psLangToggleGate')) {
      gate.appendChild(button('psLangToggleGate', true));
      var gateBtn = document.getElementById('psLangToggleGate');
      gateBtn.style.position = 'absolute';
      gateBtn.style.top = '16px';
      gateBtn.style.right = '16px';
      gateBtn.style.zIndex = '2';
    }
  }

  var applying = false;
  function translateTree(root) {
    if (lang !== 'es' || !root || applying) return;
    applying = true;
    try {
      var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode: function (node) {
          var p = node.parentElement;
          if (!p || SKIP[p.tagName]) return NodeFilter.FILTER_REJECT;
          if (p.closest && p.closest('.ps-lang')) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
      });
      var nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach(function (node) {
        var next = translateString(node.nodeValue);
        if (next !== node.nodeValue) node.nodeValue = next;
      });
      var titled = root.querySelectorAll ? root.querySelectorAll('[placeholder],[aria-label]') : [];
      titled.forEach(function (el) {
        ['placeholder', 'aria-label'].forEach(function (attr) {
          if (!el.hasAttribute(attr)) return;
          var store = 'data-ps-' + attr;
          if (!el.hasAttribute(store)) el.setAttribute(store, el.getAttribute(attr));
          var next = translateString(el.getAttribute(store));
          if (next !== el.getAttribute(attr)) el.setAttribute(attr, next);
        });
      });
      if (document.title) {
        var titleNext = translateString(document.title);
        if (titleNext !== document.title) document.title = titleNext;
      }
    } finally {
      applying = false;
    }
  }

  function hookRenders() {
    ['renderProducts', 'renderProductPage', 'updateCartUI', 'renderCheckout', 'paintCatalog', 'showMore', 'paintPromoNote', 'initCatalog', 'refreshPrices'].forEach(function (name) {
      var fn = window[name];
      if (typeof fn !== 'function' || fn.__psHook) return;
      var wrapped = function () {
        var result = fn.apply(this, arguments);
        try { translateTree(document.body); } catch (err) {}
        return result;
      };
      wrapped.__psHook = true;
      window[name] = wrapped;
    });
  }

  window.psApply = function () { translateTree(document.body); };

  function boot() {
    mount();
    hookRenders();
    try { translateTree(document.body); } catch (err) {}
    window.PS_BOOT = 'ok';
    if (!window.__psLangObs && window.MutationObserver) {
      window.__psLangObs = new MutationObserver(function () {
        if (!applying) translateTree(document.body);
      });
      window.__psLangObs.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
    }
    setTimeout(function () { hookRenders(); translateTree(document.body); }, 0);
    setTimeout(function () { hookRenders(); translateTree(document.body); }, 400);
  }


  function unpack(b64) {
    var bin = Uint8Array.from(atob(b64), function (c) { return c.charCodeAt(0); });
    if (typeof DecompressionStream !== "function") return Promise.reject(new Error("no gzip"));
    var stream = new Blob([bin]).stream().pipeThrough(new DecompressionStream("gzip"));
    return new Response(stream).text().then(function (text) { return JSON.parse(text); });
  }

  if (lang !== "es") {
    boot();
  } else {
    unpack(PACK).then(function (data) {
      DICT = data.dict;
      DESC = data.desc;
      boot();
    }).catch(function () { boot(); });
  }
})();
