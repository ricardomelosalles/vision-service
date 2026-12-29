/* Versão de celular sempre no celular.
   Quando o Chrome do celular está em "Site para computador", a página recebe uma tela falsa de ~980 px
   e mostra a versão de computador em miniatura. Aqui o aparelho é reconhecido pela tela real e pelo toque:
   a página passa a usar a largura real do celular e todas as regras feitas para celular. */
(function () {
  var html = document.documentElement, ativo = false;
  var COND = /\(\s*(max|min)-width\s*:\s*(\d+(?:\.\d+)?)px\s*\)/g, UNID = /(-?\d*\.?\d+)(s|d|l)?(vw|vh)\b/g;
  function cadaRegra(fn) {
    for (var i = 0; i < document.styleSheets.length; i++) {
      var rules; try { rules = document.styleSheets[i].cssRules; } catch (e) { continue; }
      (function passa(lista) { for (var j = 0; j < lista.length; j++) { var r = lista[j]; fn(r); if (r.cssRules) passa(r.cssRules); } })(rules);
    }
  }
  function aplica(w, h) {
    cadaRegra(function (r) {
      if (r.media && r.cssRules) {
        if (r._orig === undefined) r._orig = r.media.mediaText;
        if (w === null) { r.media.mediaText = r._orig; return; }
        var novas = [];
        r._orig.split(',').forEach(function (q) {
          var ok = true;
          q.replace(COND, function (m, t, v) { v = parseFloat(v); if ((t === 'max' && w > v) || (t === 'min' && w < v)) ok = false; return m; });
          if (!ok) return;
          q = q.replace(COND, '').replace(/\band(\s+and)+\b/g, 'and').replace(/^\s*and\b|\band\s*$/g, '').trim();
          novas.push(q || 'all');
        });
        r.media.mediaText = novas.length ? novas.join(', ') : 'not all';
      } else if (r.style) {
        for (var k = 0; k < r.style.length; k++) {
          var p = r.style[k], v = r.style.getPropertyValue(p);
          if (!r._vals) r._vals = {};
          if (r._vals[p] === undefined) { if (!/v[wh]\b/.test(v)) continue; r._vals[p] = v; }
          var o = r._vals[p], pr = r.style.getPropertyPriority(p);
          r.style.setProperty(p, w === null ? o : o.replace(UNID, function (m, n, x, u) { return (parseFloat(n) * (u === 'vw' ? w : h) / 100).toFixed(2) + 'px'; }), pr);
        }
      }
    });
  }
  function ajusta() {
    var sw = screen.width, sh = screen.height, menor = Math.min(sw, sh);
    var toque = window.matchMedia && matchMedia('(pointer:coarse)').matches;
    var w = window.innerHeight >= window.innerWidth ? menor : Math.max(sw, sh);
    var falso = toque && menor > 0 && menor < 600 && window.innerWidth > w * 1.35;
    if (!falso) { if (ativo) { html.style.zoom = ''; delete html.dataset.celular; aplica(null); ativo = false; } return; }
    var z = window.innerWidth / w;
    html.dataset.celular = '1'; html.style.zoom = z.toFixed(4);
    aplica(w, window.innerHeight / z); ativo = true;
  }
  window.ajustaCelular = ajusta;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ajusta); else ajusta();
  window.addEventListener('load', ajusta);
  window.addEventListener('orientationchange', function () { setTimeout(ajusta, 300); });
})();
