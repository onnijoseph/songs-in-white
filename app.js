/* Builds "Songs in White" from the chapter data in s1.js … s4.js, the guide in all150.js and the drawings in art.js and art2.js. */
{
  const parts = [
    { t: 'The order of service', s: 'The psalms read every Sunday, from confession to the silent prayer.', c: '#1c3a6b' },
    { t: 'The Celestial week', s: 'From the 5.30 am morning service to Mercy Day, Power Day, the New Moon and the Lord\'s Day.', c: '#2b5a8f' },
    { t: 'The Celestial year', s: 'Passion Week, Holy Thursday, Easter, Ascension, Pentecost, harvest, Imeko, Christmas and the crossover.', c: '#5b2d63' },
    { t: 'Life\'s passages', s: 'Marriage, naming, baptism, dedication, sickness and burial.', c: '#1d5e55' },
    { t: 'Light, incense and the angel of the Lord', s: 'The candles, the censer, Holy Michael and the protection of God.', c: '#7a5516' },
    { t: 'Seasons of the soul', s: 'Envy, waiting, doubt, gratitude and the praise that ends all things.', c: '#2d4b5c' }
  ];
  const B = window.B || [], ALL = window.ALL || [];
  const byPs = {};
  B.forEach((c, i) => { c.n = i + 1; byPs[c.ps] = c; });
  const $ = id => document.getElementById(id);
  const art = (c, label) => A.svg(c.sky, () => c.scene(A), label || c.t);
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

  const KEY = 'songs-in-white-v1';
  let saved = { a: {}, c: {} };
  try { saved = Object.assign(saved, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {} };

  /* cover */
  $('coverart').innerHTML = A.svg('dawn', () => A.sun(640, 150, 54, '#fff2c4') + A.hills(['#e9c9a6', '#c9b48e', '#9aa27a']) + A.church(400, 290, 1.1, 1) +
    A.pilgrims(70, 290, 336, .7) + A.pilgrims(520, 760, 336, .7) + A.book(400, 340, .9) + A.birds([[200, 90, .8], [240, 70, .7], [600, 70, .7]], '#7a6a5a'),
    'Worshippers in white garments gathering before a white church at dawn, with an open Bible in the foreground');

  $('nav').insertAdjacentHTML('beforeend', parts.map((p, i) => `<a href="#part-${i + 1}">${p.t}</a>`).join('') + '<a href="#calendar">Calendar</a><a href="#guide">All 150 psalms</a>');

  /* order of service */
  const ord = [['Procession', 'The seven altar candles are lit'], ['Adoration', ''], ['Confession of sins', 'Psalm 51, then Psalm 24', 'ps51'], ['Thanks', 'Psalm 118', 'ps118'], ['Intercessory prayers', 'Psalm 72; silent prayer after Psalm 20', 'ps72'], ['Sermon', ''], ['Thanks-offering', ''], ['Blessing and grace', ''], ['Recession', '']];
  $('order').innerHTML = ord.map(([t, p, id]) => `<li><b>${t}</b>${p ? `<span>${id ? `<a href="#${id}">${p}</a>` : p}</span>` : ''}</li>`).join('');

  /* items */
  const items = [
    ['Used in this book, as the church directs', [
      ['White garment (soutana)', 'Clean, not transparent or tight, properly buttoned'],
      ['Bare feet', 'No shoes in the soutana or inside the church (Exodus 3:5)'],
      ['Head covering', 'Women covered; men uncovered in worship'],
      ['Candles', 'Seven on the High Altar; three on Wednesday and Friday'],
      ['Incense and censer', 'Offered with the prayers of the saints'],
      ['Holy water, sponge and soap', 'Sanctification by an elder, as the church directs'],
      ['Perfume, palm fronds, oil, the cross', 'Sanctified when used as the Holy Spirit directs'],
      ['Thanks-offerings', 'Incense, candles, perfume, or sugar, salt and fruit, through the church'],
      ['Holy Bible and hymns', 'The Psalms read, sung and prayed'],
      ['Fasting and vigils', 'Prayer, fasting and night watches as the Shepherd directs']]],
    ['Never used or approved here', [
      ['Charms and amulets', 'No psalm written, worn, buried or carried as a charm'],
      ['Fetish and traditional rites', 'Nothing from idol worship at naming, burial or dedication'],
      ['Black magic and curses', 'Warfare is by prayer, fasting and holiness only'],
      ['Alcohol and tobacco', 'Forbidden to members'],
      ['Pork and crawling animals', 'Forbidden to members'],
      ['Food offered to idols', 'Never received'],
      ['Red or black apparel', 'Not worn, except for professional reasons'],
      ['Traditional medicine', 'Healing is sought through prayer and proper care']]]
  ];
  $('items').innerHTML = items.map(([h, l], i) => `<div class="${i ? 'no' : 'yes'}"><h3>${h}</h3><ul>${l.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ul></div>`).join('');

  /* contents */
  $('toc').innerHTML = parts.map((p, i) => `<div class="pcard" style="--pc:${p.c}"><header><h3>Part ${i + 1}: ${p.t}</h3><p>${p.s}</p></header><ol>` +
    B.filter(c => c.part === i + 1).map(c => `<li><a href="#${c.id}"><span class="th">${art(c, '')}</span><span><b>${c.n}. ${c.t}</b><span>Psalm ${c.ps} · ${c.tags[0]}</span></span></a></li>`).join('') + `</ol></div>`).join('');

  const fig = f => {
    let b = '';
    if (f.k === 'vs') b = `<div class="vs">${[f.a, f.b].map(([h, l]) => `<div><b>${h}</b><ul>${l.map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>`;
    if (f.k === 'steps') b = `<ol class="steps">${f.d.map(x => `<li><span>${x}</span></li>`).join('')}</ol>`;
    if (f.k === 'sum') b = `<div class="sum">${f.d.map(x => `<span>${x}</span>`).join('<em>+</em>')}<em>=</em><strong>${f.r}</strong></div>`;
    return `<figure class="fig" style="margin:0"><h4>${f.t}</h4>${b}</figure>`;
  };

  let lastPart = 0, html = '';
  B.forEach(c => {
    const p = parts[c.part - 1];
    if (c.part !== lastPart) {
      lastPart = c.part;
      const list = B.filter(x => x.part === c.part);
      html += `<section class="opener band" id="part-${c.part}" style="--pc:${p.c}"><div class="in"><div class="num">Part ${c.part} of 6 · chapters ${list[0].n}–${list[list.length - 1].n}</div><h2>${p.t}</h2><p>${p.s}</p><p class="ops">${list.map(x => `Psalm ${x.ps}`).join(' · ')}</p></div></section>`;
    }
    html += `<article class="ch" id="${c.id}" style="--pc:${p.c}"><div class="pgA">
<div class="hero band"><div class="in">
  <div class="txt"><div class="meta">Chapter ${c.n} of ${B.length} · ${p.t}</div><h2>${c.t}</h2><div class="ref">${c.read}</div><p class="law">${c.law}</p>
  <div class="dims">${c.tags.map(d => `<span>${d}</span>`).join('')}</div></div>
  <div class="art"><span class="psn" aria-hidden="true">${c.ps}</span>${art(c)}</div>
</div></div>
<div class="band pg1"><div class="in p1g">
  <div class="prose"><h3>The psalm at a glance</h3><p class="story">${c.glance}</p></div>
  <blockquote>“${c.key[0]}”<cite>${c.key[1]} (KJV)</cite></blockquote>${fig(c.fig)}
</div></div>
</div>
<div class="band pg2"><div class="in body">
  <div class="prose"><h3>Exposition</h3>${c.exp.map(x => `<p>${x}</p>`).join('')}</div>
  <aside><h3>In Celestial practice</h3><p class="cele">${c.cele}</p><div class="ppw"><h3>Prayer points</h3><ul class="pp">${c.pp.map(x => `<li>${x}</li>`).join('')}</ul><p class="inj">In the name of Jesus Christ. Amen.</p></div></aside>
</div></div>
<div class="pg3">
<div class="scen band"><div class="in">
  <h3>Praying Psalm ${c.ps}, step by step</h3><ol class="hw">${c.how.map(x => `<li>${x}</li>`).join('')}</ol>
</div></div>
<div class="band"><div class="in ta">
  <div><h3>Think</h3><ol class="qs">${c.q.map(x => `<li>${x}</li>`).join('')}</ol></div>
  <div><h3>Act</h3><div class="acts">${c.act.map((x, i) => `<label for="a-${c.id}-${i}"><input type="checkbox" id="a-${c.id}-${i}" data-a="${c.id}-${i}"${saved.a[c.id + '-' + i] ? ' checked' : ''}><span>${x}</span></label>`).join('')}</div>
  <label class="tl" for="c-${c.id}">My commitment from this psalm</label><textarea id="c-${c.id}" data-c="${c.id}" placeholder="I will …">${esc(saved.c[c.id] || '')}</textarea>
  <a class="top" href="#contents">Back to contents</a></div>
</div></div>
</div>
</article>`;
  });
  $('chapters').innerHTML = html;

  /* calendar */
  const cal = (rows) => rows.map(([when, what, ps]) => { const c = byPs[ps]; return `<a class="cday" href="#${c.id}" style="--pc:${parts[c.part - 1].c}"><span class="w">${when}</span><b>${what}</b><span class="p">Psalm ${ps} · ${c.t}</span></a>`; }).join('');
  $('calweek').innerHTML = cal([
    ['Daily, 5.30 am', 'Morning service', 63], ['Wednesday morning', 'Service for those seeking favour', 67], ['Wednesday evening', 'Mercy Day', 130],
    ['Friday', 'Service for pregnant women', 139], ['Friday evening', 'Power Day', 68], ['First Thursday, 10.00 pm', 'New Moon Service', 81],
    ['Sunday, 10.00 am', 'The Lord\'s Day', 92], ['Night services and vigils', 'The night watch', 134]]);
  $('calyear').innerHTML = cal([
    ['Passion Week', 'The sufferings of Christ', 22], ['Holy Thursday', 'Washing of Feet and Communion', 133], ['Easter', 'The Resurrection', 16],
    ['Ascension', 'The King goes up', 47], ['Pentecost', 'The Spirit poured out', 104], ['Harvest', 'Thanksgiving for the year', 65],
    ['21 to 24 December', 'Convocation at Imeko', 122], ['Christmas', 'Christmas service and Communion', 98], ['31 December, 10.00 pm', 'End of Year Service', 90]]);

  /* 150 */
  $('g150').innerHTML = ALL.map(([t, u], i) => { const n = i + 1, c = byPs[n]; return `<li data-s="${esc((n + ' ' + t + ' ' + u).toLowerCase())}"${c ? ' class="has"' : ''}><b>${n}</b><span><span class="gt">${c ? `<a href="#${c.id}">${t}</a>` : t}</span><span class="gu">${u}</span></span></li>`; }).join('');
  $('flt').addEventListener('input', e => {
    const q = e.target.value.trim().toLowerCase();
    $('g150').querySelectorAll('li').forEach(li => { li.hidden = q && !(li.dataset.s.includes(q) || li.dataset.s.split(' ')[0] === q); });
  });

  const total = B.length * 3;
  const prog = () => {
    const k = Object.values(saved.a).filter(Boolean).length;
    $('pn').textContent = `${k} of ${total} actions`;
    $('pb').style.width = (k / total * 100) + '%';
  };
  prog();
  document.addEventListener('change', e => {
    const a = e.target.dataset && e.target.dataset.a;
    if (a) { saved.a[a] = e.target.checked; if (!e.target.checked) delete saved.a[a]; save(); prog(); }
  });
  document.addEventListener('input', e => {
    const c = e.target.dataset && e.target.dataset.c;
    if (c) { saved.c[c] = e.target.value; save(); }
  });

  /* PDF download through the viewer */
  (async () => {
    const btn = $('dlb');
    const dl = window.claude && claude.use ? await claude.use('downloads') : null;
    if (!dl) return;
    btn.hidden = false;
    btn.addEventListener('click', async () => {
      const t = btn.textContent; btn.textContent = 'Preparing…'; btn.disabled = true;
      try { const blob = await (await fetch('dl/Songs-in-White.pdf')).blob(); await dl.save({ filename: 'Songs-in-White.pdf', data: blob }); }
      catch (e) {} finally { btn.textContent = t; btn.disabled = false; }
    });
  })();

  addEventListener('claude:export', e => e.detail.setRows('#g150', ALL.map(([t, u], i) => ({ Psalm: String(i + 1), Theme: t, 'When to pray it': u, Chapter: byPs[i + 1] ? byPs[i + 1].t : '' }))));
}
