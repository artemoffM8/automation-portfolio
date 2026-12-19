(() => {
  'use strict';
  const demos = window.demos = window.demos || {};

  // Every example owns its state. Reopening the dialog creates a fresh session.
  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function button(text, handle, cls) {
    const b = el('button', cls, text);
    b.type = 'button';
    b.addEventListener('click', handle);
    return b;
  }
  function group(cls, ...children) {
    const box = el('div', cls);
    box.append(...children);
    return box;
  }
  const styles = `
    .flowdemo{container-type:inline-size;color:#f1f5f6;font:inherit;font-size:15px;line-height:1.45;letter-spacing:normal;text-align:left;overflow-wrap:anywhere;min-width:0}
    .flowdemo *{box-sizing:border-box;min-width:0}
    .flowdemo [hidden]{display:none!important}
    .flowdemo .fd-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
    .flowdemo .fd-top{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px}
    .flowdemo .fd-brand{display:flex;align-items:center;gap:9px;font-weight:650;font-size:15px}
    .flowdemo .fd-icon{display:inline-grid;place-items:center;flex:none;width:30px;height:30px;border-radius:10px;background:#1a3934;color:#61f5c2}
    .flowdemo .fd-icon svg{width:18px;height:18px}
    .flowdemo button,.flowdemo input,.flowdemo textarea{display:block;width:auto;max-width:100%;margin:0;border:1px solid #394349;border-radius:10px;color:inherit;background:#191f23;font:inherit;padding:9px 13px;letter-spacing:normal;line-height:1.4;text-align:left;box-shadow:none}
    .flowdemo button{font-size:14px;font-weight:550;min-height:42px;text-align:center;cursor:pointer;white-space:normal;transition:background .15s,border-color .15s}
    .flowdemo button:hover{border-color:#61f5c2;background:#20352f}
    .flowdemo button:disabled{opacity:.55;cursor:default;border-color:#394349;background:#191f23}
    .flowdemo .fd-main{color:#09221b;background:#61f5c2;border-color:#61f5c2;font-weight:680}
    .flowdemo .fd-main:hover{background:#96ffda}
    .flowdemo .fd-quiet{background:none;color:#b9c3c6;border-color:transparent;padding:7px 5px}
    .flowdemo :focus-visible{outline:2px solid #89ffdb;outline-offset:3px}
    .flowdemo .fd-small{font-size:13px;font-weight:450;color:#abb5ba;line-height:1.5}
    .flowdemo .fd-panel{border:1px solid #2c3439;border-radius:15px;padding:14px;background:#151b1f}
    .flowdemo .fd-mono{font:13px/1.5 ui-monospace,SFMono-Regular,Consolas,monospace;font-variant-numeric:tabular-nums;color:#61f5c2}
    .flowdemo .fd-status{font-size:14px;font-weight:550;color:#80f4cb;margin:12px 0}
    .flowdemo .fd-status[data-tone=warn]{color:#ffcb86}
    .flowdemo .fd-status[data-tone=bad]{color:#ffaba9}
    .flowdemo .fd-panel .fd-status{margin:0 0 7px}
    .flowdemo .fd-label{display:block;font-weight:600;margin:0 0 7px;font-size:14px}
    .flowdemo .fd-bubble{white-space:pre-wrap;max-width:90%;width:fit-content;background:#20282e;color:#edf2f2;padding:10px 13px;border-radius:14px 14px 14px 4px;margin:0 0 9px}
    .flowdemo .fd-mine{background:#194839;color:#e3fcf4;margin-left:auto;border-radius:14px 14px 4px 14px}
    .flowdemo .fd-table{border-collapse:collapse;table-layout:fixed;width:100%;background:none;font-size:14px}
    .flowdemo .fd-table th,.flowdemo .fd-table td{border:0;border-bottom:1px solid #2c3439;padding:9px 3px;text-align:left;font-size:14px;background:transparent;color:inherit}
    .flowdemo .fd-table th{color:#abb5ba;font-size:13px;font-weight:450}
    .flowdemo .fd-table :is(th,td):first-child{width:22%;text-align:left}
    .flowdemo .fd-table :is(th,td):last-child{width:32%;text-align:right}
    .flowdemo .fd-table .fd-empty{text-align:center!important;color:#abb5ba;padding:14px 0}
    .flowdemo .fd-mt{margin-top:12px}
    .flowdemo .fd-jobs{max-height:160px;overflow:auto}
    .flowdemo .fd-boxes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:start;gap:14px;margin-top:14px}
    .flowdemo textarea{resize:vertical;width:100%;font-size:15px}
    .flowdemo textarea.fd-json{height:195px;white-space:pre-wrap;background:#0b1114;color:#d0f0ee;font:13px/1.55 ui-monospace,SFMono-Regular,Consolas,monospace;padding:10px}
    .flowdemo .fd-run{width:100%;margin-top:10px}
    .flowdemo .fd-lead{font-size:18px;font-weight:650;margin:10px 0 2px}
    .flowdemo .fd-tag{font-size:13px;display:inline-block;background:#163e34;color:#85ffd6;border-radius:6px;padding:4px 8px;margin-top:14px}
    .flowdemo .fd-log{max-height:152px;overflow:auto;overscroll-behavior:contain;scrollbar-color:#40514f transparent;padding-right:4px;margin-bottom:6px}
    .flowdemo .fd-form{display:flex;gap:8px;margin:12px 0}
    .flowdemo .fd-form input{flex:1;min-width:0;font-size:16px;padding:9px 10px}
    .flowdemo .fd-form button{flex:none}
    .flowdemo .fd-examples button{padding:7px 10px;font-size:13px}
    .flowdemo .fd-draft textarea{font-size:16px;margin-bottom:6px}
    .flowdemo .fd-json[aria-invalid=true]{border-color:#ffaba9}
    .flowdemo details{margin-top:10px;color:#abb5ba;font-size:13px}
    .flowdemo summary{cursor:pointer;padding:7px 0;color:#d5dddf}
    @container(max-width:520px){
      .flowdemo .fd-boxes{grid-template-columns:1fr}
      .flowdemo textarea.fd-json{height:178px;font-size:16px}
      .flowdemo .fd-panel{padding:11px}
      .flowdemo .fd-row button{flex:1 1 auto;padding:8px}
      .flowdemo .fd-bubble{max-width:96%}
      .flowdemo .fd-table td,.flowdemo .fd-table th{font-size:13px}
      .flowdemo .fd-label{font-size:13px}
      .flowdemo .fd-form button{padding-inline:10px;font-size:13px}
    }`;

  function frame(root, lang, icon, name, onReset) {
    const t = (en, ru) => lang === 'ru' ? ru : en;
    const glyphs = {
      telegram: 'M3 11 21 3l-4 18-6-6 10-12M3 11l8 4 1 5 2-2',
      crm: 'M9 5H5v14h4M15 5h4v14h-4M9 12h6M12 9l3 3-3 3',
      studio: 'M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 3v-3H3V6a2 2 0 0 1 2-2ZM8 9h8M8 13h5'
    };
    const symbol = el('span', 'fd-icon');
    symbol.setAttribute('aria-hidden', 'true');
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    const path = document.createElementNS(ns, 'path');
    Object.entries({d:glyphs[icon], stroke:'currentColor', fill:'none', 'stroke-width':'1.8','stroke-linejoin':'round','stroke-linecap':'round'})
      .forEach(([k,v])=>path.setAttribute(k,v));
    svg.append(path);
    symbol.append(svg);
    const reset = button(t('Reset', 'Сбросить'), onReset, 'fd-quiet');
    const top = group('fd-top', group('fd-brand', symbol, el('span', '', name)), reset);
    const wrap = group('flowdemo', el('style', '', styles), top);
    wrap.lang = lang;
    root.replaceChildren(wrap);
    return {t, wrap};
  }

  demos.telegram = (root, lang) => {
    const ru = lang === 'ru';
    const {t, wrap} = frame(root, lang, 'telegram', ru ? 'Бот для заявок' : 'Request bot', reset);
    const services = ru ? ['Диагностика', 'Замена масла', 'Шиномонтаж'] : ['Inspection', 'Oil change', 'Tire service'];
    const days = ru ? ['Сегодня', 'Завтра', 'Суббота'] : ['Today', 'Tomorrow', 'Saturday'];
    const panel = group('fd-panel');
    const count = el('strong','fd-label fd-mt');
    const table = el('table','fd-table');
    table.setAttribute('aria-label', t('Requests in this demo', 'Заявки в этом примере'));
    const headings = table.createTHead().insertRow();
    [t('ID','Номер'),t('Service','Услуга'),t('Day','День')].forEach(text => headings.append(el('th', '', text)));
    const rows = table.createTBody();
    const records = new Map();
    const progress = el('div','fd-mono');
    const result = el('div','fd-status');
    result.setAttribute('role','status');
    wrap.append(panel, result, count, group('fd-jobs',table),
      el('div','fd-small fd-mt', t('Simulated chat. Requests stay in this demo and no appointment is booked.',
        'Учебный чат. Заявки остаются в демо. Запись в сервис не оформляется.')));
    function showTable() {
      count.textContent = t('Service requests', 'Заявки в сервис') + ' · ' + records.size;
      rows.replaceChildren();
      for (const [id, request] of [...records].reverse()) {
        const tr = rows.insertRow();
        [id, request.service, request.day].forEach(text => tr.append(el('td', '', text)));
      }
      if (!records.size) {
        const cell = rows.insertRow().insertCell();
        cell.colSpan = 3;
        cell.className = 'fd-empty';
        cell.textContent = t('Confirmed requests will appear here.', 'Здесь появятся подтверждённые заявки.');
      }
    }
    function step(n, text, controls, selected, focused = true) {
      progress.textContent = n < 4 ? t('STEP ', 'ШАГ ') + n + ' / 3' : t('SAVED', 'ЗАПИСАНО');
      const question = el('div', 'fd-bubble', text);
      question.tabIndex = -1;
      result.textContent = '';
      panel.replaceChildren(progress);
      if (selected) panel.append(el('div', 'fd-bubble fd-mine', selected));
      const replies = group('fd-row', ...controls);
      panel.append(group('fd-mt', question), replies);
      if (focused) question.focus({preventScroll:true});
    }
    function start(moveFocus = true) {
      step(1, t('What does your car need?', 'Что нужно сделать с машиной?'),
        services.map(s => button(s, () => chooseDay(s))), null, moveFocus);
    }
    function chooseDay(service) {
      step(2, t('When would you like to come in?', 'Когда хотите приехать?'),
        [...days.map(d => button(d, () => review(service, d))), button(t('Back','Назад'), () => start(), 'fd-quiet')], service);
    }
    function review(service, day) {
      const id = '#' + (101 + records.size);
      const event = {service,day};
      step(3, t('Add this request to the service queue?', 'Добавить заявку в очередь?'),
        [button(t('Confirm','Подтвердить'), () => save(id, event), 'fd-main'),
          button(t('Change day','Изменить день'), () => chooseDay(service))], service + ' · ' + day);
    }
    function save(id, event) {
      if (records.has(id)) {
        result.dataset.tone = 'warn';
        result.textContent = t('Ignored a repeat of ', 'Повтор заявки ') + id + t('. Only one row was saved.', ' пропущен. В таблице одна запись с этим номером.');
        return;
      }
      records.set(id, event);
      showTable();
      step(4, t('Request ', 'Заявка ') + id + t(' saved. The service team can now confirm a time.', ' сохранена. Сотрудник сможет согласовать время.'),
        [button(t('Replay event','Повторить событие'), () => save(id, event)), button(t('New request','Новая заявка'), () => start(), 'fd-main')]);
    }
    function reset() {
      records.clear();
      showTable();
      start();
    }
    showTable();
    start(false);
  };

  demos.crm = (root, lang) => {
    const ru = lang === 'ru';
    const {t, wrap} = frame(root, lang, 'crm', ru ? 'Событие → CRM' : 'Webhook → CRM', reset);
    const sample = {event_id:'evt_017', name:ru ? 'Майя Чен' : 'Maya Chen', email:'maya@example.com', service:ru ? 'Аналитика' : 'Analytics'};
    const editor = el('textarea','fd-json');
    editor.rows = 7;
    editor.spellcheck = false;
    editor.maxLength = 1000;
    editor.setAttribute('aria-label', t('Editable JSON payload','Редактируемое событие JSON'));
    const status = el('div', 'fd-status');
    status.setAttribute('role', 'status');
    const card = group('');
    const leads = new Map(), events = new Map();
    let last = null;
    const replay = button(t('Replay last','Повторить событие'), () => run(last));
    const valid = button(t('Valid lead', 'Новая заявка'), () => run(sample));
    const invalid = button(t('Bad email','Ошибка почты'), () => run({...sample, event_id:'evt_018', email:'maya@'}));
    const runBtn = button(t('Process JSON','Обработать JSON'), () => run(), 'fd-main fd-run');
    const left = group('',el('div','fd-label', t('Incoming JSON','Входящий JSON')),editor,runBtn);
    const total = el('div','fd-label');
    wrap.append(group('fd-row', valid, replay, invalid),group('fd-boxes', left,
      group('', total, group('fd-panel', status, card))),
      el('div','fd-small fd-mt', t('Choose a test event or edit the JSON. Use fictional details only. No connection to a live CRM.',
        'Выберите пример или измените JSON. Используйте вымышленные данные. Подключения к реальной CRM нет.')));
    function notify(text, tone = '') {
      total.textContent = t('CRM contacts', 'Контакты в CRM') + ' · ' + leads.size;
      status.textContent = text;
      status.dataset.tone = tone;
      editor.setAttribute('aria-invalid', String(tone === 'bad'));
      replay.disabled = !last;
    }
    function render(lead) {
      card.replaceChildren();
      if (!lead) {
        card.append(el('div','fd-small', t('Process the JSON to create a contact.', 'Обработайте JSON, чтобы создать карточку.')));
        return;
      }
      card.append(el('div','fd-small', t('Last saved contact','Последняя сохранённая карточка')),
        el('div','fd-lead',lead.name),el('div','fd-small',lead.email),el('span','fd-tag',lead.service),
        el('div','fd-mono fd-mt',lead.event_id));
    }
    function run(preset) {
      if (preset) editor.value = JSON.stringify(preset, null, 2);
      let data;
      try { data = JSON.parse(editor.value); }
      catch { return notify(t('Invalid JSON. Check quotes and commas.', 'Ошибка JSON. Проверьте кавычки и запятые.'), 'bad'); }
      const fields = ['event_id', 'name', 'email', 'service'];
      for (const key of fields) {
        if (typeof data?.[key] !== 'string' || !data[key].trim() || data[key].length > 80) {
          return notify(t('Expected 1–80 characters in ', 'Нужно от 1 до 80 символов в поле ') + key + '.', 'bad');
        }
      }
      const lead = Object.fromEntries(fields.map(k => [k, data[k].trim()]));
      lead.email = lead.email.toLowerCase();
      if (!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(lead.email)) {
        return notify(t('Invalid email. No changes made.', 'Некорректная почта. Данные не изменены.'), 'bad');
      }
      if (events.has(lead.event_id)) {
        const same = JSON.stringify(events.get(lead.event_id)) === JSON.stringify(lead);
        return notify(same ? t('Repeat event ignored. No duplicate contact.', 'Повтор события. Дубль не создан.')
          : t('That event_id is in use. Try a new ID.', 'Этот event_id уже занят. Укажите другой.'), 'warn');
      }
      const exists = leads.has(lead.email);
      leads.set(lead.email, lead);
      events.set(lead.event_id, lead);
      last = lead;
      render(lead);
      notify(exists ? t('Updated the existing contact by email.', 'Карточка обновлена по адресу почты.')
        : t('Contact created.', 'Карточка создана.'));
    }
    function reset() {
      leads.clear();
      events.clear();
      last = null;
      editor.value = JSON.stringify(sample, null, 2);
      notify(t('Waiting for an event', 'Ожидание события'));
      render(null);
    }
    reset();
  };

  demos.studio = (root, lang) => {
    const ru = lang === 'ru';
    const {t, wrap} = frame(root, lang, 'studio', 'Fern Studio', reset);
    const log = group('fd-log');
    log.setAttribute('role','log');
    log.setAttribute('aria-label',t('Conversation','Диалог'));
    log.tabIndex = 0;
    const draft = el('textarea');
    draft.readOnly = true;
    draft.rows = 2;
    draft.setAttribute('aria-label', t('Draft for the studio', 'Черновик для студии'));
    const draftBox = group('fd-draft fd-mt',el('div','fd-label', t('Draft for the studio', 'Черновик для студии')),draft,
      el('div','fd-small',t('Copy this text if needed. Nothing has been sent.', 'Текст можно скопировать. Ничего не отправлено.')));
    const input = el('input');
    input.type = 'text';
    input.maxLength = 400;
    input.autocomplete = 'off';
    input.placeholder = t('Ask a question','Ваш вопрос');
    input.setAttribute('aria-label', t('Message','Сообщение'));
    const send = el('button','fd-main',t('Send','Отправить'));
    send.type = 'submit';
    const form = el('form','fd-form');
    form.append(input,send);
    form.addEventListener('submit', event => {event.preventDefault(); respond(input.value);});
    input.addEventListener('input', () => {send.disabled = !input.value.trim();});
    const options = ru ? ['Сколько стоит?', 'Часы работы', 'Записаться', 'Как вернуть деньги?']
      : ['How much?', 'Weekend hours?', 'Book a session', 'Can I get a refund?'];
    const examples = group('fd-row fd-examples', ...options.map(q => button(q, () => respond(q))));
    const time = t('Saturday at 2 pm', 'В субботу в 14:00');
    const followup = group('fd-row fd-examples',button(time, () => respond(time)),
      button(t('Cancel draft','Отменить'),reset,'fd-quiet'));
    const details = el('details');
    details.append(el('summary', '', t('How it works', 'Как это работает')),
      el('div','', t('A local keyword matcher checks three FAQ topics. Ambiguous questions go into a draft. It cannot check availability or reserve a time.',
        'Бот проверяет ключевые слова по трём темам. Если точного ответа нет, он готовит вопрос для сотрудника. Доступа к расписанию нет.')));
    wrap.append(log,examples,followup,form,draftBox,el('div','fd-small fd-mt',
      t('Local simulation. Please use fictional details.', 'Локальная демонстрация. Используйте вымышленные данные.')),details);
    let pending = false;
    const rules = [
      [/\b(price[s]?|costs?|pricing|rates?|fees?|much|expensive|charge|packages?)\b|стоит|стоят|стоимост|цен[ауы]|поч[её]м/i,
        t('A 30-minute portrait session costs $85 and includes three edited photos.', 'Портретная съёмка длится 30 минут и стоит 85 $. В стоимость входят три обработанных фото.')],
      [/\b(hours?|open|opening|close|closed|schedule|weekends?|saturday|sunday|weekdays?)\b|час[ыа]|график|режим|работае|рабоч|выходн|открыт|закрыт|суббот|воскресен/i,
        t('We are open Tuesday to Saturday, 10 am to 6 pm. Closed Sunday and Monday.', 'Работаем со вторника по субботу с 10:00 до 18:00. В воскресенье и понедельник закрыто.')],
      [/\b(book|booking|reserve|reservation|appointments?|availability|available)\b|запис|запиш|заброни|свободн/i,
        t('Which day and time would you prefer? I can draft a request for the studio.', 'На какой день и время хотите записаться? Я подготовлю запрос в студию.')]
    ];
    function message(text, mine = false) {
      log.append(el('div','fd-bubble' + (mine ? ' fd-mine' : ''),text));
      while (log.childElementCount > 25) log.firstElementChild.remove();
      log.scrollTop = log.scrollHeight;
    }
    function respond(value) {
      const q = value.trim().slice(0,400);
      if (!q) return;
      message(q,true);
      draft.value = '';
      const outside = /refund|cancel|complaint|discount|reschedule|wedding|deposit|payment|passport|delivery|location|address|верну|возврат|отмен|скидк|свад|предоплат|адрес|перенос|жалоб/i.test(q);
      if (pending && !outside) {
        pending = false;
        message(t('Your draft is ready. The studio needs to confirm availability.', 'Черновик готов. Студии ещё предстоит подтвердить время.'));
        draft.value = t('Portrait enquiry. Preferred time — ', 'Портретная съёмка. Желаемое время — ') + q +
          t('. Is this slot available?', '. Это время свободно?');
      } else {
        const replies = outside ? [] : rules.filter(([pattern]) => pattern.test(q));
        pending = replies.length === 1 && replies[0] === rules[2];
        if (replies.length === 1) message(replies[0][1]);
        else {
          message(t('The FAQ does not cover this. I prepared a question for the team.', 'В справке нет точного ответа. Я подготовил вопрос для сотрудника.'));
          draft.value = q;
        }
      }
      draftBox.hidden = !draft.value;
      followup.hidden = !pending;
      examples.hidden = pending;
      input.placeholder = pending ? t('Day and time', 'День и время') : t('Ask a question','Ваш вопрос');
      input.value = '';
      send.disabled = true;
      if (document.activeElement === input || document.activeElement === send) input.focus({preventScroll:true});
    }
    function reset() {
      pending = false;
      log.replaceChildren();
      message(t('Hi! What would you like to know about a studio portrait?', 'Привет! Что хотите узнать о портретной съёмке?'));
      draft.value = input.value = '';
      input.placeholder = t('Ask a question','Ваш вопрос');
      draftBox.hidden = followup.hidden = send.disabled = true;
      examples.hidden = false;
      details.open = false;
    }
    reset();
  };
})();
