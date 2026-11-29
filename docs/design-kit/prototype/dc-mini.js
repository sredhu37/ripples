/*
 * dc-mini.js: a small stand-in for the Design canvas runtime so the .dc.html
 * screens open directly in any browser, offline.
 *
 * Supports the subset the Ripples screens use:
 *   {{ path }} text and attribute holes, onClick="{{ fn }}" handlers, ref="{{ fn }}" callbacks,
 *   <sc-if value>, <sc-for list as>, <helmet>, data-props defaults,
 *   class Component extends DCLogic { renderVals() } with setState.
 * Links to Foo.dc.html are rewritten to Foo.html.
 * The fixed-size root is scaled to fit the window (letterboxed).
 */
(function () {
  'use strict';

  var style = document.createElement('style');
  style.textContent = 'x-dc{display:none}html,body{margin:0;height:100%;background:#1E1914}' +
    '#dc-stage{position:fixed;left:50%;top:50%;transform-origin:center center}';
  document.head.appendChild(style);

  class DCLogic {
    constructor(props) { this.props = props || {}; this.state = {}; }
    setState(patch) {
      Object.assign(this.state, typeof patch === 'function' ? patch(this.state, this.props) : patch);
      if (this.__render) this.__render();
    }
    forceUpdate() { if (this.__render) this.__render(); }
  }
  window.DCLogic = DCLogic;

  var HOLE = /\{\{\s*([^}]*?)\s*\}\}/g;
  var WHOLE = /^\s*\{\{\s*([^}]*?)\s*\}\}\s*$/;
  var SVG_NS = 'http://www.w3.org/2000/svg';

  function lookup(path, scope) {
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (path === 'null') return null;
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    if (/^'.*'$|^".*"$/.test(path)) return path.slice(1, -1);
    return path.split('.').reduce(function (o, k) { return o == null ? undefined : o[k]; }, scope);
  }

  function interp(str, scope) {
    return str.replace(HOLE, function (_, p) {
      var v = lookup(p, scope);
      return v == null ? '' : String(v);
    });
  }

  var pendingRefs = [];

  function renderChildren(node, scope, parent) {
    for (var i = 0; i < node.childNodes.length; i++) renderNode(node.childNodes[i], scope, parent);
  }

  function renderNode(node, scope, parent) {
    if (node.nodeType === 3) {
      parent.appendChild(document.createTextNode(interp(node.nodeValue, scope)));
      return;
    }
    if (node.nodeType !== 1) return;
    var tag = node.localName;
    if (tag === 'helmet') return;
    if (tag === 'sc-if') {
      var mi = (node.getAttribute('value') || '').match(WHOLE);
      if (mi && lookup(mi[1], scope)) renderChildren(node, scope, parent);
      return;
    }
    if (tag === 'sc-for') {
      var mf = (node.getAttribute('list') || '').match(WHOLE);
      var list = (mf && lookup(mf[1], scope)) || [];
      var as = node.getAttribute('as') || 'item';
      list.forEach(function (item, idx) {
        var s = Object.create(scope);
        s[as] = item;
        s.$index = idx;
        renderChildren(node, s, parent);
      });
      return;
    }
    if (tag === 'dc-import') {
      console.warn('dc-mini: <dc-import> is not supported');
      return;
    }
    var el = node.namespaceURI === SVG_NS
      ? document.createElementNS(SVG_NS, node.tagName)
      : document.createElement(tag);
    for (var a = 0; a < node.attributes.length; a++) {
      var attr = node.attributes[a];
      if (attr.name.indexOf('hint-') === 0) continue;
      var whole = attr.value.match(WHOLE);
      if (attr.name === 'ref' && whole) {
        var ref = lookup(whole[1], scope);
        if (typeof ref === 'function') pendingRefs.push([ref, el]);
        continue;
      }
      if (/^on[a-z]+$/i.test(attr.name) && whole) {
        var fn = lookup(whole[1], scope);
        if (typeof fn === 'function') el.addEventListener(attr.name.slice(2).toLowerCase(), fn);
        continue;
      }
      var v = interp(attr.value, scope);
      if (attr.name === 'href') v = v.replace(/\.dc\.html(?=$|#)/, '.html');
      el.setAttribute(attr.name, v);
    }
    renderChildren(node, scope, el);
    parent.appendChild(el);
  }

  function boot() {
    var xdc = document.querySelector('x-dc');
    var scriptEl = document.querySelector('script[data-dc-script]');
    if (!xdc || !scriptEl) return;

    var helmet = xdc.querySelector('helmet');
    if (helmet) while (helmet.firstChild) document.head.appendChild(helmet.firstChild);

    var meta = JSON.parse(scriptEl.getAttribute('data-props') || '{}');
    var props = {};
    Object.keys(meta).forEach(function (k) {
      if (k.charAt(0) !== '$' && meta[k] && 'default' in meta[k]) props[k] = meta[k].default;
    });

    var Component = new Function('DCLogic', scriptEl.textContent + '\nreturn Component;')(DCLogic);
    var instance = new Component(props);
    if (!instance.state) instance.state = {};

    var stage = document.createElement('div');
    stage.id = 'dc-stage';
    document.body.appendChild(stage);
    xdc.remove();

    var preview = meta.$preview;
    function fit() {
      if (!preview) return;
      var k = Math.min(window.innerWidth / preview.width, window.innerHeight / preview.height);
      stage.style.width = preview.width + 'px';
      stage.style.height = preview.height + 'px';
      stage.style.transform = 'translate(-50%, -50%) scale(' + k + ')';
    }
    window.addEventListener('resize', fit);
    fit();

    instance.__render = function () {
      var vals = instance.renderVals ? instance.renderVals() : {};
      var frag = document.createDocumentFragment();
      pendingRefs = [];
      renderChildren(xdc, vals, frag);
      stage.replaceChildren(frag);
      pendingRefs.forEach(function (r) { r[0](r[1]); });
    };
    instance.__render();
    if (instance.componentDidMount) instance.componentDidMount();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
