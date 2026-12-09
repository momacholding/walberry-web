(function(){
  var D = {
    day: {label:'Today', tasks:13, done:9, meetings:2, mail:'—', mailNote:'not connected', spend:'1,690 AED', contracts:0, approvals:2, minutes:45, range:'Thursday · 10 December'},
    week:{label:'This week', tasks:22, done:9, meetings:2, mail:'—', mailNote:'not connected', spend:'1,690 AED', contracts:0, approvals:2, minutes:45, range:'8–14 December'},
    month:{label:'This month', tasks:41, done:27, meetings:2, mail:'—', mailNote:'not connected', spend:'1,690 AED', contracts:0, approvals:2, minutes:45, range:'December 2026'}
  };
  var TASKS = [
    {t:'Cerrar el tramo puente', s:'Group · due Thu 10 Dec', p:'High', type:'task'},
    {t:'Reunión del sábado', s:'Group · due Sat 12 Dec', p:'', type:'task'},
    {t:'Reunión del domingo', s:'Group · due Sun 13 Dec', p:'', type:'task'},
    {t:'Enviar el pacto revisado', s:'Group · due Tue 15 Dec', p:'', type:'task'}
  ];
  var MEETINGS=[{time:'20:00',t:'Reunión en Hotel María Paula',s:'Tue 15 Dec · Hotel María Paula'},{time:'14:00',t:'Cierre del acuerdo con Gulf Bridge',s:'Wed 23 Dec · meet.demo/gulf-cierre'}];
  var state={period:'day'};
  function $(s,r){return (r||document).querySelector(s)}
  function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
  function ic(name){var d={mail:'<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/>',check:'<path d="M9 4h9a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4"/><path d="M9 3v3M7.5 11.5l2 2 4-4.5"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',doc:'<path d="M6 3h7l5 5v13H6z"/><path d="M13 3v5h5"/>',wallet:'<path d="M3 8.5A2.5 2.5 0 0 1 5.5 6H18a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5.5A2.5 2.5 0 0 1 3 18.5z"/><path d="M3 9h17"/><circle cx="16.5" cy="13.5" r="1.1"/>',spark:'<path d="M12 3l1.9 4.6L18.5 9.5 13.9 11.4 12 16l-1.9-4.6L5.5 9.5 10.1 7.6z"/><path d="M18 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',user:'<circle cx="12" cy="8" r="3.2"/><path d="M5 20a7 7 0 0 1 14 0"/>',home:'<path d="M4 10.5L12 4l8 6.5"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-6h4v6"/>'};return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+(d[name]||d.spark)+'</svg>'}
  function period(d){return D[d]||D.day}
  function rowsTasks(){return TASKS.map(function(t,i){return '<button class="row" data-sheet="task" data-id="'+i+'"><span class="ic">'+ic('check')+'</span><span class="row-main"><span class="row-title">'+t.t+'</span><span class="row-sub">'+t.s+'</span></span>'+(t.p?'<span class="pill high">'+t.p+'</span>':'')+'</button>'}).join('')}
  function rowsMeetings(){return MEETINGS.map(function(m,i){return '<button class="row" data-sheet="meeting" data-id="'+i+'"><span class="ic gold">'+ic('cal')+'</span><span class="row-main"><span class="row-title">'+m.t+'</span><span class="row-sub">'+m.s+'</span></span><span class="row-side">'+m.time+'</span></button>'}).join('')}
  function apply(){
    var d=period(state.period);
    $$('[data-period-value]').forEach(function(e){e.textContent=d[e.dataset.periodValue]});
    $$('.segment button').forEach(function(b){b.classList.toggle('on',b.dataset.period===state.period)});
    $$('[data-period-label]').forEach(function(e){e.textContent=d.label});
    $$('[data-range]').forEach(function(e){e.textContent=d.range});
    document.dispatchEvent(new CustomEvent('periodchange',{detail:d}));
  }
  function show(title,sub,body){
    close();
    var cap=document.createElement('div');cap.className='sheet-capa';cap.innerHTML='<div class="sheet" role="dialog" aria-modal="true"><button class="sheet-close" aria-label="Close">✕</button><div class="sheet-grip"></div><h2>'+title+'</h2><p class="sub">'+(sub||'')+'</p>'+body+'</div>';
    cap.addEventListener('click',function(e){if(e.target===cap)close()});cap.querySelector('.sheet-close').onclick=close;document.body.appendChild(cap);
  }
  function close(){var c=document.querySelector('.sheet-capa');if(c)c.remove()}
  function open(kind,id){
    if(kind==='brief') show('Daily brief','What matters today · '+D.day.range,'<div class="detail-box"><b>13 open tasks · 2 meetings · 2 approvals</b><p>First move: Cerrar el tramo puente, due today. Your next meeting is Tuesday 15 December at 20:00 in Hotel María Paula. The inbox is not connected yet.</p></div><button class="btn primary" style="width:100%" data-assistant>Ask Walberry about this</button>');
    else if(kind==='mail') show('Inbox','Priority mail','<div class="detail-box"><b>Inbox not connected</b><p>Connect your corporate mailbox to see priority messages and turn email into tasks or meetings.</p></div><button class="btn green" style="width:100%" data-toast="Connecting inbox is ready for the next step.">Connect inbox</button>');
    else if(kind==='meetings') show('Meetings','Your day and the next seven days','<div class="sheet-list">'+rowsMeetings()+'</div>');
    else if(kind==='meeting') {var m=MEETINGS[id]||MEETINGS[0];show(m.t,m.s+' · '+m.time,'<div class="detail-box"><b>Meeting</b><p>'+m.s+'. Tap open calendar to see the full agenda and add preparation notes.</p></div><button class="btn primary" style="width:100%" data-toast="Agenda opened.">Open calendar</button>');}
    else if(kind==='tasks') show('Tasks','Priority tasks across the group','<div class="sheet-list">'+rowsTasks()+'</div>');
    else if(kind==='task') {var t=TASKS[id]||TASKS[0];show(t.t,t.s,'<div class="detail-box"><b>Priority: '+(t.p||'Normal')+'</b><p>'+t.t+'. This task is open and visible in your Today view.'+(t.p?' It is marked high priority.':'')+'</p></div><button class="btn primary" style="width:100%" data-toast="Task opened.">Open task</button>');}
    else if(kind==='contracts') show('Contracts','Renewals and commitments','<div class="detail-box"><b>No contracts on record</b><p>Add the first contract to watch renewal dates and value here. This view will update automatically.</p></div><button class="btn green" style="width:100%" data-toast="Contract form ready.">Add contract</button>');
    else if(kind==='money') show('Money','Revenue, cash and spend','<div class="detail-box"><b>1.14 M€ revenue · 2.90 M€ cash</b><p>December revenue across six companies. Spend this month: 1,690 AED. Finance is demo until ERP and bank are connected.</p></div><button class="btn primary" style="width:100%" data-toast="Finance opened.">Open finance</button>');
    else if(kind==='approvals') show('Approvals','Two decisions waiting','<div class="sheet-list"><div class="row"><span class="ic gold">'+ic('check')+'</span><span class="row-main"><span class="row-title">Contrato de referidos v3</span><span class="row-sub">Gulf Bridge · ready to sign</span></span><span class="pill ok">2</span></div><div class="row"><span class="ic gold">'+ic('check')+'</span><span class="row-main"><span class="row-title">Propuesta de paquete Expo X</span><span class="row-sub">BlockEstate · awaiting sign-off</span></span></div></div>');
    else if(kind==='profile') show('Mauro','Group CEO · holding','<div class="detail-box"><b>Your account</b><p>Group scope, all companies. Signed in as admin.</p></div><button class="btn" style="width:100%" data-toast="Profile opened.">Open profile</button>');
    else if(kind==='assistant') show('Walberry Assistant','Ask about your day, week or month','<div class="detail-box"><b>Suggested questions</b><p>What needs me today? · Summarise this week · Which contracts are expiring? · Draft a reply to the latest email.</p></div><button class="btn primary" style="width:100%" data-toast="Assistant is ready.">Start a conversation</button>');
  }
  document.addEventListener('click',function(e){
    var p=e.target.closest('[data-period]'); if(p){state.period=p.dataset.period;apply();return}
    var c=e.target.closest('[data-sheet]'); if(c){open(c.dataset.sheet,Number(c.dataset.id)||0);return}
    var a=e.target.closest('[data-assistant]'); if(a){open('assistant');return}
    var mi=e.target.closest('[data-menu-item]'); if(mi){var label=mi.dataset.menuItem;close();if(label==='Assistant'){open('assistant');return}if(label==='Profile'){open('profile');return}if(label==='Tasks'){open('tasks');return}if(label==='Expenses'||label==='New task'){open('money');return}toast(label+' opened');return}
    var t=e.target.closest('[data-toast]'); if(t){toast(t.dataset.toast);return}
    var nav=e.target.closest('.bottom button'); if(nav){$$('.bottom button').forEach(function(b){b.classList.remove('on')});nav.classList.add('on');return}
  });

  function toast(txt){var x=document.createElement('div');x.className='toast';x.textContent=txt;document.body.appendChild(x);setTimeout(function(){x.remove()},1800)}
  function menu(){
    show('All Walberry', 'Everything in one place · swipe down to close',
      '<div class="app-menu">'+
      '<button data-menu-item="Home"><span class="mi-ic">⌂</span>Home<small>Daily overview</small></button>'+
      '<button data-menu-item="Photos"><span class="mi-ic">◉</span>Photos<small>Receipts & images</small></button>'+
      '<button data-menu-item="Record"><span class="mi-ic">●</span>Record<small>Meeting minutes</small></button>'+
      '<button data-menu-item="Assistant"><span class="mi-ic">✦</span>Assistant<small>Ask anything</small></button>'+
      '<button data-menu-item="Minutes"><span class="mi-ic">≡</span>Minutes<small>45 stored</small></button>'+
      '<button data-menu-item="Tasks"><span class="mi-ic">✓</span>Tasks<small>13 open</small></button>'+
      '<button data-menu-item="New task"><span class="mi-ic">＋</span>New task<small>Quick capture</small></button>'+
      '<button data-menu-item="Expenses"><span class="mi-ic">€</span>Expenses<small>2 this month</small></button>'+
      '<button data-menu-item="People"><span class="mi-ic">◌</span>People<small>Team directory</small></button>'+
      '<button data-menu-item="Alerts"><span class="mi-ic">◔</span>Alerts<small>Needs attention</small></button>'+
      '<button data-menu-item="Profile"><span class="mi-ic">M</span>Profile<small>Mauro · CEO</small></button>'+
      '<button data-menu-item="Team chat"><span class="mi-ic">✉</span>Team chat<small>Internal messages</small></button>'+
      '</div>');
  }
  function installMenu(){
    var bottom=document.querySelector('.bottom'); if(!bottom) return;
    var handle=document.createElement('button'); handle.type='button'; handle.className='nav-handle'; handle.setAttribute('aria-label','Open full menu');
    handle.innerHTML='<span class="grip"></span> swipe up <span style="opacity:.5">·</span> all';
    handle.addEventListener('click',function(e){e.stopPropagation();menu()});
    var startY=0;
    handle.addEventListener('touchstart',function(e){startY=e.touches[0].clientY},{passive:true});
    handle.addEventListener('touchend',function(e){if(startY-e.changedTouches[0].clientY>16)menu()},{passive:true});
    bottom.insertBefore(handle,bottom.firstChild);
    var bs=0;
    bottom.addEventListener('touchstart',function(e){bs=e.touches[0].clientY},{passive:true});
    bottom.addEventListener('touchend',function(e){if(bs-e.changedTouches[0].clientY>42)menu()},{passive:true});
  }
  installMenu();
  apply();
})();
