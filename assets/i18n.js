/* Selector de idioma — Walberry */
(function(){
  var DICT = window.WALBERRY_I18N || {};
  var KEY = 'walberry-lang';
  var NAMES = {es:'ES', en:'EN', ar:'عربي', zh:'中文', ru:'RU'};

  var nodes = [];
  var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
  var n;
  while ((n = walker.nextNode())) {
    var raw = n.nodeValue, t = raw.trim();
    if (t && DICT[t]) nodes.push({n:n, raw:raw, t:t});
  }

  var btn = document.getElementById('langBtn');
  var menu = document.getElementById('langMenu');
  var now = document.getElementById('langNow');
  if (!btn || !menu) return;

  function apply(lang){
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
    for (var i=0;i<nodes.length;i++){
      var o = nodes[i], v = o.t;
      if (lang !== 'es' && DICT[o.t] && DICT[o.t][lang]) v = DICT[o.t][lang];
      o.n.nodeValue = o.raw.replace(o.t, v);
    }
    if (now) now.textContent = NAMES[lang] || lang.toUpperCase();
    var bs = menu.querySelectorAll('button');
    for (var j=0;j<bs.length;j++) bs[j].setAttribute('aria-current', String(bs[j].dataset.lang === lang));
    try { localStorage.setItem(KEY, lang); } catch(e){}
  }

  function cerrar(){ menu.hidden = true; btn.setAttribute('aria-expanded','false'); }

  btn.addEventListener('click', function(e){
    e.stopPropagation();
    var abierto = !menu.hidden;
    menu.hidden = abierto;
    btn.setAttribute('aria-expanded', String(!abierto));
  });
  menu.addEventListener('click', function(e){
    var b = e.target.closest('button[data-lang]');
    if (!b) return;
    apply(b.dataset.lang); cerrar();
  });
  document.addEventListener('click', function(e){
    if (!menu.hidden && !menu.contains(e.target) && e.target !== btn) cerrar();
  });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape') cerrar(); });

  var guardado = 'es';
  try { guardado = localStorage.getItem(KEY) || 'es'; } catch(e){}
  if (guardado !== 'es' && DICT && Object.keys(DICT).length) apply(guardado);
})();
