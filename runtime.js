/* Lucky Lounge app engine: renders the screen templates, handles taps,
   moves between screens, keeps one shared chip balance and saves progress. */
(function () {
  'use strict';
  var APP = window.APP = window.APP || {};
  APP.screens = APP.screens || {};
  var SVGNS = 'http://www.w3.org/2000/svg';
  var BOOL_ATTRS = { disabled: 1, checked: 1, hidden: 1, readonly: 1, selected: 1, required: 1 };

  // ---------- saving ----------
  var store = APP.store = {
    get: function (k, d) {
      try { var v = window.localStorage.getItem('luckylounge:' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; }
    },
    set: function (k, v) {
      try { window.localStorage.setItem('luckylounge:' + k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ }
    }
  };

  // ---------- one chip balance for the whole app ----------
  var Bank = APP.Bank = {
    balance: store.get('balance', 12450),
    lastClaim: store.get('lastClaim', 0),
    daily: 2500,
    set: function (v) {
      v = Math.max(0, Math.round(Number(v) || 0));
      if (v !== this.balance) { this.balance = v; store.set('balance', v); }
    },
    msLeft: function () { return this.lastClaim ? Math.max(0, this.lastClaim + 86400000 - Date.now()) : 0; },
    ready: function () { return this.msLeft() === 0; },
    claim: function () {
      if (!this.ready()) return false;
      this.set(this.balance + this.daily);
      this.lastClaim = Date.now(); store.set('lastClaim', this.lastClaim);
      return true;
    }
  };

  // ---------- reduce motion: device setting or the in-app switch ----------
  var calm = false;
  var realMatch = window.matchMedia ? window.matchMedia.bind(window) : null;
  function fakeMQ(q, m) { return { matches: m, media: q, onchange: null, addListener: function () {}, removeListener: function () {}, addEventListener: function () {}, removeEventListener: function () {} }; }
  window.matchMedia = function (q) {
    if (calm && /prefers-reduced-motion:\s*reduce/.test(q)) return fakeMQ(q, true);
    return realMatch ? realMatch(q) : fakeMQ(q, false);
  };

  // ---------- component base class used by every screen ----------
  function DCLogic(props) { this.props = props || {}; this.state = {}; }
  DCLogic.prototype.setState = function (update, cb) {
    var patch = typeof update === 'function' ? update(this.state, this.props) : update;
    if (patch) this.state = Object.assign({}, this.state, patch);
    APP.requestRender(this);
    if (cb) Promise.resolve().then(cb);
  };
  DCLogic.prototype.forceUpdate = function () { APP.requestRender(this); };
  window.DCLogic = DCLogic;

  // ---------- template rendering ----------
  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;
  function Scope(vars, parent) { this.vars = vars || {}; this.parent = parent || null; }
  Scope.prototype.get = function (k) {
    if (Object.prototype.hasOwnProperty.call(this.vars, k) || (this.vars && k in Object(this.vars))) return this.vars[k];
    return this.parent ? this.parent.get(k) : undefined;
  };
  function lookup(expr, scope) {
    expr = String(expr).trim();
    if (expr === 'true') return true;
    if (expr === 'false') return false;
    if (expr === 'null') return null;
    if (/^-?\d+(\.\d+)?$/.test(expr)) return Number(expr);
    var parts = expr.split('.');
    var v = scope.get(parts[0]);
    for (var i = 1; i < parts.length && v != null; i++) v = v[parts[i]];
    return v;
  }
  function whole(str) { var m = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/.exec(str || ''); return m ? m[1] : null; }
  function interp(str, scope) { return str.replace(HOLE, function (_, e) { var v = lookup(e, scope); return v == null ? '' : String(v); }); }

  function renderNodes(nodes, scope, ctx, out) {
    for (var i = 0; i < nodes.length; i++) renderNode(nodes[i], scope, ctx, out);
    return out;
  }
  function renderNode(n, scope, ctx, out) {
    if (n.nodeType === 3) {
      out.push(document.createTextNode(n.nodeValue.indexOf('{{') === -1 ? n.nodeValue : interp(n.nodeValue, scope)));
      return;
    }
    if (n.nodeType !== 1) return;
    var tag = n.localName;
    if (tag === 'sc-for') {
      var list = lookup(whole(n.getAttribute('list')) || 'null', scope) || [];
      var as = n.getAttribute('as') || 'item';
      for (var i = 0; i < list.length; i++) {
        var vars = {}; vars[as] = list[i]; vars.$index = i;
        renderNodes(n.childNodes, new Scope(vars, scope), ctx, out);
      }
      return;
    }
    if (tag === 'sc-if') {
      if (lookup(whole(n.getAttribute('value')) || 'false', scope)) renderNodes(n.childNodes, scope, ctx, out);
      return;
    }
    var el = n.namespaceURI === SVGNS ? document.createElementNS(SVGNS, tag) : document.createElement(tag);
    var attrs = n.attributes;
    for (var a = 0; a < attrs.length; a++) {
      var name = attrs[a].name, val = attrs[a].value;
      if (name.indexOf('hint-') === 0) continue;
      if (/^on[a-z]+$/.test(name)) {
        var fe = whole(val), fn = fe ? lookup(fe, scope) : null;
        if (typeof fn === 'function') {
          var id = ctx.handlers.push(fn) - 1;
          var ev = (name === 'onchange' && tag === 'input') ? 'input' : name.slice(2);
          el.setAttribute('data-on-' + ev, String(id));
        }
        continue;
      }
      var w = whole(val);
      if (w !== null) {
        var v = lookup(w, scope);
        if (BOOL_ATTRS[name]) { if (v) el.setAttribute(name, ''); continue; }
        if (v == null) continue;
        el.setAttribute(name, String(v));
        continue;
      }
      el.setAttribute(name, val.indexOf('{{') === -1 ? val : interp(val, scope));
    }
    var kids = renderNodes(n.childNodes, scope, ctx, []);
    for (var k = 0; k < kids.length; k++) el.appendChild(kids[k]);
    out.push(el);
  }

  // ---------- update the page in place so animations and inputs survive ----------
  function syncAttrs(o, n) {
    var i, a;
    for (i = o.attributes.length - 1; i >= 0; i--) { a = o.attributes[i].name; if (!n.hasAttribute(a)) o.removeAttribute(a); }
    for (i = 0; i < n.attributes.length; i++) { a = n.attributes[i]; if (o.getAttribute(a.name) !== a.value) o.setAttribute(a.name, a.value); }
  }
  function morph(oldEl, newEl) {
    var oldKids = Array.prototype.slice.call(oldEl.childNodes);
    var newKids = Array.prototype.slice.call(newEl.childNodes);
    for (var i = 0; i < newKids.length; i++) {
      var o = oldKids[i], nw = newKids[i];
      if (!o) { oldEl.appendChild(nw); continue; }
      if (o.nodeType !== nw.nodeType || o.nodeName !== nw.nodeName) { oldEl.replaceChild(nw, o); continue; }
      if (o.nodeType === 3) { if (o.nodeValue !== nw.nodeValue) o.nodeValue = nw.nodeValue; continue; }
      if (o.nodeType === 1) {
        syncAttrs(o, nw);
        if (o.localName === 'input') {
          if (nw.hasAttribute('value') && String(o.value) !== nw.getAttribute('value')) o.value = nw.getAttribute('value');
          o.disabled = nw.hasAttribute('disabled');
        }
        if (o.localName === 'button') o.disabled = nw.hasAttribute('disabled');
        morph(o, nw);
      }
    }
    for (var j = oldKids.length - 1; j >= newKids.length; j--) oldEl.removeChild(oldKids[j]);
  }

  // ---------- screens ----------
  var instances = {};
  var current = null;
  var handlers = [];
  var appEl, frameEl, stageEl;
  var fmt = function (n) { return Number(n).toLocaleString('en-GB'); };

  // where each game keeps your chips
  var BANK = {
    Blackjack: { get: function (s) { return s.balance; }, set: function (inst, v) { inst.state.balance = v; } },
    Roulette: { get: function (s) { return s.balance; }, set: function (inst, v) { inst.state.balance = v; } },
    Slots: { get: function (s) { return s.balance; }, set: function (inst, v) { inst.state.balance = v; } },
    ThreeCardPoker: { get: function (s) { return s.balance; }, set: function (inst, v) { inst.state.balance = v; } },
    Shop: { get: function (s) { return s.balance; }, set: function (inst, v) { inst.state.balance = v; } },
    Poker: { get: function (s) { return s.players[0].chips; }, set: function (inst, v) { inst.state.players[0].chips = v; } }
  };
  // a fresh start for games that deal straight away, using your saved chips
  var FIRST = {
    Blackjack: function (inst) { inst.state = inst.startRound({ balance: Bank.balance, bet: 100, shoe: [] }); },
    Poker: function (inst) {
      var players = inst.state.players.map(function (p) { return Object.assign({}, p); });
      players[0].chips = Bank.balance;
      inst.state = Object.assign(inst.newHand({ players: players, dealerPos: 3 }), { raise: 200 });
    }
  };
  var SAVED = { Settings: 1, Accessibility: 1, Shop: 1 };

  function resolve(name) {
    if (name === 'Main' || name === 'Desktop') return window.innerWidth >= 900 ? 'Desktop' : 'Main';
    return APP.screens[name] ? name : 'Main';
  }
  function getInstance(name) {
    if (instances[name]) return instances[name];
    var def = APP.screens[name];
    if (!def.tpl) { def.tpl = document.createElement('template'); def.tpl.innerHTML = def.template; }
    var Logic = def.make();
    var inst = new Logic({});
    if (SAVED[name]) {
      var saved = store.get('screen:' + name, null);
      if (saved) inst.state = Object.assign({}, inst.state, saved, { overlay: null, help: false });
    }
    if (FIRST[name]) FIRST[name](inst);
    instances[name] = inst;
    return inst;
  }

  APP.requestRender = function (inst) {
    if (!current || instances[current] !== inst) return;
    if (APP._pending) return;
    APP._pending = true;
    var run = function () { APP._pending = false; render(); };
    if (window.requestAnimationFrame) window.requestAnimationFrame(run); else setTimeout(run, 0);
  };

  function applyAccessibility() {
    var a = store.get('screen:Accessibility', null) || {};
    var root = document.documentElement;
    root.classList.toggle('a11y-lexend', a.font === 'lexend');
    root.classList.toggle('a11y-atkinson', a.font === 'atkinson');
    root.classList.toggle('a11y-calm', !!a.motion);
    calm = !!a.motion;
  }

  function layout() {
    var wide = current === 'Desktop';
    document.body.classList.toggle('wide', wide);
    if (wide) { frameEl.style.transform = ''; frameEl.style.left = ''; frameEl.style.top = ''; return; }
    var s = Math.min(window.innerWidth / 390, window.innerHeight / 844);
    frameEl.style.transform = 'scale(' + s + ')';
    frameEl.style.left = Math.max(0, (window.innerWidth - 390 * s) / 2) + 'px';
    frameEl.style.top = Math.max(0, (window.innerHeight - 844 * s) / 2) + 'px';
  }

  function render() {
    if (!current) return;
    var def = APP.screens[current], inst = getInstance(current);
    var vals = inst.renderVals ? inst.renderVals() : {};
    var ready = Bank.ready();
    var left = Bank.msLeft();
    var globals = {
      bank: fmt(Bank.balance),
      dailyTitle: ready ? fmt(Bank.daily) + ' free chips are ready' : 'Next free chips in ' + Math.floor(left / 3600000) + 'h ' + Math.floor(left % 3600000 / 60000) + 'm',
      dailyCta: ready ? 'Claim' : 'View'
    };
    var scope = new Scope(Object.assign(globals, vals), null);
    var ctx = { handlers: [] };
    var holder = document.createElement('div');
    var nodes = renderNodes(def.tpl.content.childNodes, scope, ctx, []);
    for (var i = 0; i < nodes.length; i++) holder.appendChild(nodes[i]);
    morph(appEl, holder);
    handlers = ctx.handlers;
    var bank = BANK[current];
    if (bank) Bank.set(bank.get(inst.state));
    if (SAVED[current]) {
      var keep = Object.assign({}, inst.state); delete keep.overlay; delete keep.help;
      store.set('screen:' + current, keep);
    }
    if (current === 'Accessibility') applyAccessibility();
  }

  function show(name) {
    current = resolve(name);
    var inst = getInstance(current);
    var bank = BANK[current];
    if (bank && bank.get(inst.state) !== Bank.balance) bank.set(inst, Bank.balance);
    while (appEl.firstChild) appEl.removeChild(appEl.firstChild);
    layout();
    render();
    try { window.scrollTo(0, 0); } catch (e) { /* not available */ }
  }
  // inside another page (like a preview frame) keep the route in memory; on its own use the address bar so Back works
  var useHash = (function () { try { return window.self === window.top; } catch (e) { return false; } })();
  APP.go = function (name) {
    if (!useHash) { show(name); return; }
    var target = '#/' + name;
    if (window.location.hash !== target) window.location.hash = target; else show(name);
  };

  function routeFromHash() {
    var m = /^#\/([A-Za-z]+)/.exec(window.location.hash || '');
    show(m ? m[1] : 'Main');
  }

  function dispatch(type, e) {
    var el = e.target;
    while (el && el !== appEl && !(el.getAttribute && el.getAttribute('data-on-' + type) !== null)) el = el.parentNode;
    if (!el || el === appEl) return false;
    var fn = handlers[Number(el.getAttribute('data-on-' + type))];
    if (fn) { fn(e); return true; }
    return false;
  }

  APP.start = function () {
    stageEl = document.getElementById('stage');
    frameEl = document.getElementById('frame');
    appEl = document.getElementById('app');
    applyAccessibility();
    appEl.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a[href]') : null;
      if (a) {
        var href = a.getAttribute('href');
        var m = /^([A-Za-z]+)\.dc\.html$/.exec(href);
        if (m) { e.preventDefault(); APP.go(m[1]); return; }
      }
      dispatch('click', e);
    });
    appEl.addEventListener('input', function (e) { dispatch('input', e); });
    appEl.addEventListener('change', function (e) { dispatch('change', e); });
    if (useHash) window.addEventListener('hashchange', routeFromHash);
    window.addEventListener('resize', function () {
      var want = resolve(current === 'Desktop' ? 'Main' : current);
      if ((current === 'Main' || current === 'Desktop') && want !== current) show(want); else layout();
    });
    setInterval(function () {
      if (current === 'DailyChips' || current === 'Main' || current === 'Desktop') render();
    }, 1000);
    if (useHash) routeFromHash(); else show('Main');
  };
})();
