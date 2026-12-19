/* Local, synthetic data. The two workbooks are the original, unchanged samples. */
(() => {
  'use strict';
  const demos = window.demos = window.demos || {};
  const skin = `
    .datademo{--mint:#61f5c2;--muted:#abb5ba;--line:#30383e;--gold:#ffbc83;color:#f5f8fa;font:inherit;font-size:15px;line-height:1.45;font-variant-numeric:tabular-nums;container-type:inline-size;min-width:0;max-width:100%;text-align:left}
    .datademo *{box-sizing:border-box;min-width:0}
    .datademo [hidden]{display:none!important}
    .datademo .d-bar,.datademo .d-footer{display:flex;align-items:center;justify-content:space-between;gap:8px 12px;flex-wrap:wrap}
    .datademo .d-footer{margin-top:16px}
    .datademo .d-hint{margin:12px 0;color:var(--muted);font:inherit;font-size:13px;line-height:1.5}
    .datademo .d-group{display:flex;flex-wrap:wrap;gap:5px}
    .datademo button,.datademo a,.datademo input{cursor:pointer;appearance:none;font:inherit;font-size:14px;letter-spacing:normal;color:inherit;border:1px solid var(--line);border-radius:10px;background:#191f23;padding:8px 12px;transition:background .15s,border-color .15s;max-width:100%;min-height:40px}
    .datademo a,.datademo button{display:inline-flex;justify-content:center;align-items:center;line-height:1.35;font-weight:550;text-align:center;text-decoration:none}
    .datademo button:hover,.datademo input:hover{border-color:#6b8086}
    .datademo button[aria-pressed=true]{color:var(--mint);background:#17302b;border-color:#33725f}
    .datademo button.d-primary,.datademo a{background:var(--mint);border-color:transparent;color:#071d17}
    .datademo button.d-primary:not(:disabled):hover,.datademo a:hover{background:#96fbd8}
    .datademo button:disabled{opacity:.55;cursor:default}
    .datademo input{width:100%;padding:7px 10px;cursor:text;font-variant-numeric:tabular-nums;font-size:16px}
    .datademo input[aria-invalid=true]{border-color:#ee9e77}
    .datademo :is(a,button,input):focus-visible{outline:2px solid var(--mint);outline-offset:2px}
    .datademo table{width:100%;margin:12px 0;border-spacing:0;border-collapse:collapse;table-layout:fixed;font:inherit;font-size:14px;color:inherit;background:transparent}
    .datademo th,.datademo td{padding:5px 4px;line-height:1.35;font:inherit;text-align:left;overflow-wrap:anywhere;border:0;border-bottom:1px solid var(--line);vertical-align:middle}
    .datademo th{font-size:12px;letter-spacing:.015em;font-weight:550;color:var(--muted)}
    .datademo td:first-child,.datademo th:first-child{padding-left:0}
    .datademo td:last-child,.datademo th:last-child{text-align:right;padding-right:0}
    .datademo .d-phone{width:29%}
    .datademo .d-verdict{width:24%}
    .datademo [data-state=ok]{color:var(--mint)}
    .datademo [data-state=warn]{color:var(--gold)}
    .datademo .d-status{font-size:14px;font-weight:550}
    .datademo .d-details{background:#191f23;border:1px solid var(--line);border-radius:14px;padding:16px;margin:12px 0}
    .datademo .d-details .d-hint{margin:8px 0 0}
    .datademo .d-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;align-items:end;margin:16px 0 0}
    .datademo .d-grid label{display:block;color:var(--muted);font:inherit;font-size:13px}
    .datademo .d-grid input{margin-top:6px;color:#f5f8fa}
    .datademo .d-formula{overflow-wrap:anywhere}
    .datademo .d-value{display:block;margin:4px 0;font-size:clamp(20px,5.4cqi,29px);font-weight:620;letter-spacing:-.02em;overflow-wrap:anywhere}
    .datademo .d-metrics{display:flex;gap:10px;flex-wrap:wrap;justify-content:space-between;color:var(--muted);font-size:13px}
    .datademo .d-metrics b{display:block;font-size:clamp(17px,4cqi,23px);line-height:1.35;font-weight:600;letter-spacing:-.02em;color:#f5f8fa;overflow-wrap:anywhere}
    .datademo .d-reports :is(th,td):not(:first-child){text-align:right}
    .datademo .d-reports th:first-child{width:30%}
    .datademo .d-reports small{color:var(--muted);font-size:12px;display:block}
    .datademo .d-reports td.d-none{text-align:center;padding:18px 0;color:var(--mint)}
    @container (max-width:480px){
      .datademo .d-city{display:none}
      .datademo table,.datademo .d-status,.datademo button,.datademo a{font-size:13px}
      .datademo .d-phone{width:41%}
      .datademo .d-verdict{width:28%}
      .datademo td input{padding:7px 5px}
      .datademo .d-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
      .datademo .d-grid label:last-child{grid-column:span 2}
      .datademo .d-details{padding:12px}
      .datademo .d-reports{font-size:12px}
      .datademo .d-reports :is(th,td){padding:6px 2px}
      .datademo .d-reports th:first-child{width:29%}
    }
    @container (max-width:365px){
      .datademo .d-reports .d-optional{display:none}
      .datademo .d-reports th:first-child{width:38%}
      .datademo .d-reports :is(td,th){font-size:13px}
      .datademo button,.datademo a{padding:8px 9px}
    }`;

  function start(root, lang) {
    const ru = lang === 'ru';
    const t = (en, russian) => ru ? russian : en;
    const frame = document.createElement('div');
    frame.className = 'datademo';
    frame.lang = ru ? 'ru' : 'en';
    const style = document.createElement('style');
    style.textContent = skin;
    root.replaceChildren(style, frame);
    const get = selector => frame.querySelector(selector);
    const reset = `<button type="button" class="d-reset">${t('Reset','Сбросить')}</button>`;
    const workbook = path => `<a href="${path}.xlsx" download>${t('Download sample XLSX','Скачать пример XLSX')} ↓</a>`;
    return {frame, get, ru, t, reset, workbook};
  }

  function switcher(el, labels, change) {
    labels.forEach((label, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.addEventListener('click', () => select(index));
      el.appendChild(button);
    });
    function select(index) {
      Array.from(el.children).forEach((item, i) => item.setAttribute('aria-pressed',String(i===index)));
      change(index);
    }
    select(0);
    return select;
  }

  // Match the source workbook's company + city key. Phone digits stay strings.
  function audit(rows) {
    const seen = new Map();
    return rows.map(([company, city, phone, web]) => {
      if (!phone.trim()) return 'missing';
      const digits = phone.replace(/\D/g,'');
      if (!digits || /[^\d\s+().-]/.test(phone)) return 'invalid';
      const key = company.toLowerCase() + '|' + city.toLowerCase();
      const value = digits + '|' + web.replace(/\/+$/, '');
      if (seen.has(key)) return seen.get(key) === value ? 'duplicate' : 'conflict';
      seen.set(key, value);
      return 'keep';
    });
  }

  demos.excel = (root,lang) => {
    const {frame,get,t,reset,workbook} = start(root,lang);
    const source = [
      ['Oak Studio','Portland','555-0101','oak.example'],
      ['Reed Works','Salem','555-0102','reed.example'],
      ['OAK studio','Portland','5550101','oak.example/'],
      ['Bay Lab','Bend','','bay.example'],
      ['Oak Studio','Portland','555-0199','oak.example'],
      ['Hill Design','Eugene','555-0104','hill.example']
    ];
    const states = {
      keep:t('Keep','Оставить'), duplicate:t('Duplicate','Дубль'), conflict:t('Conflict','Конфликт'),
      missing:t('Missing','Пропуск'), invalid:t('Invalid','Формат')
    };
    frame.innerHTML = `
      <div class="d-bar"><div class="d-group"></div><span class="d-status" role="status"></span></div>
      <p class="d-hint">${t('Try adding a leading zero to the second Oak Studio number. Formatting is ignored, but every digit counts.','Добавьте ноль в начало второго номера Oak Studio. Знаки форматирования пропускаются, каждая цифра важна.')}</p>
      <table><thead><tr><th>${t('Company','Компания')}</th><th class="d-city">${t('City','Город')}</th>
      <th class="d-phone">${t('Edit phone','Телефон')}</th><th class="d-verdict">${t('Decision','Итог')}</th></tr></thead>
      <tbody>${source.map(([company,city,phone],i) => `<tr><td>${company}</td><td class="d-city">${city}</td>
        <td><input type="text" inputmode="tel" autocomplete="off" spellcheck="false" maxlength="24" aria-label="${t('Phone, row','Телефон, строка')} ${i+1}, ${company}" value="${phone}" placeholder="—"></td>
        <td></td></tr>`).join('')}</tbody></table>
      <div class="d-footer">${reset}${workbook('directory')}</div>`;
    const rows = [...get('tbody').rows];
    const fields = rows.map(r => r.querySelector('input'));
    const update = () => {
      const output = audit(source.map(([name,city,,web],i) => [name,city,fields[i].value,web]));
      let total = 0, review = 0;
      output.forEach((state,i) => {
        if (!rows[i].hidden) { total++; if (state !== 'keep') review++; }
        const cell = rows[i].lastElementChild;
        cell.textContent = states[state];
        cell.dataset.state = state === 'keep' ? 'ok' : state === 'duplicate' ? '' : 'warn';
      });
      get('.d-status').textContent = t(`Review ${review} of ${total}`,`К проверке ${review} из ${total}`);
    };
    const choose = switcher(get('.d-group'),[t('All rows','Все строки'),'Oak Studio'],i => {
      rows.forEach((row,n) => {row.hidden = !!i && source[n][0].toLowerCase() !== 'oak studio';});
      update();
    });
    get('tbody').addEventListener('input',update);
    get('.d-reset').onclick = () => {
      fields.forEach((field,i) => {field.value = source[i][2];});
      choose(0);
    };
  };

  function cents(input) {
    const match = input.trim().match(/^(\d{1,8})(?:[.,](\d{1,2}))?$/);
    return match ? Number(match[1])*100 + Number((match[2] || '').padEnd(2,'0')) : null;
  }

  demos.invoice = (root,lang) => {
    const {frame,get,t,ru,reset,workbook} = start(root,lang);
    const money = new Intl.NumberFormat(ru?'ru-RU':'en-US',{style:'currency',currency:'USD'});
    const usd = n => money.format(n/100);
    const fields = [[t('Quantity','Количество'),'3'],[t('Unit price, USD','Цена, USD'),'30'],[t('Printed total, USD','В счёте, USD'),'95']];
    frame.innerHTML = `
      <div class="d-bar"><strong>A-102 · ${t('Editing','Редактура')}</strong><span class="d-status"></span></div>
      <div class="d-grid">${fields.map(([label,value],i) => `<label>${label}<input autocomplete="off" inputmode="${i?'decimal':'numeric'}" maxlength="32" value="${value}"></label>`).join('')}</div>
      <div class="d-details" role="status">
        <div class="d-formula"></div><strong class="d-value"></strong><p class="d-hint"></p>
      </div>
      <button type="button" class="d-match">${t('Use calculated total','Подставить расчётную сумму')}</button>
      <div class="d-footer">${reset}${workbook('invoices')}</div>`;
    const [count,price,printed] = frame.querySelectorAll('input');
    const sync = get('.d-match'), status = get('.d-status'), result = get('.d-value');
    const update = () => {
      const qty = /^\d{1,4}$/.test(count.value.trim()) && Number(count.value)>0 ? Number(count.value) : null;
      const unit = cents(price.value), amount = cents(printed.value);
      [qty,unit,amount].forEach((n,i) => [count,price,printed][i].setAttribute('aria-invalid',String(n===null)));
      const valid = qty!==null && unit!==null && amount!==null;
      const total = qty*unit, diff = amount-total;
      sync.disabled = qty===null || unit===null || total>9999999999 || (valid && diff===0);
      sync.onclick = () => {printed.value = (total/100).toFixed(2).replace('.',ru?',':'.');update();};
      result.dataset.state = status.dataset.state = valid && !diff ? 'ok' : 'warn';
      status.textContent = !valid ? t('Invalid input','Проверьте ввод') : diff ? t('Review','К проверке') : t('Matched','Совпадает');
      get('.d-formula').textContent = !valid ? '' : `${qty} × ${usd(unit)} = ${usd(total)}`;
      result.textContent = !valid ? '—' : t('Difference ','Разница ') + (diff>0?'+':'') + usd(diff);
      get('.d-hint').textContent = !valid
        ? t('Enter 1–9,999 units and nonnegative prices with up to 8 whole digits and 2 decimals.','Количество от 1 до 9 999. В суммах допустимо до 8 цифр до запятой и до 2 после.')
        : diff ? t('Check tax, discounts and extra charges before paying.','Проверьте налог, скидки и доплаты перед оплатой.')
          : t('The printed amount matches the line total.','Итог в счёте совпадает с суммой по позиции.');
    };
    get('.d-grid').addEventListener('input',update);
    get('.d-reset').onclick = () => {
      [count,price,printed].forEach((input,i) => {input.value = fields[i][1];});
      update();
    };
    update();
  };

  function reconcile(a,b) {
    const key = ([day,id]) => day+'-'+id;
    const original = new Map(a.map(r => [key(r), r]));
    const other = new Map(b.map(r => [key(r), r]));
    return [...new Set([...original.keys(),...other.keys()])].map(k => {
      const first=original.get(k),second=other.get(k);
      const [day,id]=first || second;
      const spend=(second?.[2]??0)-(first?.[2]??0), clicks=(second?.[3]??0)-(first?.[3]??0);
      return {day,id,first,second,spend,clicks,match:!!first&&!!second&&!spend&&!clicks};
    });
  }

  demos.wb = (root,lang) => {
    const {frame,get,t,ru,reset} = start(root,lang);
    const a = [[1,401,960,32],[1,402,1350,45],[1,403,570,19],[2,401,1080,36],[2,402,1260,42],[2,403,660,22],[3,401,1140,38],[3,402,1530,51],[3,403,720,24]];
    const b = a.slice(0,8).map(([d,id,s,c])=>d===2&&id===402?[d,id,1440,48]:[d,id,s,c]);
    const titles = {401:t('Mugs','Кружки'),402:t('Backpacks','Рюкзаки'),403:t('Organizers','Органайзеры')};
    const fmt = new Intl.NumberFormat(ru?'ru-RU':'en-US');
    const signed = n => (n>0?'+':'')+fmt.format(n);
    const dayLabel = d => ru?`0${d}.12`:`Dec ${d}`;
    const sum = (arr,index) => arr.reduce((n,r) => n+r[index],0);
    let corrected = false, all = false, visible = [];
    frame.innerHTML = `
      <div class="d-bar"><div class="d-group"></div><button type="button" class="d-fix">${t('Apply fixes','Исправить')}</button></div>
      <div class="d-details" role="status"><div class="d-metrics"></div><p class="d-hint"></p></div>
      <table class="d-reports"><thead><tr><th>${t('Campaign','Кампания')}</th><th class="d-optional">A, ₽</th><th class="d-optional">B, ₽</th>
        <th>Δ ₽</th><th>${t('Δ clicks','Δ кликов')}</th></tr></thead><tbody></tbody></table>
      <div class="d-footer">${reset}<button type="button" class="d-primary d-export"></button></div>`;
    const fix = get('.d-fix'), download = get('.d-export');
    const render = () => {
      const other = corrected ? a : b;
      const rows = reconcile(a,other), issues = rows.filter(r=>!r.match);
      visible = all ? rows : issues;
      const delta = sum(other,2)-sum(a,2);
      const clickDelta = sum(other,3)-sum(a,3);
      const state = issues.length?'warn':'ok';
      get('.d-metrics').innerHTML = `
        <span>${t('Spend B − A','Расход B − A')}<b data-state="${state}">${signed(delta)} ₽</b></span>
        <span>${t('Clicks B − A','Клики B − A')}<b data-state="${state}">${signed(clickDelta)}</b></span>
        <span>${t('Matched','Совпало')}<b>${rows.length-issues.length} / ${rows.length}</b></span>`;
      get('.d-hint').textContent = `A · ${fmt.format(sum(a,2))} ₽    /    B · ${fmt.format(sum(other,2))} ₽. ` + (corrected
        ? t('Missing row restored and totals corrected.','Строка восстановлена, значения исправлены.')
        : t('B overstates one campaign and omits another.','В отчёте B завышен расход по одной кампании и пропущена строка другой.'));
      get('tbody').innerHTML = visible.map(r=>`<tr>
        <td>${titles[r.id]}<small>${dayLabel(r.day)} · ${r.id}</small></td>
        <td class="d-optional">${r.first?fmt.format(r.first[2]):'—'}</td>
        <td class="d-optional">${r.second?fmt.format(r.second[2]):'—'}</td>
        <td data-state="${r.match?'':'warn'}">${signed(r.spend)}</td><td data-state="${r.match?'':'warn'}">${signed(r.clicks)}</td>
      </tr>`).join('') || `<tr><td class="d-none" colspan="5">${t('All rows match.','Все строки совпадают.')}</td></tr>`;
      fix.textContent = corrected ? t('Undo fixes','Отменить правки') : t('Apply fixes','Исправить');
      download.textContent = t(`Export CSV · ${visible.length} ↓`,`Скачать CSV · ${visible.length} ↓`);
      download.disabled = visible.length===0;
    };
    const choose = switcher(get('.d-group'),[t('Differences','Различия'),t('All rows','Все строки')],i=>{all=!!i;render();});
    fix.onclick = () => {corrected=!corrected;render();};
    get('.d-reset').onclick = () => {corrected=false;choose(0);};
    download.onclick = () => {
      if (!visible.length) return;
      const headers = ru ? ['Дата','ID','Кампания','Расход A, ₽','Расход B, ₽','Разница, ₽','Клики A','Клики B','Разница кликов']
        : ['Date','ID','Campaign','Spend A RUB','Spend B RUB','Delta RUB','Clicks A','Clicks B','Delta clicks'];
      const fields = visible.map(r => [`2026-12-0${r.day}`,r.id,titles[r.id],r.first?.[2],r.second?.[2],r.spend,r.first?.[3],r.second?.[3],r.clicks]);
      const csv = [headers,...fields].map(row=>row.map(cell=>`"${String(cell??'').replace(/"/g,'""')}"`).join(ru?';':',')).join('\r\n');
      const link = document.createElement('a');
      link.download = `wb-${corrected?'fixed':'original'}-${all?'all':'differences'}.csv`;
      link.href = URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'}));
      frame.appendChild(link);
      link.click();
      link.remove();
      setTimeout(()=>URL.revokeObjectURL(link.href),3000);
    };
  };
})();
