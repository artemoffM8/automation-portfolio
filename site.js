(() => {
  'use strict';
  const $ = sel => document.querySelector(sel);
  const $$ = sel => [...document.querySelectorAll(sel)];
  const items = [
    {
      id:'excel', type:'data', title:['Excel data cleanup','Очистка данных в Excel'],
      intro:['Spot duplicates and conflicting phone numbers in a business directory.',
             'Найдите повторяющиеся записи и разные номера у одной компании.'],
      how:['Edit the second phone number for Oak Studio. See which rows can be merged and which need a closer look.',
           'Измените второй номер Oak Studio. Посмотрите, какие строки можно объединить и где нужна ручная проверка.']
    },
    {
      id:'telegram', type:'bots', title:['Telegram booking bot','Бот для записи в Telegram'],
      intro:['Choose a service and a day. See how a booking request becomes one record, even on a retry.',
             'Выберите услугу и день. Повторная отправка той же заявки не создаст дубль.'],
      how:['Try this simulated repair shop chat. Confirm a request, then replay it to check the number of records.',
           'Попробуйте записаться в автосервис в тестовом чате. Подтвердите заявку и повторите событие, чтобы проверить число записей.']
    },
    {
      id:'invoice', type:'data', title:['PDF invoice checker','Проверка счетов из PDF'],
      intro:['Find the $5 discrepancy between the printed total and the line items on invoice A-102.',
             'Найдите расхождение в 5 долларов между итогом счёта A-102 и суммой позиций.'],
      how:['The values have already been extracted from a sample PDF. Change the quantity, price or printed total to check the math.',
           'Значения уже извлечены из учебного PDF. Меняйте количество, цену и итог, чтобы проверить расчёт.']
    },
    {
      id:'wb', type:'data', title:['Wildberries ad reports','Сверка рекламы WB'],
      intro:['Compare two exports, trace missing clicks to a campaign and download the differences as CSV.',
             'Сравните две выгрузки по дням и кампаниям, найдите пропущенные клики и скачайте разницу в CSV.'],
      how:['How can two errors hide inside a single total? Check the daily spend and clicks for three sample ad campaigns.',
           'Почему общий итог скрывает две ошибки? Сверьте расходы и клики по трём кампаниям за три дня.']
    },
    {
      id:'crm', type:'api', title:['Form to CRM integration','Заявки из формы в CRM'],
      intro:['Turn a webhook into a contact. Test retries and invalid entries before a live integration.',
             'Превратите событие в карточку контакта. Проверьте повторные запросы и ошибки ввода.'],
      how:['Run a sample form submission through a local CRM simulation. Edit the JSON to test a different case.',
           'Проверьте обработку заявки в локальной модели CRM. Измените JSON, чтобы проверить свой сценарий.']
    },
    {
      id:'studio', type:'bots', title:['Studio FAQ assistant','Помощник фотостудии'],
      intro:['Ask about pricing or opening hours. See when the assistant hands a question to a person.',
             'Узнайте цену и часы работы. Проверьте, когда помощник передаст вопрос сотруднику.'],
      how:['The assistant uses a fixed studio FAQ. Ask about a portrait session, then try a refund question.',
           'Помощник отвечает по справочнику студии. Спросите о цене портрета, а затем о возврате оплаты.']
    }
  ];
  const menu=$('.menu'),nav=$('#links'),modal=$('#project'),host=$('#showcase'),brief=$('#brief'),share=$('.share'),demoURL=$('#demo-url');
  const translations=$$('[data-ru]').map(el=>[el,el.textContent]);
  let lang='en', filter='all';
  const t = pair => pair[lang==='ru'?1:0];
  const initial = new URL(location.href).searchParams.get('lang');
  let saved;
  try {saved=localStorage.getItem('portfolio-language')} catch {}
  const chosen=[initial,saved,(navigator.language||'').slice(0,2)].find(l=>l==='ru'||l==='en') || 'en';
  const langURL=()=> {
    const url=new URL(location.href);
    url.searchParams.set('lang',lang);
    return url;
  };
  function renderCards(){
    const out=$('#cards');
    out.replaceChildren();
    for(const item of items){
      if(filter!=='all' && item.type!==filter)continue;
      const card=document.createElement('a');
      card.className='card';
      card.href='#demo-'+item.id;
      card.setAttribute('aria-haspopup','dialog');
      card.innerHTML='<div class="artwork"><img alt="" width="400" height="210" src="assets/'+item.id+'.svg"></div>'+
        '<div class="content"><h3></h3><p></p><span class="try">'+t(['Try demo','Открыть демо'])+
        '<svg class="i" aria-hidden="true"><use href="#i-next"/></svg></span></div>';
      card.querySelector('h3').textContent=t(item.title);
      card.querySelector('p').textContent=t(item.intro);
      card.addEventListener('click',e=>{
        if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
        e.preventDefault();
        const path=langURL();
        path.hash=card.hash;
        history.pushState({openedHere:true},'',path);
        showItem(item);
      });
      out.append(card);
    }
    $$('.filters button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===filter)));
  }
  function changeLang(next,update=false){
    lang=next;
    document.documentElement.lang=lang;
    const profile = $('#engineer-link');
    if(profile) profile.href=lang==='ru'?'engineering/ru.html':'engineering/';
    const lab = $('#lab-link');
    if(lab) lab.href='replay/?lang='+lang;
    const comparison = $('#agent-example'), assistant = $('#jarvis-example');
    if(comparison) comparison.href='showcase/agent-lab/?lang='+lang;
    if(assistant) assistant.href='showcase/jarvis/?lang='+lang+'&case=ambiguous';
    document.title=t(['artemoffM8 — Python automation, bots and data tools','artemoffM8 — автоматизация на Python, боты и работа с данными']);
    translations.forEach(([el,en])=>{ el.textContent=t([en,el.dataset.ru]); });
    $$('[data-locale]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.locale===lang)));
    brief.hidden=true;
    if(update){
      try {localStorage.setItem('portfolio-language',lang)} catch {}
      history.replaceState(history.state,'',langURL());
    }
    renderCards();
  }
  function setMenu(state){
    nav.classList.toggle('visible',state);
    menu.setAttribute('aria-expanded',String(state));
    menu.querySelector('use').setAttribute('href',state?'#i-x':'#i-menu');
  }
  menu.addEventListener('click',()=>setMenu(!nav.classList.contains('visible')));
  document.addEventListener('click',e=>{ if(!menu.contains(e.target))setMenu(false) });
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('visible')){setMenu(false);menu.focus()}});
  $$('[data-locale]').forEach(btn=>btn.addEventListener('click',()=>changeLang(btn.dataset.locale,true)));
  $$('.filters button').forEach(btn=>btn.addEventListener('click',()=>{
    filter=btn.dataset.filter;
    renderCards();
  }));

  const timers=new WeakMap();
  async function copy(text,button,fallback){
    const label=button.querySelector('span');
    const original=translations.find(([el])=>el===label)[1];
    window.clearTimeout(timers.get(button));
    try{
      await navigator.clipboard.writeText(text);
      label.textContent=t(['Copied!','Скопировано!']);
      button.setAttribute('aria-live','polite');
      timers.set(button,setTimeout(()=>{label.textContent=t([original,label.dataset.ru])},2000));
    }catch{
      fallback.hidden=false;
      fallback.value=text;
      fallback.focus();
      fallback.select();
      label.textContent=t(['Copy selected text','Скопируйте текст']);
    }
  }
  $('#copy').onclick=()=>copy(t([
    'Goal\nCurrent process\nInput format and volume\nExpected result\nHow to verify it\nDeadline and budget',
    'Цель\nКак решаю задачу сейчас\nФормат и объём данных\nЧто нужно получить\nКак проверить результат\nСрок и бюджет'
  ]),$('#copy'),brief);
  share.onclick=()=>copy(langURL().href,share,demoURL);
  function showItem(item){
    $('#project-title').textContent=t(item.title);
    $('#project-about').textContent=t(item.how);
    $('#demo-type').textContent=t(['DEMO ','ДЕМО '])+String(items.indexOf(item)+1).padStart(2,'0');
    $('.local-note').hidden=['crm','telegram','studio'].includes(item.id);
    host.replaceChildren();
    demoURL.hidden=true;
    if(typeof window.demos?.[item.id]==='function')window.demos[item.id](host,lang);
    else host.textContent=t(['The demo could not load. Reload the page to try again.','Демо не загрузилось. Обновите страницу.']);
    if(!modal.open)modal.showModal();
    modal.scrollTop=0;
  }
  function dismiss(){
    if(history.state?.openedHere){history.back();return}
    const path=new URL(location.href);
    path.hash='projects';
    history.replaceState(null,'',path);
    modal.close();
    $('#projects').scrollIntoView();
  }
  function route(){
    const item=items.find(el=>location.hash==='#demo-'+el.id);
    if(item)showItem(item);
    else if(modal.open)modal.close();
  }
  $('.dismiss').onclick=dismiss;
  modal.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
  modal.addEventListener('click',e=>{if(e.target===modal)dismiss()});
  modal.addEventListener('close',()=>{if(!modal.open)host.replaceChildren()});
  window.addEventListener('hashchange',route);
  changeLang(chosen);
  route();
})();
