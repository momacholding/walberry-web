/* Selector de idioma — Walberry */
(function(){
  var DICT = window.WALBERRY_I18N || {};
  var KEY = 'walberry-lang';
  var NAMES = {es:'ES', en:'EN', ar:'عربي', zh:'中文', ru:'RU'};


  var EXTRA = {
    "Ir al contenido": {en:"Skip to content"},
    "Contacto": {en:"Contact"},
    "Hablemos de lo que necesitas.": {en:"Let's talk about what you need."},
    "Escríbenos si quieres conocer el grupo, plantear una colaboración o contratar Marketing, Business Advisory o Technology Development.": {en:"Write to us if you would like to know the group, propose a collaboration or engage Marketing, Business Advisory or Technology Development."},
    "Correo": {en:"Email"},
    "CORREO": {en:"EMAIL"},
    "Base": {en:"Based in"},
    "Dubái, Emiratos Árabes Unidos": {en:"Dubai, United Arab Emirates"},
    "Respuesta": {en:"Response"},
    "En dos días laborables": {en:"Within two business days"},
    "Nombre": {en:"Name"},
    "NOMBRE": {en:"NAME"},
    "Empresa": {en:"Company"},
    "EMPRESA": {en:"COMPANY"},
    "(opcional)": {en:"(optional)"},
    "Motivo": {en:"Subject"},
    "Elige una opción": {en:"Choose an option"},
    "Información del grupo": {en:"Group information"},
    "Inversión y cartera": {en:"Investment and portfolio"},
    "Otro": {en:"Other"},
    "Mensaje": {en:"Message"},
    "MENSAJE": {en:"MESSAGE"},
    "He leído y acepto que Walberry use estos datos para responderme.": {en:"I have read and agree that Walberry may use these details to reply to me."},
    "Enviar mensaje": {en:"Send message"},
    "ENVIAR MENSAJE": {en:"SEND MESSAGE"},
    "Tus datos no se usan para enviarte comunicaciones comerciales ni se ceden a terceros.": {en:"Your details are not used for commercial communications and are not shared with third parties."},
    "El grupo": {en:"The group"},
    "Servicios": {en:"Services"},
    "Formulario": {en:"Form"},
    "Menú": {en:"Menu"},
    "Idioma": {en:"Language"},
    "Walberry, inicio": {en:"Walberry, home"},
    "Redes sociales": {en:"Social media"},
    "Correo electrónico": {en:"Email"},
    "Nombre completo": {en:"Full name"},
    "Cuéntanos algo más en el mensaje.": {en:"Tell us a little more in the message."},
    "Escribe tu nombre.": {en:"Please enter your name."},
    "Revisa el correo.": {en:"Please check your email."},
    "Elige un motivo.": {en:"Please choose a subject."},
    "Necesitamos tu consentimiento para responderte.": {en:"We need your consent to reply."},
    "Enviando…": {en:"Sending…"},
    "Mensaje enviado. Te responderemos a ": {en:"Message sent. We will reply to "},
    " en dos días laborables.": {en:" within two business days."}
  };
  Object.keys(EXTRA).forEach(function(k){ DICT[k]=DICT[k]||{}; Object.keys(EXTRA[k]).forEach(function(l){ DICT[k][l]=EXTRA[k][l]; }); });
  var ATTR = {
    "nombre@empresa.com": {en:"name@company.com"},
    "Cuéntanos brevemente qué necesitas.": {en:"Tell us briefly what you need."},
    "Mohammed Al Qaddoumi y su hijo, estrechando la mano en Kuwait con las Torres al fondo": {en:"Mohammed Al Qaddoumi and his son shaking hands in Kuwait, with the towers in the background"},
    "Padre e hijo revisando documentos en un despacho": {en:"Father and son reviewing documents in an office"},
    "Reunión del consejo en una sala con vistas a la ciudad": {en:"Board meeting in a room overlooking the city"},
    "Dos socios revisando planos y maquetas de un proyecto en una oficina con vistas a la ciudad": {en:"Two partners reviewing plans and a project model in an office overlooking the city"},
    "Sesión de trabajo de marketing: dos personas revisando paletas de color y pruebas de diseño": {en:"Marketing work session: two people reviewing colour palettes and design proofs"},
    "Mohammed Al Qaddoumi, fundador y director de Walberry": {en:"Mohammed Al Qaddoumi, founder and director of Walberry"},
    "Reunión de Business Advisory en Dubái: presentación de un plan maestro ante un comité, con el skyline al fondo": {en:"Business Advisory meeting in Dubai: presenting a master plan to a committee, with the skyline in the background"},
    "Walberry — Holding Group": {en:"Walberry — Holding Group"},
    "Gulf Bridge FEC": {en:"Gulf Bridge FEC"},
    "Blockstate": {en:"BlockEstate"},
    "TopExpo Group": {en:"Top Expo Group"}
  };

  var nodes = [];
  var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
  var n;
  while ((n = walker.nextNode())) {
    var raw = n.nodeValue, t = raw.trim();
    if (t && DICT[t]) nodes.push({n:n, raw:raw, t:t});
  }

  var attrs = [];
  var ae = document.querySelectorAll('[placeholder],[alt]');
  for (var ai=0; ai<ae.length; ai++) {
    var el=ae[ai];
    ['placeholder','alt'].forEach(function(a){
      var v=el.getAttribute(a);
      if (v && ATTR[v]) attrs.push({el:el, a:a, original:v, key:v});
    });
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
    for (var k=0;k<attrs.length;k++) {
      var at=attrs[k];
      at.el.setAttribute(at.a, (lang !== 'es' && ATTR[at.key] && ATTR[at.key][lang]) ? ATTR[at.key][lang] : at.original);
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

  var guardado = 'en';
  try { guardado = localStorage.getItem(KEY) || 'en'; } catch(e){}
  if (DICT && Object.keys(DICT).length) apply(guardado);
})();
