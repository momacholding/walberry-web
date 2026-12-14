/* Selector de idioma — Walberry */
(function(){
  var DICT = window.WALBERRY_I18N || {};
  var KEY = 'walberry-lang';
  var NAMES = {es:'ES', en:'EN', ar:'عربي', zh:'中文', ru:'RU'};


  var EXTRA = {
    "Ir al contenido": {en:"Skip to content"},
    "Contacto": {en:"Contact",ar:"اتصل بنا",
"zh": "联系",
"ru": "Контакты"
},
    "Hablemos de lo que necesitas.": {en:"Let's talk about what you need.",ar:"لنتحدث عمّا تحتاجه."},
    "Escríbenos si quieres conocer el grupo, plantear una colaboración o contratar Marketing, Business Advisory o Technology Development.": {en:"Write to us if you would like to know the group, propose a collaboration or engage Marketing, Business Advisory or Technology Development.",ar:"اكتب لنا إذا أردت التعرّف على المجموعة أو اقتراح تعاون أو الاستعانة بالتسويق أو استشارات الأعمال أو تطوير التقنية."},
    "Correo": {en:"Email",ar:"البريد الإلكتروني",
"zh": "邮箱",
"ru": "Электронная почта"
},
    "CORREO": {en:"EMAIL",ar:"البريد الإلكتروني",
"zh": "邮箱",
"ru": "ЭЛЕКТРОННАЯ ПОЧТА"
},
    "Base": {en:"Based in",ar:"المقر",
"zh": "总部",
"ru": "Базируется в"
},
    "Dubái, Emiratos Árabes Unidos": {en:"Dubai, United Arab Emirates",ar:"دبي، الإمارات العربية المتحدة",
"zh": "迪拜，阿联酋",
"ru": "Дубай, Объединённые Арабские Эмираты"
},
    "Respuesta": {en:"Response",ar:"الرد",
"zh": "回复",
"ru": "Ответ"
},
    "En dos días laborables": {en:"Within two business days",ar:"خلال يومي عمل",
"zh": "两个工作日内",
"ru": "В течение двух рабочих дней"
},
    "Nombre": {en:"Name",ar:"الاسم",
"zh": "姓名",
"ru": "Имя"
},
    "NOMBRE": {en:"NAME",ar:"الاسم",
"zh": "姓名",
"ru": "ИМЯ"
},
    "Empresa": {en:"Company",ar:"الشركة",
"zh": "公司",
"ru": "Компания"
},
    "EMPRESA": {en:"COMPANY",ar:"الشركة",
"zh": "公司",
"ru": "КОМПАНИЯ"
},
    "(opcional)": {en:"(optional)",ar:"(اختياري)",
"zh": "（可选）",
"ru": "(необязательно)"
},
    "Motivo": {en:"Subject",ar:"الموضوع",
"zh": "主题",
"ru": "Тема"
},
    "Elige una opción": {en:"Choose an option",ar:"اختر خياراً",
"zh": "请选择一个选项",
"ru": "Выберите вариант"
},
    "Información del grupo": {en:"Group information",ar:"معلومات عن المجموعة",
"zh": "集团信息",
"ru": "Информация о группе"
},
    "Inversión y cartera": {en:"Investment and portfolio",ar:"الاستثمار والمحفظة",
"zh": "投资与组合",
"ru": "Инвестиции и портфель"
},
    "Otro": {en:"Other",ar:"أخرى",
"zh": "其他",
"ru": "Другое"
},
    "Mensaje": {en:"Message",ar:"الرسالة",
"zh": "留言",
"ru": "Сообщение"
},
    "MENSAJE": {en:"MESSAGE",ar:"الرسالة",
"zh": "留言",
"ru": "СООБЩЕНИЕ"
},
    "He leído y acepto que Walberry use estos datos para responderme.": {en:"I have read and agree that Walberry may use these details to reply to me.",ar:"أقرّ وأوافق على استخدام والبيري لهذه البيانات للرد عليّ.",
"zh": "我已阅读并同意 Walberry 使用这些信息回复我。",
"ru": "Я прочитал(а) и соглашаюсь с тем, что Walberry может использовать эти данные для ответа мне."
},
    "Enviar mensaje": {en:"Send message",ar:"إرسال الرسالة",
"zh": "发送留言",
"ru": "Отправить сообщение"
},
    "ENVIAR MENSAJE": {en:"SEND MESSAGE",ar:"إرسال الرسالة",
"zh": "发送留言",
"ru": "ОТПРАВИТЬ СООБЩЕНИЕ"
},
    "Tus datos no se usan para enviarte comunicaciones comerciales ni se ceden a terceros.": {en:"Your details are not used for commercial communications and are not shared with third parties.",ar:"لا تُستخدم بياناتك لإرسال رسائل تجارية ولا تُشارك مع أطراف ثالثة.",
"zh": "你的信息不会用于发送商业通讯，也不会提供给第三方。",
"ru": "Ваши данные не используются для коммерческих рассылок и не передаются третьим лицам."
},
    "El grupo": {en:"The group",ar:"المجموعة",
"zh": "集团",
"ru": "Группа"
},
    "Servicios": {en:"Services",ar:"الخدمات",
"zh": "服务",
"ru": "Услуги"
},
    "Formulario": {en:"Form",ar:"النموذج",
"zh": "表单",
"ru": "Форма"
},
    "Menú": {en:"Menu",ar:"القائمة",
"zh": "菜单",
"ru": "Меню"
},
    "Idioma": {en:"Language",ar:"اللغة",
"zh": "语言",
"ru": "Язык"
},
    "Walberry, inicio": {en:"Walberry, home",ar:"والبيري، الرئيسية",
"zh": "Walberry，首页",
"ru": "Walberry, главная"
},
    "Redes sociales": {en:"Social media",ar:"وسائل التواصل الاجتماعي",
"zh": "社交媒体",
"ru": "Социальные сети"
},
    "Correo electrónico": {en:"Email",ar:"البريد الإلكتروني",
"zh": "电子邮箱",
"ru": "Электронная почта"
},
    "Nombre completo": {en:"Full name",ar:"الاسم الكامل",
"zh": "全名",
"ru": "Полное имя"
},
    "Cuéntanos algo más en el mensaje.": {en:"Tell us a little more in the message.",ar:"أخبرنا المزيد في الرسالة.",
"zh": "请在留言中多告诉我们一些。",
"ru": "Расскажите подробнее в сообщении."
},
    "Escribe tu nombre.": {en:"Please enter your name.",ar:"اكتب اسمك.",
"zh": "请输入你的姓名。",
"ru": "Введите ваше имя."
},
    "Revisa el correo.": {en:"Please check your email.",ar:"تحقق من البريد الإلكتروني.",
"zh": "请检查邮箱。",
"ru": "Проверьте адрес электронной почты."
},
    "Elige un motivo.": {en:"Please choose a subject.",ar:"اختر موضوعاً.",
"zh": "请选择一个主题。",
"ru": "Выберите тему."
},
    "Necesitamos tu consentimiento para responderte.": {en:"We need your consent to reply.",ar:"نحتاج موافقتك للرد عليك.",
"zh": "我们需要你的同意才能回复。",
"ru": "Нам нужно ваше согласие, чтобы ответить вам."
},
    "Enviando…": {en:"Sending…",ar:"جارٍ الإرسال…",
"zh": "发送中…",
"ru": "Отправка…"
},
    "Mensaje enviado. Te responderemos a ": {en:"Message sent. We will reply to ",ar:"تم إرسال الرسالة. سنرد عليك على ",
"zh": "留言已发送。我们会回复到 ",
"ru": "Сообщение отправлено. Мы ответим на "
},
    " en dos días laborables.": {en:" within two business days.",ar:" خلال يومي عمل.",
"zh": "（两个工作日内）。",
"ru": " в течение двух рабочих дней."
},
    "Contacto web · ": {en:"Website enquiry · ",ar:"استفسار من الموقع · ",
"zh": "网站咨询 · ",
"ru": "Запрос с сайта · "
},
    "Te hemos preparado el mensaje en tu correo: solo falta enviarlo. Si no se abre, ": {en:"We have prepared the message in your email app: just send it. If it does not open, ",ar:"جهّزنا لك الرسالة في بريدك: لم يتبقَّ سوى إرسالها. إذا لم تُفتح، ",
"zh": "我们已在你的邮件应用中准备好留言，只需发送。若未打开，",
"ru": "Мы подготовили сообщение в вашей почте: осталось только отправить. Если оно не открылось, "
},
    "pulsa aquí": {en:"click here",ar:"انقر هنا",
"zh": "请点击此处",
"ru": "нажмите здесь"
},
  };
  Object.keys(EXTRA).forEach(function(k){ DICT[k]=DICT[k]||{}; Object.keys(EXTRA[k]).forEach(function(l){ DICT[k][l]=EXTRA[k][l]; }); });
  var ATTR = {
    "nombre@empresa.com": {en:"name@company.com",ar:"الاسم@الشركة.com",
"zh": "name@company.com",
"ru": "name@company.com"
},
    "Cuéntanos brevemente qué necesitas.": {en:"Tell us briefly what you need.",ar:"أخبرنا باختصار بما تحتاجه.",
"zh": "请简要告诉我们你的需求。",
"ru": "Кратко расскажите, что вам нужно."
},
    "Mohammed Al Qaddoumi y su hijo, estrechando la mano en Kuwait con las Torres al fondo": {en:"Mohammed Al Qaddoumi and his son shaking hands in Kuwait, with the towers in the background",ar:"محمد القدومي وابنه يتصافحان في الكويت مع الأبراج في الخلفية",
"zh": "Mohammed Al Qaddoumi 与其子在科威特握手，背景为高塔",
"ru": "Мохаммед Аль-Каддуми и его сын пожимают руки в Кувейте, на фоне — башни"
},
    "Padre e hijo revisando documentos en un despacho": {en:"Father and son reviewing documents in an office",ar:"أب وابنه يراجعان مستندات في مكتب",
"zh": "父子在办公室审阅文件",
"ru": "Отец и сын просматривают документы в кабинете"
},
    "Reunión del consejo en una sala con vistas a la ciudad": {en:"Board meeting in a room overlooking the city",ar:"اجتماع مجلس إدارة في قاعة مطلة على المدينة",
"zh": "董事会在可俯瞰城市的会议室召开",
"ru": "Заседание совета в зале с видом на город"
},
    "Dos socios revisando planos y maquetas de un proyecto en una oficina con vistas a la ciudad": {en:"Two partners reviewing plans and a project model in an office overlooking the city",ar:"شريكان يراجعان مخططات ونماذج مشروع في مكتب مطل على المدينة",
"zh": "两位合伙人在可俯瞰城市的办公室审阅项目图纸与模型",
"ru": "Два партнёра просматривают чертежи и макет проекта в офисе с видом на город"
},
    "Sesión de trabajo de marketing: dos personas revisando paletas de color y pruebas de diseño": {en:"Marketing work session: two people reviewing colour palettes and design proofs",ar:"جلسة عمل تسويقية: شخصان يراجعان لوحات الألوان وتجارب التصميم",
"zh": "营销工作会议：两人审阅配色方案与设计稿",
"ru": "Рабочая сессия по маркетингу: два человека просматривают цветовые палитры и дизайн-пробы"
},
    "Mohammed Al Qaddoumi, fundador y director de Walberry": {en:"Mohammed Al Qaddoumi, founder and director of Walberry",ar:"محمد القدومي، مؤسس ومدير والبيري",
"zh": "Mohammed Al Qaddoumi，Walberry 创始人兼董事",
"ru": "Мохаммед Аль-Каддуми, основатель и директор Walberry"
},
    "Reunión de Business Advisory en Dubái: presentación de un plan maestro ante un comité, con el skyline al fondo": {en:"Business Advisory meeting in Dubai: presenting a master plan to a committee, with the skyline in the background",ar:"اجتماع استشارات أعمال في دبي: عرض مخطط رئيسي أمام لجنة، مع أفق المدينة في الخلفية",
"zh": "迪拜商业咨询会议：向委员会展示总体规划，背景为城市天际线",
"ru": "Встреча по бизнес-консалтингу в Дубае: презентация генерального плана перед комитетом, на фоне — городской пейзаж"
},
    "Walberry — Holding Group": {en:"Walberry — Holding Group",ar:"والبيري — مجموعة قابضة",
"zh": "Walberry — 控股集团",
"ru": "Walberry — холдинговая группа"
},
    "Gulf Bridge FEC": {en:"Gulf Bridge FEC",ar:"جلف بريدج للاستشارات المالية والاقتصادية",
"zh": "Gulf Bridge FEC",
"ru": "Gulf Bridge FEC"
},
    "Blockstate": {en:"BlockEstate",ar:"بلوك إستيت",
"zh": "BlockEstate",
"ru": "BlockEstate"
},
    "TopExpo Group": {en:"Top Expo Group",ar:"توب إكسبو جروب",
"zh": "Top Expo Group",
"ru": "Top Expo Group"
}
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
