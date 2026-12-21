// Zetac language support (DE | EN).
//
// German is the source language: it is written directly in the HTML (and in the
// scripts), so pages work and read correctly without this file. English comes from
// one central dictionary, lang-en.js, which maps the German text to its translation.
// To change a translation, edit lang-en.js; to add new German copy, add its English
// counterpart there (untranslated text simply stays German).
//
// Load order on every page:
//   <head>  <script src="lang.js"></script>              (this file, synchronous)
//   end of <body>  <script src="lang-en.js" defer></script>  before  site.js
//
// This file runs before the page is drawn: it picks the language (?lang=de|en in the
// URL, otherwise the visitor's saved choice, otherwise German), sets <html lang> and,
// for English, keeps the page invisible until lang-en.js has translated it, so German
// never flashes up. The choice is saved in localStorage and applies to every page and
// future visits. Switching (the DE | EN buttons, [data-lang]) translates the current
// page in place, so the visitor stays on the same page, scroll position and form input.
//
// Text added later by scripts (form messages, carousel labels, lightbox captions) is
// translated automatically while English is active (MutationObserver).
//
// API for other scripts (window.ZetacI18n):
//   lang()          current language, 'de' or 'en'
//   set(lang)       switch language (saved)
//   t(german)       translation of a German string in the current language
//   source(el)      the German (source) text of an element, whatever is shown now
//   'zetac:langchange' event on document after every switch (detail: { lang })
(function () {
  'use strict';

  var KEY = 'zetac-lang';
  var DEFAULT = 'de';
  var LANGS = ['de', 'en'];
  var ATTRS = ['alt', 'aria-label', 'aria-roledescription', 'aria-valuetext', 'placeholder', 'title'];
  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, TEMPLATE: 1, svg: 1 };
  var root = document.documentElement;

  var readStored = function () {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  };
  var store = function (value) {
    try { localStorage.setItem(KEY, value); } catch (e) { /* private mode: this visit only */ }
  };

  var fromUrl = (/[?&]lang=(de|en)(?:&|$)/.exec(location.search) || [])[1];
  if (fromUrl) store(fromUrl);
  var current = fromUrl || readStored();
  if (LANGS.indexOf(current) < 0) current = DEFAULT;
  root.lang = current;

  // English: hide the page (html.i18n-pending in zetac.css) until it is translated.
  // Never longer than 3 s, even if lang-en.js fails to load.
  var reveal = function () { root.classList.remove('i18n-pending'); };
  if (current !== DEFAULT) {
    root.classList.add('i18n-pending');
    setTimeout(reveal, 3000);
  }

  // ---------- Dictionary ----------
  var dicts = {};   // lang -> { strings, contexts, patterns }

  // Lookup key: whitespace collapsed; soft hyphens dropped; no-break space and
  // no-break hyphen written as their plain forms, so the dictionary stays readable.
  var norm = function (s) {
    return s.replace(/\u00ad/g, '').replace(/\u00a0/g, ' ').replace(/\u2011/g, '-')
      .replace(/\s+/g, ' ').trim();
  };

  var lookup = function (text, ctx, lang) {
    var d = dicts[lang || current];
    if (!d) return null;
    var key = norm(text);
    if (!key) return null;
    var c = ctx && d.contexts[ctx];
    if (c && Object.prototype.hasOwnProperty.call(c, key)) return c[key];
    if (Object.prototype.hasOwnProperty.call(d.strings, key)) return d.strings[key];
    // Patterns for text built from parts, e.g. "2 von 4: Kasse" -> "2 of 4: Checkout".
    // In a template, $1 inserts a captured group as is, {1} inserts it translated.
    for (var i = 0; i < d.patterns.length; i++) {
      var m = d.patterns[i][0].exec(key);
      if (m) {
        return d.patterns[i][1].replace(/\{(\d)\}|\$(\d)/g, function (all, tr, raw) {
          if (raw) return m[raw];
          var part = m[tr] || '';
          var hit = lookup(part, ctx, lang);
          return hit === null ? part : hit;
        });
      }
    }
    return null;
  };

  var t = function (german) {
    if (current === DEFAULT || german == null) return german;
    var hit = lookup(String(german), null);
    return hit === null ? german : hit;
  };

  // ---------- Translating the DOM ----------
  // Every translated text node / attribute remembers its German source and what was
  // written, so it can be switched back, and so new text set by scripts is recognised.
  var origText = new WeakMap(), outText = new WeakMap();
  var origAttr = new WeakMap(), outAttr = new WeakMap();   // el -> { attr: value }

  var excluded = function (el) {
    for (; el && el !== root; el = el.parentElement) {
      if (SKIP[el.nodeName] || el.getAttribute('translate') === 'no') return true;
      // Text marked as another language (e.g. lang="en" brand tagline) stays as is.
      var l = el.getAttribute('lang');
      if (l && l.slice(0, 2) !== 'de') return true;
    }
    return false;
  };
  var contextOf = function (el) {
    var c = el && el.closest('[data-i18n-ctx]');
    return c ? c.getAttribute('data-i18n-ctx') : null;
  };
  var render = function (source, ctx) {
    if (current === DEFAULT) return source;
    var hit = lookup(source, ctx);
    if (hit === null) return source;
    // Keep the original's surrounding spaces (text next to inline elements).
    var lead = /^\s*/.exec(source)[0], trail = /\s*$/.exec(source)[0];
    return (norm(source) ? lead : '') + hit + (norm(source) ? trail : '');
  };

  var doText = function (node) {
    var value = node.nodeValue;
    if (!value || !value.trim()) return;
    // New text from a script (not what we wrote): it becomes the source.
    if (!origText.has(node) || value !== outText.get(node)) origText.set(node, value);
    var out = render(origText.get(node), contextOf(node.parentElement));
    if (out !== value) node.nodeValue = out;
    outText.set(node, out);
  };

  var doAttr = function (el, name) {
    var value = el.getAttribute(name);
    if (value === null || !value.trim()) return;
    var orig = origAttr.get(el), out = outAttr.get(el);
    if (!orig) { orig = {}; out = {}; origAttr.set(el, orig); outAttr.set(el, out); }
    if (!(name in orig) || value !== out[name]) orig[name] = value;
    var next = render(orig[name], contextOf(el));
    if (next !== value) el.setAttribute(name, next);
    out[name] = next;
  };

  var translateTree = function (node) {
    if (node.nodeType === 3) {
      if (!excluded(node.parentElement)) doText(node);
      return;
    }
    if (node.nodeType !== 1 || excluded(node)) return;
    var walker = document.createTreeWalker(node, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (n.nodeType === 1 && (SKIP[n.nodeName] || n.getAttribute('translate') === 'no' ||
            (n.getAttribute('lang') && n.getAttribute('lang').slice(0, 2) !== 'de'))) {
          return NodeFilter.FILTER_REJECT;   // skip the whole subtree
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    for (var n = node; n; n = walker.nextNode()) {
      if (n.nodeType === 3) { doText(n); continue; }
      for (var i = 0; i < ATTRS.length; i++) if (n.hasAttribute(ATTRS[i])) doAttr(n, ATTRS[i]);
    }
  };

  var translateHead = function () {
    var title = document.querySelector('title');
    if (title && title.firstChild) doText(title.firstChild);
    document.querySelectorAll('meta[name="description"], meta[property="og:title"], meta[property="og:description"]')
      .forEach(function (m) { doAttr(m, 'content'); });
  };

  // While English is active, translate whatever scripts add or change later.
  var observer = 'MutationObserver' in window ? new MutationObserver(function (records) {
    records.forEach(function (r) {
      if (r.type === 'childList') {
        r.addedNodes.forEach(translateTree);
      } else if (r.type === 'characterData') {
        if (!excluded(r.target.parentElement)) doText(r.target);
      } else if (r.type === 'attributes' && !excluded(r.target)) {
        doAttr(r.target, r.attributeName);
      }
    });
  }) : null;
  var observing = false;
  var observe = function (on) {
    if (!observer || on === observing || !document.body) return;
    observing = on;
    if (on) {
      observer.observe(document.body, {
        childList: true, characterData: true, subtree: true,
        attributes: true, attributeFilter: ATTRS
      });
    } else {
      observer.disconnect();
    }
  };

  // ---------- Switcher ----------
  var syncButtons = function () {
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === current));
    });
  };

  var apply = function () {
    if (!document.body) return;
    observe(false);
    root.lang = current;
    translateHead();
    translateTree(document.body);
    syncButtons();
    observe(current !== DEFAULT && !!dicts[current]);
  };

  var set = function (lang) {
    if (LANGS.indexOf(lang) < 0) return;
    store(lang);
    if (lang === current) return;
    current = lang;
    apply();
    document.dispatchEvent(new CustomEvent('zetac:langchange', { detail: { lang: lang } }));
  };

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-lang]');
    if (!b) return;
    e.preventDefault();
    set(b.getAttribute('data-lang'));
  });

  // The DE | EN buttons are parsed after this file runs: mark the active one once the
  // document is ready (also covers German visitors when lang-en.js is slow).
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', syncButtons);
  } else {
    syncButtons();
  }

  window.ZetacI18n = {
    lang: function () { return current; },
    set: set,
    t: t,
    source: function (el) {
      var s = '';
      var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      for (var n; (n = w.nextNode());) s += origText.has(n) && n.nodeValue === outText.get(n) ? origText.get(n) : n.nodeValue;
      return s;
    },
    // Called by lang-en.js (and any later language file) with its dictionary.
    register: function (lang, data) {
      var strings = {}, contexts = {};
      Object.keys(data.strings || {}).forEach(function (k) { strings[norm(k)] = data.strings[k]; });
      Object.keys(data.contexts || {}).forEach(function (c) {
        contexts[c] = {};
        Object.keys(data.contexts[c]).forEach(function (k) { contexts[c][norm(k)] = data.contexts[c][k]; });
      });
      dicts[lang] = { strings: strings, contexts: contexts, patterns: data.patterns || [] };
      if (lang === current) apply();
      if (lang === current || current === DEFAULT) reveal();
    }
  };
})();
