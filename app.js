{
const NOW = new Date().getFullYear();
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const enc = encodeURIComponent;
let LANG = 'zh';
try { LANG = localStorage.getItem('jp-lang') === 'en' ? 'en' : 'zh'; } catch (e) {}
const T = (zh, en) => LANG === 'en' ? en : zh;
const L = (o, f) => (LANG === 'en' && o && o.en && o.en[f] != null) ? o.en[f] : o[f];
// 外部内容（维基、图片、视频）只能在普通网页（如 GitHub Pages）里载入；在 Claude 的页面框里会被拦截
const EMBED = !/claude|anthropic/i.test(location.hostname);

// ===== 界面文字 =====
const U = {
title:['日本历代全史','A History of Japan'], subtitle:['从绳文时代到令和 · 时代、天皇、将军、首相、大事一览','From Jōmon to Reiwa: periods, emperors, shoguns, prime ministers and events'],
tab_overview:['总览','Overview'], tab_timeline:['时间轴','Timeline'], tab_periods:['时代','Periods'], tab_rulers:['天皇·将军','Emperors & shoguns'], tab_pms:['首相','Prime ministers'], tab_people:['人物','People'], tab_laws:['法令改革','Laws & reforms'], tab_events:['大事','Events'], tab_stories:['故事','Stories'], tab_graph:['关系图','Relationships'], tab_map:['地图','Map'], tab_world:['中国与世界','China & world'], tab_charts:['图表','Charts'], tab_sources:['资料','Sources'],
ov_h:['一万六千年，从绳文到令和','Sixteen thousand years, from Jōmon to Reiwa'], ov_lead:['点任意一块即可打开该时代的详细介绍、天皇与将军、人物、法令、故事和大事。颜色代表历史阶段，色块大小大致反映时代长短（绳文时代按比例缩小）。弹窗里可以在页面内阅读维基百科、看图片和视频。','Tap any block for the period\'s story, rulers, people, laws, stories and events. Colours mark the main stages; block size roughly follows length (Jōmon is shrunk). Pop-ups let you read Wikipedia, view pictures and watch videos inside the page.'], ov_groups:['九大历史阶段','Nine stages of history'],
tl_h:['时代并立时间轴','Timeline of periods'], tl_lead:['纵向从上到下为时间。斜纹是与其他时代重叠的时期（南北朝、战国、十五年战争、盟军占领），右侧是琉球王国与虾夷地。早期按比例压缩。点色条看详情。','Time runs downward. Striped bars are overlapping periods (Nanboku-chō, Sengoku, wartime, occupation); Ryūkyū and Ezo are on the right. Early ages are compressed. Tap a bar for details.'], tl_scale:['比例：公元前1000年以前每千年约4像素；前1000—250年每百年约6像素；250—600年每百年约25像素；600—1868年每百年约90像素；1868年以后每百年约300像素。','Scale: before 1000 BC about 4 px per millennium; 1000 BC–250 about 6 px per century; 250–600 about 25 px; 600–1868 about 90 px; after 1868 about 300 px per century.'],
pe_h:['历代时代','Periods'], pe_lead:['日本史通常以政治中心所在地或年号划分时代。按九个阶段排列，点卡片阅读详情。','Japanese history is usually divided by the seat of power or by era name. Arranged in nine stages; tap a card for details.'],
ru_h:['天皇、执权、将军与天下人','Emperors, regents, shoguns and unifiers'], ru_lead:['天皇按宫内厅谱系（第1—126代）排列，第1—9代为传说人物，第10—25代年代存疑。另列北朝天皇、镰仓幕府执权、三个幕府的征夷大将军，以及织田信长、丰臣秀吉等“天下人”。','Emperors follow the Imperial Household list (nos. 1–126); nos. 1–9 are legendary and 10–25 have doubtful dates. Also listed: the Northern Court, the Kamakura regents, the shoguns of three shogunates, and the unifiers Nobunaga and Hideyoshi.'], ru_ph:['搜索称号、本名、年号、事迹','Search names, eras, deeds'], sort_t:['按时间','By time'], sort_l:['在位最久','Longest reign'],
era_h:['年号一览','Era names'], era_lead:['从645年“大化”到2019年“令和”共248个年号（南北朝时期两朝各有年号）。点年号可打开当时的天皇。','248 era names from Taika (645) to Reiwa (2019), with both courts\' eras in the Nanboku-chō period. Tap one to open the emperor of the time.'], era_ph:['搜索年号，例如“天平”“元禄”','Search, e.g. Tenpyō, Genroku'], era_c1:['年号','Era'], era_c2:['起始','Start'], era_c3:['使用年数','Years'], era_c4:['朝廷','Court'], era_c5:['当时的天皇','Emperor'],
pm_h:['历任内阁总理大臣','Prime ministers of Japan'], pm_lead:['从1885年伊藤博文到今天，共66人、105届（届次按首相官邸的计数）。','From Itō Hirobumi in 1885 to today: 66 people and 105 cabinets, numbered as the Prime Minister\'s Office counts them.'], pm_ph:['搜索姓名、政党、事迹','Search names, parties, deeds'], all:['全部','All'], pm_pre:['战前（1885—1945）','Prewar (1885–1945)'], pm_post:['战后（1945—今）','Postwar (1945–)'], pm_sort_t:['按届次','In order'], pm_sort_l:['在任最久','Longest in office'],
hp_h:['历史人物','People'], hp_lead:['摄政大臣、武将、思想家、僧侣、文学家、艺术家、科学家和实业家。天皇、将军、首相本人见各自栏目。','Statesmen, warriors, thinkers, monks, writers, artists, scientists and business leaders. Emperors, shoguns and prime ministers have their own tabs.'], hp_ph:['搜索人物，例如“紫式部”“龙马”','Search, e.g. Murasaki, Ryōma'],
lw_h:['法令与改革','Laws and reforms'], lw_lead:['从冠位十二阶、大化改新、律令，到武家法、江户三大改革、明治维新和战后宪法。按年代排列。','From the cap ranks, Taika Reform and ritsuryō codes to warrior law, the Edo reforms, the Meiji Restoration and the postwar constitution, in date order.'], lw_ph:['搜索法令或改革','Search laws and reforms'],
ev_h:['历代大事年表','Chronology of events'], ev_lead:['按年代排列。可按类别、阶段筛选或搜索关键词，点事件看全文、图片和视频。','In date order. Filter by category or stage, or search; tap an event for the full text, pictures and video.'], ev_ph:['搜索事件，例如“遣唐使”“地震”','Search, e.g. Tang, earthquake'],
st_h:['历史故事','Stories from Japanese history'], st_lead:['用讲故事的方式读日本史：从卑弥呼、鉴真东渡、源义经，到本能寺之变、忠臣藏、坂本龙马和3·11。点故事阅读全文，并可在页内继续阅读维基百科。','Japanese history told as stories, from Himiko, Ganjin and Yoshitsune to Honnō-ji, the forty-seven rōnin, Sakamoto Ryōma and 3/11. Tap a story to read it and go on to Wikipedia inside the page.'],
gr_h:['人物关系图','Relationship maps'], gr_lead:['选一张图看人物之间的亲属、同盟、主从和敌对关系。点人物可打开详细介绍。','Choose a map to see family ties, alliances, lord–retainer bonds and rivalries. Tap a person for details.'], roam_on:['开启缩放拖动','Enable zoom & drag'], roam_off:['关闭缩放拖动','Disable zoom & drag'], gr_tip:['开启后可双指缩放、拖动','Then pinch to zoom and drag'], gr_list:['关系列表','List of relationships'], gr_c1:['人物','Person'], gr_c2:['关系','Relationship'], gr_c3:['人物','Person'],
mp_h:['古今地图','Maps, old and new'], mp_lead:['选一个时代，地图会标出当时的政治中心、统治或文化范围和重要地点；选“五畿七道”看古代令制国与今日都道府县的对应。点击地图上的县可查看旧国名。','Pick a period to see its centre of power, the area it ruled or culturally covered, and key places; choose "Circuits" to match the old provinces to today\'s prefectures. Tap a prefecture for its old province names.'], reset:['复原','Reset'], roam_tip:['开启后可双指缩放、拖动地图','Then pinch to zoom and drag the map'], pref_tip:['点击地图上的都道府县，这里会显示它对应的旧国名。','Tap a prefecture on the map to see its old provinces here.'],
pl_h:['古今地名对照','Old and modern place names'], pl_c1:['历史名称','Historical name'], pl_c2:['今日所在','Today'], pl_c3:['说明','Note'], pr_h:['都道府县与旧国名（令制国）','Prefectures and old provinces'], pr_c1:['今都道府县','Prefecture'], pr_c2:['旧国名','Old provinces'], pr_c3:['所属','Circuit'],
wd_h:['同时期的中国、朝鲜半岛与世界','China, Korea and the world at the same time'], wd_lead:['把日本的时代与中国朝代、朝鲜半岛政权并排对照，再看每个时代同期的世界大事。','Japan\'s periods side by side with Chinese dynasties and Korean states, then world events for each period.'], wd_jp:['日本','Japan'], wd_cn:['中国','China'], wd_kr:['朝鲜半岛','Korea'], wd_cmp:['按日本时代对照','By Japanese period'],
ch_h:['图表与总表','Charts and tables'], ch_lead:['时长以起止年份计算（重叠时期和周边地区不计入）。点击条形可打开详情。','Lengths use start and end years (overlapping periods and peripheral areas excluded). Tap a bar for details.'],
c1_h:['各时代长度（年）','Length of each period (years)'], c1_s:['绳文时代约1.37万年，图中截断显示','Jōmon (about 13,700 years) is cut off'], c2_h:['在位最久的15位天皇','15 longest-reigning emperors'], c2_s:['不含传说和年代存疑的第1—25代','Excludes legendary and doubtful nos. 1–25'], c3_h:['在任最久的15位首相','15 longest-serving prime ministers'], c3_s:['多次任职者合计，按天数换算成年','All terms combined, days converted to years'], c4_h:['幕府将军在任年数','Shoguns\' years in office'], c4_s:['按正式任命起止计','Formal appointment dates'], c5_h:['各时代年号数量','Era names per period'], c5_s:['南北朝两朝年号都计入','Both courts counted'], c6_h:['各阶段大事数量','Events per stage'], c6_s:['',''], c7_h:['大事类别分布','Events by category'], c7_s:['',''], c8_h:['人物类别分布','People by category'], c8_s:['',''],
pt_h:['时代总表','Table of periods'], pt_c1:['时代','Period'], pt_c2:['起止','Dates'], pt_c3:['时长','Length'], pt_c4:['政治中心','Seat of power'], pt_c5:['开端','Began with'], pt_c6:['结束','Ended with'], pt_c7:['天皇','Emperors'], pt_c8:['将军','Shoguns'],
sr_h:['资料来源与说明','Sources and notes'], footer:['本页内容由 Claude 整理，供学习参考。年代以通行说法为准，古代年代多为约数；重要细节请以弹窗中的资料链接为准。','Compiled by Claude for learning. Dates follow standard accounts and early dates are approximate; check important details against the linked sources.'], back:['‹ 返回','‹ Back']
};
let chart = null, gchart = null, roam = false, groam = false;
const applyUI = () => {
  const k = LANG === 'en' ? 1 : 0;
  document.documentElement.lang = LANG === 'en' ? 'en' : 'zh-CN';
  document.title = U.title[k];
  for (const el of document.querySelectorAll('[data-i]')) { const v = U[el.dataset.i]; if (v) el.textContent = v[k]; }
  for (const el of document.querySelectorAll('[data-ph]')) { const v = U[el.dataset.ph]; if (v) { el.placeholder = v[k]; el.setAttribute('aria-label', v[k]); } }
  $('langBtn').textContent = LANG === 'en' ? '中文' : 'EN';
  $('langBtn').setAttribute('aria-label', LANG === 'en' ? '切换到中文' : 'Switch to English');
  $('roamBtn').textContent = (roam ? U.roam_off : U.roam_on)[k];
  $('groamBtn').textContent = (groam ? U.roam_off : U.roam_on)[k];
};

// ===== 数据整理 =====
const G = Object.fromEntries(GROUPS.map(g => [g.id, g]));
const gName = g => LANG === 'en' ? EN.groups[g.id] : g.n;
for (const p of PER) p.en = EN.per[p.id];
const P = Object.fromEntries(PER.map(p => [p.id, p]));
const col = p => G[p.g].c;
const MAIN = PER.filter(p => !p.period && p.g !== 'zhoubian');

const fy = (y, ap) => y == null ? '—' : LANG === 'en' ? (ap ? 'c. ' : '') + (y < 0 ? (-y) + ' BC' : String(y)) : (ap ? '约' : '') + (y < 0 ? '前' + (-y) : String(y));
const span = (s, e, ap) => {
  if (s == null && e == null) return T('年代不详', 'date unknown');
  if (s === e) return fy(s, ap);
  return fy(s, ap) + '—' + (e == null ? T('今', 'present') : fy(e));
};
const yrs = (s, e) => { if (s == null) return null; const t = e ?? NOW; return t - s - (s < 0 && t > 0 ? 1 : 0); };
const pYears = p => yrs(p.s, p.e);
const nY = n => LANG === 'en' ? `${n.toLocaleString('en')} yrs` : `${n.toLocaleString('zh-CN')}年`;
const perOf = y => { let r = MAIN[0]; for (const p of MAIN) if (p.s <= y) r = p; return r; };
const overlap = (a1, a2, b1, b2) => a1 <= (b2 ?? NOW) && b1 <= (a2 ?? NOW);
const strip = s => String(s).replace(/（.*?）/g, '');

// 统治者
const RL = RUL.map((r, i) => ({i, k: r[0], no: r[1], t: r[2], n: r[3], s: r[4], e: r[5], note: r[6], ap: r[7] || 0, q: r[8] || r[2]}));
for (const r of RL) {
  const x = EN.rul[r.t]; r.en = x ? {t: x[0], n: x[1], note: x[2]} : null;
  r.per = perOf(r.s).id;
  r.court = r.k === 'north' || (r.k === 'emp' && r.no === 100) ? 'N' : (r.k === 'emp' && r.no >= 96 && r.no <= 99 ? 'S' : '');
  if (r.k === 'shogun') r.bk = r.s < 1336 ? 'kamakura' : r.s < 1600 ? 'muromachi' : 'edo';
}
const BK = {kamakura: ['镰仓幕府', 'Kamakura shogunate'], muromachi: ['室町幕府', 'Muromachi shogunate'], edo: ['江户幕府', 'Edo shogunate']};
const bkName = r => T(...BK[r.bk]);
const reign = r => r.s == null ? null : (r.e == null ? NOW : r.e) - r.s;
const reignTxt = r => { const n = reign(r); return n == null ? '' : n === 0 ? T('不足1年', 'under 1 yr') : nY(n); };
const rT = r => strip(L(r, 't'));
const ordTxt = r => LANG === 'en'
  ? (r.k === 'emp' ? `No. ${r.no}` : r.k === 'north' ? `Northern Court no. ${r.no}` : r.k === 'shikken' ? `Regent no. ${r.no}` : r.k === 'shogun' ? `${bkName(r)}, no. ${r.no}` : '')
  : (r.k === 'emp' ? `第${r.no}代` : r.k === 'north' ? `北朝第${r.no}代` : r.k === 'shikken' ? `第${r.no}代执权` : r.k === 'shogun' ? `${bkName(r)}第${r.no}代` : '');
const legTag = r => r.ap === 1 ? `<span class="leg">${T('传说', 'legendary')}</span>` : r.ap === 2 ? `<span class="leg">${T('年代存疑', 'dates doubtful')}</span>` : '';
const KN = k => T(KINDS[k], EN.kinds[k]);

// 年号
const ERA_END = {'白雉': 654, '朱鸟': 686};
const ER = ERAS.map((x, i) => ({i, n: x[0], s: x[1], c: x[2] || '', r: EN.eras[i]}));
ER.forEach(e => { const nx = ER.slice(e.i + 1).find(f => !f.c || !e.c || f.c === e.c); e.e = ERA_END[e.n] ?? (nx ? nx.s : null); });
const eraN = e => T(e.n, e.r);
const eraOk = (e, court) => !e.c || e.c === court;
const erasFor = r => {
  if (!['emp', 'north'].includes(r.k) || r.s == null || r.s < 645) return [];
  const court = r.court, end = r.e ?? NOW + 1;
  const act = ER.filter(e => eraOk(e, court) && e.s <= r.s && (e.e == null || e.e > r.s)).pop();
  const res = act ? [act] : [];
  for (const e of ER) if (eraOk(e, court) && e.s > r.s && e.s < end && !res.includes(e)) res.push(e);
  if (r.s === r.e && act) return [act];
  return res;
};
const empAt = (y, court) => RL.filter(r => (r.k === 'emp' || r.k === 'north') && r.s <= y && (r.e ?? NOW) >= y && (court === 'N' ? r.court === 'N' : court === 'S' ? r.court !== 'N' : r.k === 'emp'));

// 首相
const day = s => s ? new Date(s + 'T00:00:00Z') : new Date();
const PM = PMS.map((x, i) => {
  const terms = x[3]; const s = +terms[0][0].slice(0, 4), last = terms[terms.length - 1][1];
  const days = terms.reduce((a, [b, c]) => a + Math.round((day(c) - day(b)) / 864e5), 0);
  const en = EN.pms[x[1]];
  return {i, no: x[0], n: x[1], party: x[2], terms, s, e: last ? +last.slice(0, 4) : null, days, note: x[4], q: x[5] || x[1], post: s >= 1945 && x[1] !== '铃木贯太郎', en: en ? {n: en[0], party: en[1], note: en[2]} : null};
});
const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const dtxt = s => !s ? T('今', 'present') : LANG === 'en' ? s.replace(/^(\d+)-0?(\d+)-0?(\d+)$/, (m, y, mo, d) => `${d} ${MON[mo - 1]} ${y}`) : s.replace(/^(\d+)-0?(\d+)-0?(\d+)$/, '$1年$2月$3日');
const daysTxt = d => d >= 365 ? T(`${(d / 365.25).toFixed(1)}年（${d.toLocaleString()}天）`, `${(d / 365.25).toFixed(1)} yrs (${d.toLocaleString()} days)`) : T(`${d}天`, `${d} days`);
const pmNo = m => T(`第${m.no}任`, `No. ${String(m.no).replace(/、/g, ', ').replace(/—/g, '–')}`);
const pmAt = (y1, y2) => PM.filter(p => p.terms.some(([a, b]) => +a.slice(0, 4) <= y2 && (b ? +b.slice(0, 4) : NOW) >= y1));

// 事件（含第二版补充）
const EV = [...EVT.map(e => ({s: e[0], e: e[1], t: e[2], per: e[3], c: e[4], d: e[5], q: e[6] || e[2], en: EN.evt[e[2]] ? {t: EN.evt[e[2]][0], d: EN.evt[e[2]][1]} : null})),
  ...EVT2.map(e => ({s: e[0], e: e[1], t: e[2], per: e[3], c: e[4], d: e[5], q: e[6] || e[2], en: {t: e[7], d: e[8]}, add: 1}))]
  .map((e, i) => ({...e, i})).sort((a, b) => a.s - b.s || a.i - b.i);
const EVI = Object.fromEntries(EV.map(e => [e.i, e]));
const evYear = e => e.e ? span(e.s, e.e) : fy(e.s, e.s < 0 || e.per === 'jomon');
const catN = c => T(c, EN.cats[c]);
const HP = PEOPLE.map((x, i) => { const en = EN.people[x[0]]; return {i, n: x[0], b: x[1], d: x[2], c: x[3], per: x[4], role: x[5], note: x[6], q: x[7] || x[0], en: en ? {n: en[0], role: en[1], note: en[2]} : null}; });
const pcatN = c => T(c, EN.pcats[c]);
const life = h => h.b == null && h.d == null ? T('生卒年不详', 'dates unknown') : `${h.b == null ? '?' : fy(h.b)}—${h.d == null ? (h.b != null && NOW - h.b < 110 ? '' : '?') : fy(h.d)}`;
const LW = LAWS.map((x, i) => { const en = EN.laws[x[1]]; return {i, s: x[0], n: x[1], per: x[2], who: x[3], d: x[4], q: x[5] || x[1], e: x[6] || null, en: en ? {n: en[0], who: en[1], d: en[2]} : null}; }).sort((a, b) => a.s - b.s || a.i - b.i);
const LWI = Object.fromEntries(LW.map(l => [l.i, l]));
const REG = {'中国': 'China', '朝鲜半岛': 'Korea', '世界': 'World'};
const WD = WORLD.map((x, i) => { const en = EN.world[x[2]]; return {i, s: x[0], e: x[1], t: x[2], r: x[3], d: x[4], q: x[5] || x[2], en: en ? {t: en[0], d: en[1], r: REG[x[3]]} : {r: REG[x[3]]}}; });
const PLK = Object.keys(PL);
const plN = k => T(PL[k][0], EN.places[k]?.[0] || PL[k][0]);
const plNow = k => T(PL[k][1], EN.places[k]?.[1] || PL[k][1]);
const plNote = k => T(PL[k][4], EN.places[k]?.[2] ?? PL[k][4]);
const inMap = k => PL[k] && PL[k][2] > 122 && PL[k][2] < 150;
const ST = STORIES.map((s, i) => ({...s, i}));
const cnN = c => T(c[0], EN.china[c[0]] || c[0]);
const krN = c => T(c[0], EN.korea[c[0]] || c[0]);
const prefN = id => PREF[id] ? T(PREF[id][0], EN.pref[id][0]) : '';
const prefOld = id => PREF[id] ? T(PREF[id][1], EN.pref[id][1]) : '';
const circN = c => T(c, EN.circuits[c][0]);

// 名字 → 条目（用于故事与关系图）
const findRef = name => {
  const s = strip(name);
  const r = RL.find(x => x.t === name || strip(x.t) === s); if (r) return ['r', r.i];
  const m = PM.find(x => x.n === s); if (m) return ['m', m.i];
  const h = HP.find(x => x.n === name || strip(x.n) === s); if (h) return ['h', h.i];
  return null;
};
const refName = ([t, i]) => t === 'r' ? rT(RL[i]) : t === 'm' ? L(PM[i], 'n') : strip(L(HP[i], 'n'));

// ===== 链接 =====
const wikiUrl = (q, lang) => `https://${lang}.wikipedia.org/${lang === 'zh' ? 'zh-cn/' : 'wiki/'}Special:Search?search=${enc(q)}&go=Go`;
const baike = q => 'https://baike.baidu.com/item/' + enc(q.replace(/\s*[（(].*?[)）]\s*/g, '').trim());
const ytSearch = q => 'https://www.youtube.com/results?search_query=' + enc(q);
const extA = (u, t) => `<a class="alt" href="${u}" target="_blank" rel="noopener">${esc(t)}</a>`;
// q：中文检索词；qe：英文检索词
const rdBtn = (q, qe) => `<button type="button" class="chip rdbtn" data-rd="${esc(q)}|${esc(qe || '')}">${T('页内阅读：维基百科、图片、视频', 'Read here: Wikipedia, pictures, video')}</button>`;
const links = (q, qe) => {
  const qq = LANG === 'en' ? (qe || q) : q, wl = LANG === 'en' ? 'en' : 'zh';
  return `<div class="links">${rdBtn(q, qe)}</div>
<div class="links">${extA(wikiUrl(qq, wl), T('维基百科（新窗口）', 'Wikipedia (new tab)'))}${LANG === 'zh' ? extA(baike(q), '百度百科') : extA(wikiUrl(q, 'zh'), 'Chinese Wikipedia')}${extA(ytSearch(qe || q), T('YouTube 搜索', 'YouTube search'))}</div>`;
};

// 小标签
const pChip = p => `<button type="button" class="chip" data-p="${p.id}">${esc(L(p, 'n'))}</button>`;
const rChip = r => `<button type="button" class="chip" data-r="${r.i}">${esc(rT(r))}<span class="small"> ${esc(span(r.s, r.e, r.ap))}${r.ap === 1 ? T(' 传说', ' legend') : r.ap === 2 ? T(' 存疑', ' doubtful') : ''}</span></button>`;
const mChip = p => `<button type="button" class="chip" data-m="${p.i}">${esc(L(p, 'n'))}<span class="small"> ${esc(span(p.s, p.e))}</span></button>`;
const eChip = e => `<button type="button" class="chip" data-e="${e.i}">${esc(evYear(e))} ${esc(L(e, 't'))}</button>`;
const hChip = h => `<button type="button" class="chip" data-h="${h.i}">${esc(strip(L(h, 'n')))}</button>`;
const lChip = l => `<button type="button" class="chip" data-l="${l.i}">${esc(fy(l.s))} ${esc(L(l, 'n'))}</button>`;
const wChip = w => `<button type="button" class="chip" data-w="${w.i}">${esc(span(w.s, w.e))} ${esc(L(w, 't'))}</button>`;
const xChip = k => `<button type="button" class="chip" data-x="${esc(k)}">${esc(T(k, (EN.places[k]?.[0] || k).split(' (')[0]))}</button>`;
const sChip = s => `<button type="button" class="chip" data-s="${s.i}">${esc(T(s.t, s.en))}</button>`;
const refChip = ref => ref ? `<button type="button" class="chip" data-${ref[0]}="${ref[1]}">${esc(refName(ref))}</button>` : '';
const nameChip = (zh, en) => { const ref = findRef(zh); return ref ? refChip(ref) : `<button type="button" class="chip" data-rd="${esc(strip(zh))}|${esc(en || '')}">${esc(LANG === 'en' && en ? en : strip(zh))}</button>`; };
const cnAt = (s, e) => CHINA.filter(c => overlap(s, e, c[1], c[2]));
const krAt = (s, e) => KOREA.filter(c => overlap(s, e, c[1], c[2]));
const extChip = (c, nm) => `<a class="chip" style="text-decoration:none;color:var(--ink)" href="${LANG === 'en' ? wikiUrl(nm(c), 'en') : wikiUrl(c[3], 'zh')}" target="_blank" rel="noopener">${esc(nm(c))}<span class="small"> ${esc(span(c[1], c[2]))}</span></a>`;

// ===== 主题与语言 =====
const isDark = () => document.documentElement.classList.contains('dark');
const setTheme = dark => {
  document.documentElement.classList.toggle('dark', dark);
  $('themeBtn').textContent = dark ? T('浅色', 'Light') : T('深色', 'Dark');
  $('themeBtn').setAttribute('aria-pressed', dark);
  try { localStorage.setItem('jp-theme', dark ? 'dark' : 'light'); } catch (e) {}
  if (chart) drawMap(); if (gchart) drawGraph();
};
let dark0 = false; try { dark0 = localStorage.getItem('jp-theme') === 'dark'; } catch (e) {}
$('themeBtn').onclick = () => setTheme(!isDark());
$('langBtn').onclick = () => { LANG = LANG === 'en' ? 'zh' : 'en'; try { localStorage.setItem('jp-lang', LANG); } catch (e) {} renderAll(); };

// ===== 标签 =====
const VIEWS = ['overview', 'timeline', 'periods', 'rulers', 'pms', 'people', 'laws', 'events', 'stories', 'graph', 'map', 'world', 'charts', 'sources'];
let cur = 'overview';
const show = v => {
  if (!VIEWS.includes(v)) v = 'overview'; cur = v;
  for (const x of VIEWS) $('v-' + x).classList.toggle('on', x === v);
  for (const b of $('tabs').children) { const on = b.dataset.v === v; b.setAttribute('aria-selected', on); if (on && b.scrollIntoView) b.scrollIntoView({block: 'nearest', inline: 'nearest'}); }
  if (v === 'timeline') { gw = 0; drawGantt(); }
  if (v === 'world') { pw = 0; drawPar(); }
  if (v === 'map') initMap();
  if (v === 'graph') initGraph();
};
$('tabs').onclick = e => { const b = e.target.closest('button'); if (!b) return; location.hash = b.dataset.v; window.scrollTo({top: 0}); };
addEventListener('hashchange', () => show(location.hash.slice(1)));

// ===== 总览 =====
const drawOverview = () => {
  $('ribbon').innerHTML = MAIN.map(p => { const n = p.id === 'jomon' ? 900 : Math.max(pYears(p), 4);
    return `<button type="button" data-p="${p.id}" style="background:${col(p)};flex:${Math.sqrt(n).toFixed(2)} 1 0" aria-label="${esc(L(p, 'full'))}"><b>${esc(L(p, 'n'))}</b><i>${esc(fy(p.s, p.approx))}</i></button>`; }).join('');
  $('legend').innerHTML = GROUPS.map(g => `<span style="--c:${g.c}">${esc(gName(g))}</span>`).join('');
  const nEmp = RL.filter(r => r.k === 'emp').length, nSho = RL.filter(r => r.k === 'shogun').length;
  $('stats').innerHTML = [[PER.length, T('个时代与时期', 'periods')], [nEmp, T('代天皇', 'emperors')], [nSho, T('位征夷大将军', 'shoguns')], [PM.length, T('位首相', 'prime ministers')], [HP.length, T('位历史人物', 'people')], [EV.length, T('件历史大事', 'events')], [ST.length, T('个历史故事', 'stories')], [ER.length, T('个年号', 'era names')]]
    .map(([a, b]) => `<div class="stat"><b>${a}</b><span>${b}</span></div>`).join('');
  $('groups').innerHTML = GROUPS.map(g => { const ps = PER.filter(p => p.g === g.id);
    const s = Math.min(...ps.map(p => p.s)), e = ps.some(p => p.e == null) ? null : Math.max(...ps.map(p => p.e));
    const ne = EV.filter(x => P[x.per].g === g.id).length, nh = HP.filter(x => P[x.per].g === g.id).length;
    return `<div class="gcard" style="--c:${g.c}"><h4>${esc(gName(g))}</h4><div class="small">${esc(span(s, e, g.id === 'yuanshi'))} · ${T(`${ps.length}个时代/时期 · ${nh}位人物 · ${ne}件大事`, `${ps.length} periods · ${nh} people · ${ne} events`)}</div><div class="chips">${ps.map(pChip).join('')}</div></div>`; }).join('');
};

// ===== 时间轴 =====
const SEG = [[-14000, -1000, .004], [-1000, 250, .06], [250, 600, .25], [600, 1868, .9], [1868, NOW + 1, 3]];
const Y = y => { let p = 0; for (const [a, b, k] of SEG) { if (y <= b) return p + (Math.max(y, a) - a) * k; p += (b - a) * k; } return p; };
const gItems = PER.filter(p => p.g !== 'zhoubian').sort((a, b) => a.s - b.s);
const lane = Object.fromEntries(gItems.map(p => [p.id, p.period || p.id === 'kenmu' ? 1 : 0])), NL = 2;
const side = PER.filter(p => p.g === 'zhoubian');
const TICKS = [-14000, -10000, -5000, -1000, -500, 1, 250, 600, 800, 1000, 1200, 1400, 1600, 1800, 1868, 1912, 1945, 1989, 2019];
let gw = 0, pw = 0, laneBot = {};
const bar = (p, left, width, minH, ln) => { const top = Math.max(Y(p.s), ln != null ? laneBot[ln] ?? -1e9 : -1e9), ht = Math.max(minH, Y(p.e ?? NOW) - top), tiny = ht < 36; if (ln != null) laneBot[ln] = top + ht;
  return `<button type="button" class="bar${p.period ? ' period' : ''}${tiny ? ' tiny' : ''}" data-p="${p.id}" style="top:${top.toFixed(1)}px;height:${ht.toFixed(1)}px;left:${left.toFixed(1)}px;width:${width.toFixed(1)}px;background-color:${col(p)}" aria-label="${esc(L(p, 'full') + ' ' + span(p.s, p.e, p.approx))}"><b>${esc(L(p, 'n'))}</b>${tiny ? '' : esc(span(p.s, p.e, p.approx))}</button>`; };
const ticks = () => TICKS.map(t => `<div class="tick" style="top:${Y(t).toFixed(1)}px"><span>${esc(fy(t))}</span></div>`).join('');
const drawGantt = () => {
  const g = $('gantt'); const W = g.clientWidth; if (!W || W === gw) return; gw = W;
  const ax = 56, sideW = Math.min(110, (W - ax) * .26), lw = (W - ax - sideW - 6) / NL;
  g.style.height = (Y(NOW + 1) + 10) + 'px';
  let h = ticks(); laneBot = {};
  for (const p of gItems) h += bar(p, ax + lane[p.id] * lw, lw - 3, 18, lane[p.id]);
  side.forEach((p, k) => { h += bar(p, W - sideW + k * sideW / 2, sideW / 2 - 3, 18); });
  g.innerHTML = h;
};
const RO = window.ResizeObserver || class { observe() {} };
new RO(() => { if (cur === 'timeline') { gw = 0; drawGantt(); } }).observe($('gantt'));
const drawPar = () => {
  const g = $('pgantt'); const W = g.clientWidth; if (!W || W === pw) return; pw = W;
  const ax = 56, cw = (W - ax) / 3;
  g.style.height = (Y(NOW + 1) + 10) + 'px';
  let h = ticks(); laneBot = {};
  for (const p of MAIN) h += bar(p, ax, cw - 3, 14, 0);
  const ext = (list, k, c, nm) => { let last = -1e9; return list.map(x => { const s = Math.max(x[1], -14000), top = Math.max(Y(s), last), ht = Math.max(14, Y(x[2] ?? NOW) - top); last = top + ht;
    return `<a class="bar${ht < 36 ? ' tiny' : ''}" href="${LANG === 'en' ? wikiUrl(nm(x), 'en') : wikiUrl(x[3], 'zh')}" target="_blank" rel="noopener" style="top:${top.toFixed(1)}px;height:${ht.toFixed(1)}px;left:${(ax + k * cw).toFixed(1)}px;width:${(cw - 3).toFixed(1)}px;background-color:${c};text-decoration:none"><b>${esc(nm(x))}</b>${ht < 36 ? '' : esc(span(x[1], x[2]))}</a>`; }).join(''); };
  h += ext(CHINA, 1, '#8a5a2b', cnN) + ext(KOREA, 2, '#3d6b8c', krN);
  g.innerHTML = h;
};
new RO(() => { if (cur === 'world') { pw = 0; drawPar(); } }).observe($('pgantt'));
const drawCmp = () => {
  $('cmpList').innerHTML = MAIN.map(p => { const ws = WD.filter(w => overlap(p.s, p.e, w.s, w.e ?? w.s));
    return `<div class="pcard" style="--c:${col(p)}"><h4><button type="button" class="chip" data-p="${p.id}">${esc(L(p, 'full'))}</button> <span class="small">${esc(span(p.s, p.e, p.approx))}</span></h4>
<div class="lbl">${T('同期中国', 'China')}</div><div class="chips">${cnAt(p.s, p.e).map(c => extChip(c, cnN)).join('') || '—'}</div>
<div class="lbl">${T('同期朝鲜半岛', 'Korea')}</div><div class="chips">${krAt(p.s, p.e).map(c => extChip(c, krN)).join('') || '—'}</div>
${ws.length ? `<div class="lbl">${T('同期世界与东亚大事', 'World and East Asia')}</div><div class="chips">${ws.map(wChip).join('')}</div>` : ''}</div>`; }).join('');
};

// ===== 时代 =====
const drawPeriods = () => {
  $('perList').innerHTML = GROUPS.map(g => `<div class="ghead" style="--c:${g.c}">${esc(gName(g))}</div><div class="dgrid">${PER.filter(p => p.g === g.id).map(p =>
    `<button type="button" class="dcard" style="--c:${col(p)}" data-p="${p.id}"><h4>${esc(L(p, 'full'))}${LANG === 'zh' ? `<span class="en">${esc(p.en.full)}</span>` : ''}</h4><div class="yr">${esc(span(p.s, p.e, p.approx))} · ${p.approx ? T('约', 'c. ') : ''}${nY(pYears(p))}</div><div class="meta">${esc(p.ja)}<br>${T('中心：', 'Centre: ')}${esc(L(p, 'cap'))}</div></button>`).join('')}</div>`).join('');
};

// ===== 天皇·将军 =====
const KORDER = ['emp', 'north', 'shikken', 'shogun', 'tenka'];
let rkind = 'emp';
const drawKinds = () => { $('rkinds').innerHTML = KORDER.map(k => `<button type="button" class="chip${k === rkind ? ' sel' : ''}" data-kind="${k}" aria-pressed="${k === rkind}">${esc(KN(k))}（${RL.filter(r => r.k === k).length}）</button>`).join(''); };
const rRow = r => { const p = P[r.per], eras = erasFor(r);
  return `<button type="button" class="row" style="--c:${col(p)}" data-r="${r.i}"><span><span class="t">${esc(LANG === 'en' ? '' : (r.k === 'emp' || r.k === 'north' || r.k === 'shikken' || r.k === 'shogun' ? `第${r.no}代 ` : ''))}${esc(rT(r))}</span>${legTag(r)}<span class="s">${esc(L(r, 'n'))}${eras.length ? ' · ' + esc(eras.slice(0, 4).map(eraN).join(LANG === 'en' ? ', ' : '、')) + (eras.length > 4 ? '…' : '') : ''}</span></span><span class="y"><b>${esc(span(r.s, r.e, r.ap))}</b>${esc(reignTxt(r))}</span></button>`; };
const drawRulers = () => {
  const q = $('rq').value.trim().toLowerCase(), so = $('rs').value;
  let list = RL.filter(r => r.k === rkind && (!q || [r.t, r.n, r.note, r.en?.t, r.en?.n, r.en?.note, erasFor(r).map(e => e.n + ' ' + e.r).join(' ')].join(' ').toLowerCase().includes(q)));
  $('rcount').textContent = T(`共 ${list.length} 位`, `${list.length} listed`);
  if (so === 'l') { list = list.filter(r => r.ap !== 1).sort((a, b) => reign(b) - reign(a)); $('rulerList').innerHTML = `<div class="rlist">${list.map(rRow).join('')}</div>`; return; }
  const LEGH = {leg1: T('传说中的天皇（第1—9代，年份为《日本书纪》纪年）', 'Legendary emperors (nos. 1–9; Nihon Shoki dates)'), leg2: T('年代存疑的天皇（第10—25代）', 'Emperors with doubtful dates (nos. 10–25)')};
  let h = '', c = '';
  for (const r of list) { const key = r.k === 'shogun' ? r.bk : r.ap ? 'leg' + r.ap : r.per; if (key !== c) { if (c) h += '</div>'; c = key; const p = P[r.per]; h += `<div class="ghead" style="--c:${r.ap ? G.yuanshi.c : col(p)}">${esc(r.k === 'shogun' ? bkName(r) : LEGH[key] || L(p, 'full'))}</div><div class="rlist">`; } h += rRow(r); }
  if (c) h += '</div>';
  $('rulerList').innerHTML = h || `<p class="small">${T('没有找到匹配的人物。', 'No matches.')}</p>`;
};
$('rkinds').onclick = e => { const b = e.target.closest('[data-kind]'); if (!b) return; rkind = b.dataset.kind; drawKinds(); drawRulers(); };
$('rq').addEventListener('input', drawRulers); $('rs').addEventListener('input', drawRulers);
const drawEras = () => { const q = $('eraq').value.trim().toLowerCase();
  $('eraTable').tBodies[0].innerHTML = ER.filter(e => !q || (e.n + ' ' + e.r).toLowerCase().includes(q)).map(e => { const em = empAt(e.s, e.c);
    return `<tr><td class="name"><button type="button" ${em[0] ? `data-r="${em[0].i}"` : ''}>${esc(e.n)}<span class="small"> ${esc(e.r)}</span></button></td><td>${e.s}</td><td>${e.e == null ? NOW - e.s + T('（至今）', ' (current)') : Math.max(e.e - e.s, 0) || T('不足1', '<1')}</td><td>${e.c === 'N' ? T('北朝', 'North') : e.c === 'S' ? T('南朝', 'South') : ''}</td><td>${em.map(r => esc(rT(r))).join(T('、', ', '))}</td></tr>`; }).join(''); };
$('eraq').addEventListener('input', drawEras);

// ===== 首相 =====
const pmRow = p => `<button type="button" class="row" style="--c:${p.post ? G.xiandai.c : G.jindai.c}" data-m="${p.i}"><span><span class="t">${esc(L(p, 'n'))}${LANG === 'zh' && p.en ? `<span class="en">${esc(p.en.n)}</span>` : ''}</span><span class="s">${esc(pmNo(p))} · ${esc(L(p, 'party'))}</span></span><span class="y"><b>${esc(span(p.s, p.e))}</b>${esc(daysTxt(p.days))}</span></button>`;
const drawPMs = () => { const q = $('pq').value.trim().toLowerCase(), f = $('pf').value, so = $('ps').value;
  let list = PM.filter(p => (!f || (f === 'post') === p.post) && (!q || [p.n, p.party, p.note, p.en?.n, p.en?.party, p.en?.note].join(' ').toLowerCase().includes(q)));
  if (so === 'l') list = list.slice().sort((a, b) => b.days - a.days);
  $('pcount').textContent = T(`共 ${list.length} 位`, `${list.length} listed`);
  $('pmList').innerHTML = list.map(pmRow).join('') || `<p class="small">${T('没有找到匹配的首相。', 'No matches.')}</p>`; };
for (const id of ['pq', 'pf', 'ps']) $(id).addEventListener('input', drawPMs);

// ===== 人物 =====
let hcat = '';
const drawHC = () => {
  const v = $('hp').value;
  $('hp').innerHTML = `<option value="">${T('全部时代', 'All periods')}</option>` + PER.map(p => `<option value="${p.id}">${esc(L(p, 'full'))}</option>`).join(''); $('hp').value = v;
  $('hcats').innerHTML = ['', ...PCATS].map(c => `<button type="button" class="chip${c === hcat ? ' sel' : ''}" data-hc="${c}" aria-pressed="${c === hcat}">${c ? esc(pcatN(c)) : T('全部类别', 'All')}</button>`).join(''); };
const hRow = h => `<button type="button" class="row" style="--c:${col(P[h.per])}" data-h="${h.i}"><span><span class="t">${esc(L(h, 'n'))}${LANG === 'zh' && h.en ? `<span class="en">${esc(h.en.n)}</span>` : ''}</span><span class="s">${esc(L(h, 'role'))} · ${esc(L(P[h.per], 'n'))}</span></span><span class="y"><b>${esc(life(h))}</b>${esc(pcatN(h.c))}</span></button>`;
const drawPeople = () => { const q = $('hq').value.trim().toLowerCase(), p = $('hp').value;
  const list = HP.filter(h => (!hcat || h.c === hcat) && (!p || h.per === p) && (!q || [h.n, h.role, h.note, h.en?.n, h.en?.role, h.en?.note].join(' ').toLowerCase().includes(q)));
  $('hcount').textContent = T(`共 ${list.length} 位`, `${list.length} people`);
  $('peopleList').innerHTML = list.map(hRow).join('') || `<p class="small">${T('没有找到匹配的人物。', 'No matches.')}</p>`; };
$('hcats').onclick = e => { const b = e.target.closest('[data-hc]'); if (!b) return; hcat = b.dataset.hc; drawHC(); drawPeople(); };
$('hq').addEventListener('input', drawPeople); $('hp').addEventListener('input', drawPeople);

// ===== 法令 =====
const lCard = l => `<button type="button" class="ev" style="--c:${col(P[l.per])}" data-l="${l.i}"><div class="yr">${esc(l.e ? span(l.s, l.e) : fy(l.s))}<span class="tag">${esc(L(P[l.per], 'n'))}</span></div><div class="tt">${esc(L(l, 'n'))}${LANG === 'zh' && l.en ? `<span class="en">${esc(l.en.n)}</span>` : ''}</div><div class="ds">${esc(L(l, 'who'))}${T('：', ': ')}${esc(L(l, 'd'))}</div></button>`;
const drawLaws = () => { const q = $('lq').value.trim().toLowerCase(); const list = LW.filter(l => !q || [l.n, l.who, l.d, l.en?.n, l.en?.who, l.en?.d].join(' ').toLowerCase().includes(q));
  $('lcount').textContent = T(`共 ${list.length} 项`, `${list.length} items`); $('lawList').innerHTML = list.map(lCard).join('') || `<p class="small">${T('没有找到匹配的法令。', 'No matches.')}</p>`; };
$('lq').addEventListener('input', drawLaws);

// ===== 大事 =====
let ecat = '';
const drawCats = () => {
  const g0 = $('eg').value;
  $('eg').innerHTML = `<option value="">${T('全部阶段', 'All stages')}</option>` + GROUPS.map(g => `<option value="${g.id}">${esc(gName(g))}</option>`).join(''); $('eg').value = g0;
  $('ecats').innerHTML = ['', ...CATS].map(c => `<button type="button" class="chip${c === ecat ? ' sel' : ''}" data-c="${c}" aria-pressed="${c === ecat}">${c ? esc(catN(c)) : T('全部类别', 'All')}</button>`).join(''); };
const evCard = e => { const p = P[e.per];
  return `<button type="button" class="ev" style="--c:${col(p)}" data-e="${e.i}"><div class="yr">${esc(evYear(e))}<span class="tag">${esc(L(p, 'n'))}</span><span class="tag">${esc(catN(e.c))}</span></div><div class="tt">${esc(L(e, 't'))}${LANG === 'zh' && e.en ? `<span class="en">${esc(e.en.t)}</span>` : ''}</div><div class="ds">${esc(L(e, 'd'))}</div></button>`; };
const drawEvents = () => { const q = $('eq').value.trim().toLowerCase(), g = $('eg').value;
  const list = EV.filter(e => (!ecat || e.c === ecat) && (!g || P[e.per].g === g) && (!q || [e.t, e.d, e.en?.t, e.en?.d, P[e.per].n].join(' ').toLowerCase().includes(q)));
  $('ecount').textContent = T(`共 ${list.length} 件`, `${list.length} events`);
  $('evList').innerHTML = list.map(evCard).join('') || `<p class="small">${T('没有找到匹配的事件。', 'No matches.')}</p>`; };
$('ecats').onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; ecat = b.dataset.c; drawCats(); drawEvents(); };
$('eq').addEventListener('input', drawEvents); $('eg').addEventListener('input', drawEvents);

// ===== 故事 =====
const drawStories = () => {
  $('storyList').innerHTML = ST.map(s => { const p = P[s.per];
    return `<button type="button" class="story" style="--c:${col(p)}" data-s="${s.i}"><h4>${esc(T(s.t, s.en))}</h4><div class="small">${esc(L(p, 'full'))}${LANG === 'zh' ? ' · ' + esc(s.en) : ''}</div><p>${esc(T(s.zh, s.ten))}</p></button>`; }).join('');
};

// ===== 关系图 =====
let gsel = GRAPHS[0].id;
const GCOL = ['#bc002d', '#2b5d9c', '#2f6f6a', '#b7791f', '#6b4c9a', '#a8336a', '#44403c', '#4a7a2c', '#c25b1f'];
const LCOL = {k: '#b7791f', a: '#2f7d4f', e: '#bc002d', t: '#2b5d9c'};
const LTYP = {k: ['亲属', 'Family'], a: ['同盟、主从', 'Alliance / service'], e: ['敌对、对立', 'Rivalry / conflict'], t: ['师生、侍奉等', 'Teacher / service / other']};
const drawGraph = () => {
  for (const b of $('graphs').children) { const on = b.dataset.g === gsel; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on); }
  const g = GRAPHS.find(x => x.id === gsel), dk = isDark();
  const groups = [...new Set(g.n.map(n => n[2]))];
  const deg = {}; g.l.forEach(l => { deg[l[0]] = (deg[l[0]] || 0) + 1; deg[l[1]] = (deg[l[1]] || 0) + 1; });
  const ENN = Object.fromEntries(g.n.map(n => [n[0], n[1]]));
  const nm = Object.fromEntries(g.n.map(n => [n[0], LANG === 'en' ? n[1] : strip(n[0])]));
  $('graphNote').innerHTML = `${esc(T(g.d, g.den))} <button type="button" class="chip" data-p="${g.per}">${esc(L(P[g.per], 'full'))}</button>`;
  $('glegend').innerHTML = Object.entries(LTYP).map(([k, v]) => `<span style="--c:${LCOL[k]}">${esc(T(...v))}</span>`).join('');
  $('gtable').tBodies[0].innerHTML = g.l.map(l => `<tr><td>${nameChip(l[0], ENN[l[0]])}</td><td style="color:${LCOL[l[4]]};font-weight:600">${esc(T(l[2], l[3]))}</td><td>${nameChip(l[1], ENN[l[1]])}</td></tr>`).join('');
  if (!gchart) return;
  const ink = dk ? '#f1ece3' : '#1c1a17', bg = dk ? '#16140f' : '#ffffff';
  gchart.setOption({
    animation: true,
    tooltip: {confine: true, formatter: x => x.dataType === 'edge' ? `${esc(nm[x.data.source])} — ${esc(nm[x.data.target])}<br>${esc(x.data.lab)}` : `${esc(x.data.label0)}<br><span style="opacity:.7">${esc(x.data.grp)}</span>`},
    legend: {data: groups, top: 4, textStyle: {color: ink, fontSize: 12}, itemWidth: 12, itemHeight: 12},
    series: [{type: 'graph', layout: 'force', roam: groam, draggable: true, top: 44, bottom: 10, left: 10, right: 10,
      categories: groups.map((c, i) => ({name: c, itemStyle: {color: GCOL[i % GCOL.length]}})),
      force: {repulsion: 280, edgeLength: [70, 150], gravity: .08},
      label: {show: true, position: 'bottom', fontSize: 12, color: ink, textBorderColor: bg, textBorderWidth: 3, formatter: x => x.data.label0},
      edgeLabel: {show: true, fontSize: 10, color: ink, textBorderColor: bg, textBorderWidth: 2, formatter: x => x.data.lab},
      lineStyle: {width: 1.6, opacity: .85, curveness: .12},
      emphasis: {focus: 'adjacency', lineStyle: {width: 3}},
      data: g.n.map(n => ({name: n[0], label0: nm[n[0]], grp: n[2], category: groups.indexOf(n[2]), symbolSize: 18 + Math.min(deg[n[0]] || 0, 6) * 4, en: n[1]})),
      links: g.l.map(l => ({source: l[0], target: l[1], lab: T(l[2], l[3]), lineStyle: {color: LCOL[l[4]]}}))}]
  }, true);
};
const initGraph = () => {
  drawGraph();
  if (!window.echarts) { $('graph').innerHTML = `<p class="small">${T('图表组件没有加载成功，可看下面的关系列表。', 'The chart did not load; see the list below.')}</p>`; return; }
  if (!gchart) {
    gchart = echarts.init($('graph'), null, {renderer: 'svg'});
    gchart.on('click', x => { if (x.dataType !== 'node') return; const ref = findRef(x.data.name); if (ref) open(ref[0], ref[1]); else open('k', strip(x.data.name) + '|' + (x.data.en || '')); });
    new RO(() => gchart && gchart.resize()).observe($('graph'));
  }
  drawGraph(); gchart.resize();
};
$('graphs').onclick = e => { const b = e.target.closest('[data-g]'); if (!b) return; gsel = b.dataset.g; drawGraph(); };
$('groamBtn').onclick = () => { groam = !groam; $('groamBtn').setAttribute('aria-pressed', groam); $('groamBtn').classList.toggle('sel', groam); applyUI(); drawGraph(); };
const drawGraphChips = () => { $('graphs').innerHTML = GRAPHS.map(g => `<button type="button" class="chip" data-g="${g.id}">${esc(T(g.t, g.en))}</button>`).join(''); };

// ===== 地图 =====
const MSTAT = {core: ['#bc002d', ['政治中心', 'Centre of power']], ctrl: ['#f0a8a8', ['统治或文化覆盖区', 'Ruled or culturally covered']], edge: ['#f6dcae', ['势力边缘、相关文化', 'Frontier or related culture']], out: ['#e6e3dd', ['不在其内', 'Outside']]};
const MSTAT_D = {core: '#e4574b', ctrl: '#7a3a3a', edge: '#6b5a33', out: '#2f2b25'};
let mapEra = 'heian';
const stat = (p, id) => p.mp.core.includes(id) ? 'core' : p.mp.edge.includes(id) ? 'edge' : p.mp.ctrl.includes(id) ? 'ctrl' : 'out';
const drawMapChips = () => { $('mapEras').innerHTML = [...MAIN, ...side].map(p => `<button type="button" class="chip" data-me="${p.id}">${esc(L(p, 'n'))}</button>`).join('') + `<button type="button" class="chip" data-me="circuit">${T('五畿七道（旧国名）', 'Circuits (old provinces)')}</button>`; };
const drawMap = () => {
  for (const b of $('mapEras').children) { const on = b.dataset.me === mapEra; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on); }
  const dk = isDark();
  let data, places = [], legend;
  if (mapEra === 'circuit') {
    data = JAPAN_GEO.features.map(f => { const id = f.properties.id, c = PREF[id][2]; return {name: String(id), value: id, itemStyle: {areaColor: CIRCUITS[c][0]}}; });
    legend = Object.entries(CIRCUITS).map(([k, v]) => `<span style="--c:${v[0]}">${esc(circN(k))}</span>`).join('');
    $('mapNote').textContent = T('古代律令制把全国分为“五畿七道”。颜色按今日各都道府县主要所属的道着色；兵库、京都、三重等县跨越两个道，以主要部分为准。表格里列出每个县对应的全部旧国名。', 'The ritsuryō state divided Japan into the Five Home Provinces and Seven Circuits. Each prefecture is coloured by its main circuit; Hyōgo, Kyoto and Mie span two. The table lists every old province.');
    $('mapPlTitle').textContent = T('五畿七道说明', 'The circuits');
    $('mapPlaces').innerHTML = Object.entries(CIRCUITS).map(([k, v]) => `<div class="row" style="--c:${v[0]}"><span><span class="t">${esc(circN(k))}</span><span class="s" style="white-space:normal">${esc(T(v[1], EN.circuits[k][1]))}</span></span><span class="y"></span></div>`).join('');
  } else {
    const p = P[mapEra];
    data = JAPAN_GEO.features.map(f => { const id = f.properties.id, s = stat(p, id); return {name: String(id), value: id, itemStyle: {areaColor: dk ? MSTAT_D[s] : MSTAT[s][0]}}; });
    legend = Object.entries(MSTAT).map(([k, v]) => `<span style="--c:${dk ? MSTAT_D[k] : v[0]}">${esc(T(...v[1]))}</span>`).join('');
    $('mapNote').innerHTML = `<b>${esc(L(p, 'full'))}</b>（${esc(span(p.s, p.e, p.approx))}）${T('：', ': ')}${esc(LANG === 'en' ? (p.en.note || 'Centre: ' + p.en.cap) : (p.mp.note || '政治中心：' + p.cap))}`;
    places = (p.pl || []).filter(inMap);
    $('mapPlTitle').textContent = T(`${p.full}的重要地点`, `Key places of the ${p.en.full}`);
    $('mapPlaces').innerHTML = places.map(k => `<button type="button" class="row" style="--c:${col(p)}" data-x="${esc(k)}"><span><span class="t">${esc(plN(k))}</span><span class="s">${T('今：', 'Today: ')}${esc(plNow(k))}</span></span><span class="y"></span></button>`).join('') || `<p class="small">${T('这个时代没有单独标注的地点。', 'No places marked for this period.')}</p>`;
  }
  $('mlegend').innerHTML = legend;
  if (!chart) return;
  const ink = dk ? '#f1ece3' : '#1c1a17', line = dk ? '#16140f' : '#ffffff';
  chart.setOption({
    animation: false,
    tooltip: {trigger: 'item', confine: true, formatter: x => x.seriesType === 'scatter' ? `${esc(x.data.full)}<br>${T('今：', 'Today: ')}${esc(x.data.now)}` : `${esc(prefN(x.value))}<br>${T('旧国：', 'Old: ')}${esc(prefOld(x.value))}`},
    geo: {map: 'japan', roam, zoom: 1, layoutCenter: ['50%', '50%'], layoutSize: '100%', aspectScale: .82, scaleLimit: {min: 1, max: 8},
      itemStyle: {borderColor: line, borderWidth: .8}, emphasis: {itemStyle: {areaColor: '#b7791f'}, label: {show: false}}, label: {show: false}},
    series: [
      {type: 'map', geoIndex: 0, data},
      {type: 'scatter', coordinateSystem: 'geo', symbolSize: 9, itemStyle: {color: dk ? '#ffd27a' : '#1c1a17', borderColor: line, borderWidth: 1.5}, zlevel: 2,
        label: {show: true, formatter: x => x.data.short, position: 'right', fontSize: 11, color: ink, textBorderColor: line, textBorderWidth: 3},
        data: places.map(k => ({value: [PL[k][2], PL[k][3]], short: T(k, (EN.places[k]?.[0] || k).split(' (')[0]), full: plN(k), now: plNow(k), key: k}))}
    ]
  }, true);
};
const initMap = () => {
  if (!window.echarts || !window.JAPAN_GEO) { $('mapNote').textContent = T('地图组件没有加载成功。', 'The map did not load.'); return; }
  if (!chart) {
    JAPAN_GEO.features.forEach(f => { f.properties.name = String(f.properties.id); });
    echarts.registerMap('japan', JAPAN_GEO);
    chart = echarts.init($('map'), null, {renderer: 'svg'});
    chart.on('click', x => {
      if (x.seriesType === 'scatter') { open('x', x.data.key); return; }
      const id = +x.name; if (!PREF[id]) return;
      let s = '';
      if (mapEra !== 'circuit') { const p = P[mapEra]; s = `<br>${esc(L(p, 'full'))}${T('：', ': ')}${esc(T(...MSTAT[stat(p, id)][1]))}`; }
      $('prefInfo').innerHTML = `<b>${esc(prefN(id))}</b>　${T('旧国名：', 'Old provinces: ')}${esc(prefOld(id))}<br>${T('所属：', 'Circuit: ')}${esc(circN(PREF[id][2]))}${s}`;
    });
    new RO(() => chart && chart.resize()).observe($('map'));
  }
  drawMap(); chart.resize();
};
$('mapEras').onclick = e => { const b = e.target.closest('[data-me]'); if (!b) return; mapEra = b.dataset.me; drawMap(); };
$('roamBtn').onclick = () => { roam = !roam; $('roamBtn').setAttribute('aria-pressed', roam); $('roamBtn').classList.toggle('sel', roam); applyUI(); drawMap(); };
$('resetBtn').onclick = () => drawMap();
const drawTables = () => {
  $('plTable').tBodies[0].innerHTML = PLK.map(k => `<tr><td class="name"><button type="button" data-x="${esc(k)}">${esc(plN(k))}</button></td><td>${esc(plNow(k))}</td><td>${esc(plNote(k))}</td></tr>`).join('');
  $('prefTable').tBodies[0].innerHTML = Object.keys(PREF).map(id => `<tr><td><b>${esc(prefN(id))}</b></td><td>${esc(prefOld(id))}</td><td>${esc(circN(PREF[id][2]))}</td></tr>`).join('');
};

// ===== 图表 =====
const bars = (el, rows, max) => { max = max || Math.max(...rows.map(r => r.v));
  $(el).innerHTML = rows.map(r => `<button type="button" class="brow" style="--c:${r.c}" ${r.a || ''}><span class="lb">${esc(r.l)}</span><span class="tr"><span class="fl" style="display:block;width:${Math.min(100, Math.max(1.5, r.v / max * 100)).toFixed(1)}%"></span></span><span class="v">${esc(r.t ?? r.v)}</span></button>`).join(''); };
const drawCharts = () => {
  bars('c1', MAIN.map(p => ({l: L(p, 'n'), v: pYears(p), t: (p.approx ? T('约', '~') : '') + pYears(p).toLocaleString(), c: col(p), a: `data-p="${p.id}"`})), 700);
  const topE = RL.filter(r => r.k === 'emp' && !r.ap && r.no > 25).sort((a, b) => reign(b) - reign(a)).slice(0, 15);
  bars('c2', topE.map(r => ({l: rT(r), v: reign(r), c: col(P[r.per]), a: `data-r="${r.i}"`})));
  bars('c3', PM.slice().sort((a, b) => b.days - a.days).slice(0, 15).map(p => ({l: L(p, 'n'), v: p.days, t: (p.days / 365.25).toFixed(1), c: p.post ? G.xiandai.c : G.jindai.c, a: `data-m="${p.i}"`})));
  bars('c4', RL.filter(r => r.k === 'shogun').map(r => ({l: rT(r), v: Math.max(reign(r), .5), t: reign(r), c: col(P[r.per]), a: `data-r="${r.i}"`})));
  bars('c5', MAIN.map(p => ({p, n: ER.filter(e => perOf(e.s).id === p.id).length})).filter(x => x.n).map(({p, n}) => ({l: L(p, 'n'), v: n, c: col(p), a: `data-p="${p.id}"`})));
  bars('c6', GROUPS.map(g => ({l: gName(g).replace(/\s*[（(].*[)）]/, ''), v: EV.filter(e => P[e.per].g === g.id).length, c: g.c})));
  const CC = ['#bc002d', '#44403c', '#2f6f6a', '#a8336a', '#b7791f', '#2b5d9c', '#6b4c9a'];
  bars('c7', CATS.map((c, i) => ({l: catN(c), v: EV.filter(e => e.c === c).length, c: CC[i]})));
  bars('c8', PCATS.map((c, i) => ({l: pcatN(c), v: HP.filter(h => h.c === c).length, c: CC[i]})));
  $('ptable').tBodies[0].innerHTML = PER.map(p => { const ne = RL.filter(r => r.k === 'emp' && overlap(p.s, p.e, r.s, r.e) && r.s >= p.s - 1).length, ns = RL.filter(r => r.k === 'shogun' && r.s >= p.s && r.s < (p.e ?? NOW + 1)).length;
    return `<tr><td class="name"><button type="button" data-p="${p.id}">${esc(L(p, 'full'))}</button></td><td>${esc(span(p.s, p.e, p.approx))}</td><td>${p.approx ? T('约', 'c. ') : ''}${nY(pYears(p))}</td><td>${esc(L(p, 'cap'))}</td><td>${esc(L(p, 'f'))}</td><td>${esc(L(p, 'l'))}</td><td>${['jomon', 'yayoi', 'ryukyu', 'ezo'].includes(p.id) ? '—' : ne}</td><td>${ns || '—'}</td></tr>`; }).join('');
};

// ===== 资料 =====
const SRC = [
  ['宫内厅：历代天皇', 'Imperial Household Agency: history of the emperors', 'https://www.kunaicho.go.jp/about/history/history.html'],
  ['首相官邸：历代内阁', 'Prime Minister\'s Office: past cabinets', 'https://www.kantei.go.jp/jp/rekidainaikaku/index.html'],
  ['英文维基百科：日本天皇列表（核对代数与在位年份）', 'Wikipedia: List of emperors of Japan (numbers and reigns checked)', 'https://en.wikipedia.org/wiki/List_of_emperors_of_Japan'],
  ['英文维基百科：日本年号（核对起始年）', 'Wikipedia: Japanese era name (start years checked)', 'https://en.wikipedia.org/wiki/Japanese_era_name'],
  ['英文维基百科：将军列表（核对在任年份）', 'Wikipedia: List of shoguns (dates checked)', 'https://en.wikipedia.org/wiki/List_of_shoguns'],
  ['英文维基百科：日本首相列表（核对任期）', 'Wikipedia: List of prime ministers of Japan (terms checked)', 'https://en.wikipedia.org/wiki/List_of_prime_ministers_of_Japan'],
  ['nippon.com：平成以来历任首相在任天数', 'nippon.com: days in office of prime ministers since 2000', 'https://www.nippon.com/en/japan-data/h02213'],
  ['nippon.com：2026年众议院选举结果', 'nippon.com: 2026 lower house election results', 'https://www.nippon.com/en/japan-data/h02703/a-landslide-for-takaichi%E2%80%99s-ldp-house-of-representatives-election-results.html'],
  ['世界历史百科：日本', 'World History Encyclopedia: Japan', 'https://www.worldhistory.org/japan/'],
  ['国立历史民俗博物馆', 'National Museum of Japanese History', 'https://www.rekihaku.ac.jp/'],
  ['东京国立博物馆', 'Tokyo National Museum', 'https://www.tnm.jp/'],
  ['国立国会图书馆：近代日本人的肖像', 'National Diet Library: Portraits of Modern Japanese', 'https://www.ndl.go.jp/portrait/'],
  ['地图底图：国土地理院“地球地图日本”（经 dataofjapan/land 转换）', 'Base map: GSI Global Map Japan (via dataofjapan/land)', 'https://github.com/dataofjapan/land']
];
const SHI = ['古事記', '日本書紀', '続日本紀', '日本後紀', '万葉集', '源氏物語', '吾妻鏡', '平家物語', '太平記', '魏志倭人伝'];
const drawSources = () => {
  const n = k => RL.filter(r => r.k === k).length;
  const rows = [[T('时代与时期', 'Periods'), PER.length, T('绳文至令和，以及重叠时期和琉球王国、虾夷地', 'Jōmon to Reiwa, plus overlapping periods, Ryūkyū and Ezo')],
    [T('天皇', 'Emperors'), `${n('emp')} + ${n('north')}`, T('宫内厅谱系第1—126代全部收录；北朝五代另列', 'All 126 in the Imperial Household list; five Northern Court emperors listed separately')],
    [T('镰仓执权', 'Kamakura regents'), n('shikken'), T('北条时政至北条（赤桥）守时', 'Hōjō Tokimasa to Hōjō (Akahashi) Moritoki')],
    [T('征夷大将军', 'Shoguns'), n('shogun'), T('镰仓9位、室町15位、江户15位', '9 Kamakura, 15 Muromachi, 15 Edo')],
    [T('内阁总理大臣', 'Prime ministers'), PM.length, T('1885年至今全部收录（不含临时代理）', 'All since 1885 (acting PMs not listed)')],
    [T('年号', 'Era names'), ER.length, T('大化至令和，含南北两朝年号', 'Taika to Reiwa, both courts')],
    [T('历史人物', 'People'), HP.length, T('七类', 'Seven categories')],
    [T('法令与改革', 'Laws and reforms'), LW.length, ''],
    [T('历史大事', 'Events'), EV.length, T(`其中第二版新增${EVT2.length}件`, `${EVT2.length} added in version 2`)],
    [T('历史故事', 'Stories'), ST.length, T('中英文', 'Chinese and English')],
    [T('人物关系图', 'Relationship maps'), GRAPHS.length, ''],
    [T('讲解视频', 'Videos'), VIDEOS.length, T('已核对存在的 YouTube 视频（英文）', 'YouTube videos checked to exist')],
    [T('同期中国与世界大事', 'China & world events'), WD.length, ''],
    [T('古今地名', 'Places'), PLK.length, '']];
  $('srcBody').innerHTML = `
<h3>${T('本页收录范围', 'What this page covers')}</h3>
<div class="scroll"><table><thead><tr><th>${T('内容', 'Content')}</th><th>${T('数量', 'Count')}</th><th>${T('说明', 'Note')}</th></tr></thead><tbody>${rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table></div>
<div class="note">${T('页内阅读维基百科、图片和视频需要用普通网址打开本页（例如 GitHub Pages）；在 Claude 的页面框里会被拦截，那时请点“新窗口”链接。',
  'Reading Wikipedia, pictures and videos inside the page works when the page is opened from a normal web address (such as GitHub Pages); inside Claude they are blocked, so use the "new tab" links there.')}</div>
<div class="note">${T('较简略或未经逐条核实的部分：第1—25代天皇的年份来自《日本书纪》的推算，不是史实；古坟时代以前的年代多为约数；个别年份因“称制”或农历换算与其他资料可能相差一年；古代人物的生卒年多为推定；地图上的统治范围是按都道府县粗略划分的示意，没有画出朝鲜、台湾等日本曾经殖民统治的地区；故事中的对话和细节有不少来自后世的传说或文学作品；英文版由 Claude 翻译；琉球国王、阿伊努首领、摄政关白没有单独列表。',
  'Thin or unverified: dates for emperors 1–25 are Nihon Shoki reckonings, not history; dates before the Kofun period are approximate; a few years may differ by one from other sources because of regency rule or lunar-calendar conversion; birth years of early figures are estimates; the map\'s ruled areas are a rough sketch by prefecture and leave out Japan\'s former colonies such as Korea and Taiwan; many speeches and details in the stories come from later legend or literature; the English text was translated by Claude; Ryūkyū kings, Ainu leaders and the Fujiwara regents have no separate lists.')}</div>
<h3>${T('年代说明', 'Dates')}</h3>
<ul>${(LANG === 'en' ? ['Years are given in the Western calendar; events late in a lunar year can fall in the next Western year, so sources may differ by one year.', 'Emperors\' reigns were checked against Wikipedia\'s list of emperors; era start years against its list of era names; prime ministers\' terms against Wikipedia, the Prime Minister\'s Office and nippon.com (checked December 2026).', 'Yayoi is dated from the traditional 300 BC, with the newer radiocarbon dates noted in the events.', 'The Kamakura period is dated from 1185, with Yoritomo\'s appointment as shogun in 1192 listed too.', 'Prime ministers are numbered as the Prime Minister\'s Office counts cabinets; Takaichi Sanae is the 104th and 105th.']
  : ['本页以公历年份记录。古代以农历纪年，岁末事件换算成公历可能跨到下一年，不同资料因此可能相差一年。', '天皇在位年份核对了英文维基百科“日本天皇列表”；年号起始年核对了“日本年号”列表；首相任期核对了维基百科、首相官邸和 nippon.com（2026年12月查阅）。', '弥生时代采用传统的“公元前300年说”，碳十四测年的新说法在大事中另行说明。', '镰仓时代从1185年算起，同时列出1192年源赖朝任征夷大将军。', '首相届次按首相官邸的计数，例如高市早苗为第104任和第105任。']).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
<h3>${T('资料链接（点开阅读原文）', 'Sources (open to read)')}</h3>
<ul class="srcs">${SRC.map(([a, b, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${esc(T(a, b))}</a></li>`).join('')}</ul>
<h3>${T('讲解视频', 'Videos')}</h3>
${vidCards(VIDEOS)}
<h3>${T('古代典籍（日文维基文库检索）', 'Classical texts (Japanese Wikisource)')}</h3>
<div class="chips">${SHI.map(s => `<a class="chip" style="text-decoration:none;color:var(--ink)" href="https://ja.wikisource.org/w/index.php?search=${enc(s)}&go=Go" target="_blank" rel="noopener">${esc(s)}</a>`).join('')}</div>`;
};

// ===== 视频 =====
const vidsFor = per => VIDEOS.filter(v => v[3].includes(per));
const vidCards = vs => vs.length ? `<div class="vids">${vs.map(v => `<button type="button" class="vid" data-yt="${v[0]}"><div class="ph" style="${EMBED ? `background-image:url(https://i.ytimg.com/vi/${v[0]}/hqdefault.jpg)` : ''}">${T('▶ 播放', '▶ Play')}</div><div class="vt">${esc(v[1])}<span>${esc(v[2])}</span></div></button>`).join('')}</div>` : '';
const playVid = (btn, id) => {
  if (!EMBED) { window.open('https://www.youtube.com/watch?v=' + id, '_blank', 'noopener'); return; }
  const f = document.createElement('iframe');
  f.className = 'frame'; f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
  f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.title = 'YouTube';
  btn.replaceWith(f);
};

// ===== 页内阅读（维基百科 + 维基共享资源图片 + 视频） =====
const readerHTML = (q, qe, per) => {
  const wl = LANG === 'en' ? 'en' : 'zh', qq = wl === 'en' ? (qe || q) : q;
  const vs = per && P[per] ? vidsFor(per) : [];
  return `<div class="reader" id="rdr"><h2>${esc(qq)}</h2><p class="small" id="rdStatus">${EMBED ? T('正在从维基百科载入……', 'Loading from Wikipedia…') : T('在 Claude 的页面框里不能载入外部网站。请用 GitHub Pages 的网址打开本页，或点下面的链接在新窗口阅读。', 'External sites cannot load inside Claude. Open this page from its GitHub Pages address, or use the links below.')}</p>
<div id="rdWiki"></div>
${EMBED ? `<h3>${T('相关图片（维基共享资源）', 'Pictures (Wikimedia Commons)')}</h3><div id="rdBig" class="big"></div><div id="rdGal" class="gal"></div><p class="small" id="rdGalNote"></p>` : ''}
${vs.length ? `<h3>${T('相关讲解视频（英文）', 'Related videos')}</h3>${vidCards(vs)}` : ''}
<div class="links">${extA(wikiUrl(qq, wl), T('维基百科（新窗口）', 'Wikipedia (new tab)'))}${LANG === 'zh' ? extA(baike(q), '百度百科') : extA(wikiUrl(q, 'zh'), 'Chinese Wikipedia')}${extA(`https://commons.wikimedia.org/w/index.php?search=${enc(qe || q)}&title=Special:MediaSearch&type=image`, T('更多图片（新窗口）', 'More pictures (new tab)'))}${extA(ytSearch(qe || q), T('YouTube 搜索', 'YouTube search'))}</div></div>`;
};
let rdToken = 0;
const loadReader = async (q, qe) => {
  if (!EMBED || !window.fetch) return;
  const tok = ++rdToken, wl = LANG === 'en' ? 'en' : 'zh', qq = wl === 'en' ? (qe || q) : q;
  const st = $('rdStatus');
  try {
    const sr = await fetch(`https://${wl}.wikipedia.org/w/api.php?action=query&list=search&srsearch=${enc(qq)}&srlimit=1&format=json&origin=*`).then(r => r.json());
    const title = sr?.query?.search?.[0]?.title;
    if (tok !== rdToken || !$('rdWiki')) return;
    if (!title) { st.textContent = T('维基百科上没有找到相关条目。', 'No Wikipedia article found.'); }
    else {
      const sm = await fetch(`https://${wl}.wikipedia.org/api/rest_v1/page/summary/${enc(title)}`, {headers: wl === 'zh' ? {'Accept-Language': 'zh-cn'} : {}}).then(r => r.json());
      if (tok !== rdToken || !$('rdWiki')) return;
      st.textContent = T('以下内容来自维基百科，由志愿者编写，仅供参考。', 'From Wikipedia, written by volunteers; for reference.');
      const full = wl === 'zh' ? `https://zh.m.wikipedia.org/zh-cn/${enc(title)}` : `https://en.m.wikipedia.org/wiki/${enc(title)}`;
      const img = sm.thumbnail?.source;
      $('rdWiki').innerHTML = `<h3>${esc(sm.title || title)}</h3>${img ? `<img class="thumb" src="${esc(img)}" alt="">` : ''}<p class="ext">${esc(sm.extract || '')}</p><div style="clear:both"></div>
<div class="links"><button type="button" class="chip" id="rdFull" style="min-height:44px">${T('在本页读全文', 'Read the full article here')}</button>${extA(full.replace('.m.', '.'), T('新窗口打开全文', 'Open full article in new tab'))}</div><div id="rdFrame"></div>`;
      $('rdFull').onclick = () => { $('rdFrame').innerHTML = `<iframe class="wikiframe" src="${full}" title="Wikipedia" loading="lazy"></iframe><p class="small">${T('如果上面没有显示，请点“新窗口打开全文”。', 'If nothing shows above, use "Open full article in new tab".')}</p>`; $('rdFull').remove(); };
    }
  } catch (e) {
    if (tok === rdToken && st) st.textContent = T('无法连接维基百科（可能被网络或页面框拦截）。请点下面的链接在新窗口阅读。', 'Could not reach Wikipedia (it may be blocked here). Use the links below.');
  }
  try {
    const cr = await fetch(`https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${enc(qe || q)}&gsrlimit=12&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=640&format=json&origin=*`).then(r => r.json());
    if (tok !== rdToken || !$('rdGal')) return;
    const pages = Object.values(cr?.query?.pages || {}).filter(p => p.imageinfo?.[0]?.thumburl && /\.(jpe?g|png|webp|gif)$/i.test(p.title)).sort((a, b) => a.index - b.index).slice(0, 9);
    $('rdGal').innerHTML = pages.map(p => { const ii = p.imageinfo[0], cap = (ii.extmetadata?.ObjectName?.value || p.title.replace(/^File:/, '')).replace(/<[^>]*>/g, '');
      return `<button type="button" data-img="${esc(ii.thumburl)}" data-cap="${esc(cap)}" data-page="${esc(ii.descriptionurl)}" aria-label="${esc(cap)}"><img src="${esc(ii.thumburl)}" alt="${esc(cap)}" loading="lazy"></button>`; }).join('');
    $('rdGalNote').textContent = pages.length ? T('图片来自维基共享资源，点图片放大；著作权信息见图片页面。图片按关键词自动搜索，个别可能不完全相关。', 'Pictures from Wikimedia Commons; tap to enlarge; licences are on each file page. Found by keyword, so a few may be off-topic.') : T('没有找到相关图片。', 'No pictures found.');
  } catch (e) { if (tok === rdToken && $('rdGalNote')) $('rdGalNote').textContent = T('无法载入图片。', 'Could not load pictures.'); }
};

// ===== 弹窗 =====
const hist = [];
const modal = $('modal'), body = $('mbody');
const setHead = (title, c) => { $('mttl').textContent = title; $('shead').style.borderTopColor = c; $('mBack').style.visibility = hist.length < 2 ? 'hidden' : 'visible'; };
const sec = (t, a) => a.length ? `<h3>${t}（${a.length}）</h3><div class="chips">${a.join('')}</div>` : '';
const nav2 = (a, b, la, lb) => `<div class="nav2"><button type="button" ${a || 'disabled'}>‹ ${la}</button><button type="button" ${b || 'disabled'}>${lb} ›</button></div>`;
const rulersAt = (s, e, ks) => RL.filter(r => ks.includes(r.k) && r.s != null && r.ap !== 1 && overlap(s, e, r.s, r.e));
const contemp = (s, e) => { const em = rulersAt(s, e, ['emp', 'north']), sh = rulersAt(s, e, ['shikken', 'shogun', 'tenka']), pm = (e ?? NOW) >= 1885 ? pmAt(s, e ?? NOW) : [];
  return sec(T('当时的天皇', 'Emperors at the time'), em.slice(0, 12).map(rChip)) + sec(T('当时的执权、将军与天下人', 'Regents, shoguns and unifiers at the time'), sh.slice(0, 12).map(rChip)) + sec(T('当时的首相', 'Prime ministers at the time'), pm.slice(0, 12).map(mChip)); };
const enLine = o => LANG === 'zh' && o ? `<div class="small en" style="margin:-6px 0 8px">${esc(o)}</div>` : '';
const storiesFor = (type, id) => ST.filter(s => type === 'p' ? s.per === id : type === 'e' ? s.ev.includes(EVI[id].t) : ['r', 'm', 'h'].includes(type) ? s.who.some(w => { const f = findRef(w); return f && f[0] === type && f[1] === id; }) : false);
const graphsFor = name => GRAPHS.filter(g => g.n.some(n => strip(n[0]) === strip(name)));
const graphChips = name => { const gs = graphsFor(name); return gs.length ? `<h3>${T('人物关系图', 'Relationship maps')}</h3><div class="chips">${gs.map(g => `<button type="button" class="chip" data-gograph="${g.id}">${esc(T(g.t, g.en))}</button>`).join('')}</div>` : ''; };
const render = ([type, id]) => {
  let h = '';
  if (type === 'p') {
    const p = P[id], k = MAIN.indexOf(p), em = RL.filter(r => ['emp', 'north'].includes(r.k) && overlap(p.s, p.e, r.s, r.e) && r.s >= p.s - 1 && !['jomon', 'ryukyu', 'ezo'].includes(p.id));
    const sh = RL.filter(r => ['shikken', 'shogun', 'tenka'].includes(r.k) && r.s >= p.s && r.s < (p.e ?? NOW + 1));
    const pm = (p.e ?? NOW) > 1885 ? pmAt(Math.max(p.s, 1885), p.e ?? NOW) : [];
    const ws = WD.filter(w => overlap(p.s, p.e, w.s, w.e ?? w.s));
    const gs = GRAPHS.filter(g => g.per === p.id);
    setHead(L(p, 'full'), col(p));
    h = `<h2>${esc(L(p, 'full'))}</h2>${enLine(p.en.full)}<div class="sub">${esc(p.ja)} · ${esc(gName(G[p.g]))} · ${esc(span(p.s, p.e, p.approx))}（${p.approx ? T('约', 'c. ') : ''}${nY(pYears(p))}）</div>
<div class="facts"><div class="w"><span>${T('政治中心', 'Seat of power')}</span>${esc(L(p, 'cap'))}</div><div><span>${T('开端', 'Began with')}</span>${esc(L(p, 'f'))}</div><div><span>${T('结束', 'Ended with')}</span>${esc(L(p, 'l'))}</div></div>
<p>${esc(L(p, 'd'))}</p><h3>${T('要点', 'Highlights')}</h3><ul>${L(p, 'h').map(x => `<li>${esc(x)}</li>`).join('')}</ul>
<div class="links" style="margin:6px 0"><button type="button" class="chip" data-gomap="${p.id}">${T('在地图上看这个时代', 'See this period on the map')}</button>${gs.map(g => `<button type="button" class="chip" data-gograph="${g.id}">${T('关系图：', 'Map: ')}${esc(T(g.t, g.en))}</button>`).join('')}</div>
${sec(T('历史故事', 'Stories'), storiesFor('p', id).map(sChip))}
${vidsFor(p.id).length ? `<h3>${T('讲解视频（英文）', 'Videos')}</h3>${vidCards(vidsFor(p.id))}` : ''}
${sec(T('天皇', 'Emperors'), em.map(rChip))}${sec(T('执权、将军与天下人', 'Regents, shoguns and unifiers'), sh.map(rChip))}${sec(T('首相', 'Prime ministers'), pm.map(mChip))}
${sec(T('人物', 'People'), HP.filter(x => x.per === p.id).map(hChip))}${sec(T('法令与改革', 'Laws and reforms'), LW.filter(x => x.per === p.id).map(lChip))}
${sec(T('大事', 'Events'), EV.filter(x => x.per === p.id).map(eChip))}${sec(T('地点', 'Places'), (p.pl || []).filter(k => PL[k]).map(xChip))}
<h3>${T('同期中国', 'China at the time')}</h3><div class="chips">${cnAt(p.s, p.e).map(c => extChip(c, cnN)).join('') || '—'}</div>
<h3>${T('同期朝鲜半岛', 'Korea at the time')}</h3><div class="chips">${krAt(p.s, p.e).map(c => extChip(c, krN)).join('') || '—'}</div>
${sec(T('同期世界与东亚大事', 'World and East Asia'), ws.map(wChip))}
${links(p.q, p.en.full)}${k >= 0 ? nav2(MAIN[k - 1] && `data-p="${MAIN[k - 1].id}"`, MAIN[k + 1] && `data-p="${MAIN[k + 1].id}"`, MAIN[k - 1] ? esc(L(MAIN[k - 1], 'n')) : '', MAIN[k + 1] ? esc(L(MAIN[k + 1], 'n')) : '') : ''}`;
  } else if (type === 'r') {
    const r = RL[id], p = P[r.per], sib = RL.filter(x => x.k === r.k), k = sib.indexOf(r), pv = sib[k - 1], nx = sib[k + 1], eras = erasFor(r);
    const isE = r.k === 'emp' || r.k === 'north';
    const others = isE ? rulersAt(r.s, r.e, ['shikken', 'shogun', 'tenka']) : rulersAt(r.s, r.e, ['emp', 'north']);
    const pm = r.s >= 1880 ? pmAt(r.s, r.e ?? NOW) : [];
    const evs = r.ap ? [] : EV.filter(e => e.s >= r.s && e.s <= (r.e ?? NOW));
    const ph = HP.find(x => strip(x.n) === strip(r.t));
    setHead(rT(r), col(p));
    h = `<h2>${esc(L(r, 't'))}${legTag(r)}</h2>${enLine(r.en?.t)}<div class="sub">${esc(KN(r.k))} · ${esc(ordTxt(r))} · <button type="button" class="chip" data-p="${p.id}">${esc(L(p, 'full'))}</button></div>
<div class="facts"><div><span>${isE ? T('在位', 'Reigned') : T('在任', 'In office')}</span>${esc(span(r.s, r.e, r.ap))}</div><div><span>${T('时长', 'Length')}</span>${esc(reignTxt(r) || T('不详', 'unknown'))}${r.ap ? T('（推算）', ' (reckoned)') : ''}</div>
<div class="w"><span>${isE ? T('本名（讳）或和风谥号', 'Personal or native name') : T('姓名', 'Name')}</span>${esc(L(r, 'n'))}</div>
${eras.length ? `<div class="w"><span>${T(`年号（${eras.length}个）`, `Era names (${eras.length})`)}</span>${esc(eras.map(e => eraN(e) + (LANG === 'en' ? ` (${e.s})` : `（${e.s}）`)).join(T('、', ', ')))}</div>` : ''}</div>
<p>${esc(L(r, 'note'))}</p>${ph ? `<div class="chips">${hChip(ph)}</div>` : ''}
${sec(T('历史故事', 'Stories'), storiesFor('r', id).map(sChip))}${graphChips(r.t)}
${sec(isE ? T('同时期的执权、将军与天下人', 'Regents, shoguns and unifiers at the time') : T('同时期的天皇', 'Emperors at the time'), others.slice(0, 16).map(rChip))}${sec(T('同时期的首相', 'Prime ministers at the time'), pm.slice(0, 16).map(mChip))}
${sec(T('在位期间的大事', 'Events of the reign'), evs.slice(0, 20).map(eChip))}
${r.s != null && !r.ap ? `<h3>${T('同期中国', 'China at the time')}</h3><div class="chips">${cnAt(r.s, r.e).map(c => extChip(c, cnN)).join('') || '—'}</div>` : ''}
${links(r.q, r.en?.t)}${nav2(pv && `data-r="${pv.i}"`, nx && `data-r="${nx.i}"`, pv ? T('前任：', 'Previous: ') + esc(rT(pv)) : T('前任', 'Previous'), nx ? T('继任：', 'Next: ') + esc(rT(nx)) : T('继任', 'Next'))}`;
  } else if (type === 'm') {
    const m = PM[id], pv = PM[id - 1], nx = PM[id + 1], em = rulersAt(m.s, m.e ?? NOW, ['emp']);
    const evs = EV.filter(e => m.terms.some(([a, b]) => e.s >= +a.slice(0, 4) && e.s <= (b ? +b.slice(0, 4) : NOW)));
    const ph = HP.find(x => x.n === m.n);
    setHead(L(m, 'n'), m.post ? G.xiandai.c : G.jindai.c);
    h = `<h2>${esc(L(m, 'n'))}</h2>${enLine(m.en?.n)}<div class="sub">${T('内阁总理大臣', 'Prime Minister')} · ${esc(pmNo(m))} · ${esc(L(m, 'party'))}</div>
<div class="facts"><div class="w"><span>${T('任期', 'Terms')}</span>${m.terms.map(([a, b]) => esc(dtxt(a) + ' — ' + dtxt(b))).join('<br>')}</div><div><span>${T('在任合计', 'Total')}</span>${esc(daysTxt(m.days))}</div><div><span>${T('时代', 'Period')}</span>${esc(L(perOf(m.s), 'n'))}${m.post ? T('（战后）', ' (postwar)') : ''}</div></div>
<p>${esc(L(m, 'note'))}</p>${ph ? `<div class="chips">${hChip(ph)}</div>` : ''}
${sec(T('历史故事', 'Stories'), storiesFor('m', id).map(sChip))}${graphChips(m.n)}
${sec(T('当时的天皇', 'Emperor at the time'), em.map(rChip))}${sec(T('任内的大事', 'Events in office'), evs.slice(0, 16).map(eChip))}
${links(m.q, m.en?.n)}${nav2(pv && `data-m="${pv.i}"`, nx && `data-m="${nx.i}"`, pv ? T('前任：', 'Previous: ') + esc(L(pv, 'n')) : T('前任', 'Previous'), nx ? T('后任：', 'Next: ') + esc(L(nx, 'n')) : T('后任', 'Next'))}`;
  } else if (type === 'h') {
    const x = HP[id], p = P[x.per], k = HP.indexOf(x);
    const age = x.b != null && x.d != null ? T(`${x.d - x.b}岁左右`, `about ${x.d - x.b}`) : '';
    const s = x.b ?? (x.d != null ? x.d - 40 : p.s), e = x.d ?? (x.b != null && NOW - x.b < 110 ? NOW : (x.b != null ? x.b + 60 : p.e));
    const evs = EV.filter(v => v.s >= s && v.s <= (e ?? NOW) && (v.per === x.per || (v.t + v.d).includes(strip(x.n).slice(0, 4))));
    setHead(strip(L(x, 'n')), col(p));
    h = `<h2>${esc(L(x, 'n'))}</h2>${enLine(x.en?.n)}<div class="sub">${esc(L(x, 'role'))} · ${esc(pcatN(x.c))} · <button type="button" class="chip" data-p="${p.id}">${esc(L(p, 'full'))}</button></div>
<div class="facts"><div><span>${T('生卒', 'Lived')}</span>${esc(life(x))}</div><div><span>${T('享年', 'Age')}</span>${esc(age || '—')}</div></div>
<p>${esc(L(x, 'note'))}</p>
${sec(T('历史故事', 'Stories'), storiesFor('h', id).map(sChip))}${graphChips(x.n)}
${sec(T('同时代的人物', 'Contemporaries'), HP.filter(y => y.per === x.per && y !== x).map(hChip))}${sec(T('生前的大事', 'Events in their lifetime'), evs.slice(0, 14).map(eChip))}
${links(x.q, x.en?.n)}${nav2(HP[k - 1] && `data-h="${k - 1}"`, HP[k + 1] && `data-h="${k + 1}"`, T('上一位', 'Previous'), T('下一位', 'Next'))}`;
  } else if (type === 'l') {
    const l = LWI[id], p = P[l.per], k = LW.indexOf(l), pv = LW[k - 1], nx = LW[k + 1];
    setHead(L(l, 'n'), col(p));
    h = `<h2>${esc(L(l, 'n'))}</h2>${enLine(l.en?.n)}<div class="sub">${esc(l.e ? span(l.s, l.e) : fy(l.s))} · <button type="button" class="chip" data-p="${p.id}">${esc(L(p, 'full'))}</button></div>
<div class="facts"><div class="w"><span>${T('主持者', 'By')}</span>${esc(L(l, 'who'))}</div></div><p>${esc(L(l, 'd'))}</p>
${contemp(l.s, l.e ?? l.s)}${links(l.q, l.en?.n)}${nav2(pv && `data-l="${pv.i}"`, nx && `data-l="${nx.i}"`, T('上一项', 'Previous'), T('下一项', 'Next'))}`;
  } else if (type === 'e') {
    const e = EVI[id], p = P[e.per], k = EV.indexOf(e), pv = EV[k - 1], nx = EV[k + 1];
    setHead(L(e, 't'), col(p));
    h = `<h2>${esc(L(e, 't'))}</h2>${enLine(e.en?.t)}<div class="sub">${esc(evYear(e))} · ${esc(catN(e.c))} · <button type="button" class="chip" data-p="${p.id}">${esc(L(p, 'full'))}</button></div>
<p>${esc(L(e, 'd'))}</p>
${sec(T('历史故事', 'Stories'), storiesFor('e', id).map(sChip))}
${e.s >= 500 ? contemp(e.s, e.e ?? e.s) : ''}
<h3>${T('同期中国', 'China at the time')}</h3><div class="chips">${cnAt(e.s, e.e ?? e.s).map(c => extChip(c, cnN)).join('') || '—'}</div>
${links(e.q, e.en?.t)}${nav2(pv && `data-e="${pv.i}"`, nx && `data-e="${nx.i}"`, T('上一件', 'Previous'), T('下一件', 'Next'))}`;
  } else if (type === 'w') {
    const w = WD[id];
    setHead(L(w, 't'), '#3d6b8c');
    h = `<h2>${esc(L(w, 't'))}</h2>${enLine(w.en?.t)}<div class="sub">${esc(span(w.s, w.e))} · ${esc(L(w, 'r'))}</div><p>${esc(L(w, 'd'))}</p>
<h3>${T('这时的日本', 'Japan at the time')}</h3><div class="chips">${PER.filter(p => overlap(p.s, p.e, w.s, w.e ?? w.s)).map(pChip).join('') || pChip(perOf(w.s))}</div>
${w.s >= 500 ? contemp(w.s, w.e ?? w.s) : ''}${links(w.q, w.en?.t)}${nav2(WD[id - 1] && `data-w="${id - 1}"`, WD[id + 1] && `data-w="${id + 1}"`, T('上一件', 'Previous'), T('下一件', 'Next'))}`;
  } else if (type === 'x') {
    const v = PL[id], ps = PER.filter(p => (p.pl || []).includes(id)), key = id.replace(/(城|寺|宫|遗址)$/, '');
    const evs = EV.filter(e => (e.t + e.d).includes(key)).slice(0, 14);
    setHead(plN(id), ps[0] ? col(ps[0]) : '#bc002d');
    h = `<h2>${esc(plN(id))}</h2>${enLine(EN.places[id]?.[0])}<div class="sub">${T('今：', 'Today: ')}${esc(plNow(id))}</div>
<div class="facts"><div class="w"><span>${T('今日所在', 'Today')}</span>${esc(plNow(id))}</div><div><span>${T('经纬度（约）', 'Coordinates')}</span>${v[2]}°E, ${v[3]}°N</div><div><span>${T('说明', 'Note')}</span>${esc(plNote(id) || '—')}</div></div>
${sec(T('相关时代', 'Periods'), ps.map(pChip))}${sec(T('相关大事', 'Events'), evs.map(eChip))}
${links(v[0].replace(/（.*?）/g, ''), (EN.places[id]?.[0] || '').replace(/ \(.*?\)/g, ''))}
<div class="links"><a class="alt" href="https://www.openstreetmap.org/?mlat=${v[3]}&mlon=${v[2]}#map=11/${v[3]}/${v[2]}" target="_blank" rel="noopener">${T('在地图网站上看', 'View on OpenStreetMap')}</a></div>`;
  } else if (type === 's') {
    const s = ST[id], p = P[s.per];
    const evs = s.ev.map(t => EV.find(e => e.t === t)).filter(Boolean);
    const gs = GRAPHS.filter(g => g.per === s.per || g.n.some(n => s.who.some(w => strip(w) === strip(n[0]))));
    setHead(T(s.t, s.en), col(p));
    h = `<h2>${esc(T(s.t, s.en))}</h2>${enLine(s.en)}<div class="sub">${T('历史故事', 'Story')} · <button type="button" class="chip" data-p="${p.id}">${esc(L(p, 'full'))}</button></div>
<div class="storytext">${T(s.zh, s.ten).split(/\n+/).map(x => `<p>${esc(x)}</p>`).join('')}</div>
<details><summary class="small">${LANG === 'zh' ? 'English version' : '中文版'}</summary>${T(s.ten, s.zh).split(/\n+/).map(x => `<p>${esc(x)}</p>`).join('')}</details>
${s.who.length ? `<h3>${T('相关人物', 'People')}</h3><div class="chips">${s.who.map(w => nameChip(w)).join('')}</div>` : ''}${sec(T('相关大事', 'Events'), evs.map(eChip))}
${gs.length ? `<h3>${T('人物关系图', 'Relationship maps')}</h3><div class="chips">${gs.map(g => `<button type="button" class="chip" data-gograph="${g.id}">${esc(T(g.t, g.en))}</button>`).join('')}</div>` : ''}
${vidsFor(s.per).length ? `<h3>${T('讲解视频（英文）', 'Videos')}</h3>${vidCards(vidsFor(s.per))}` : ''}
${links(s.q, s.en)}${nav2(ST[id - 1] && `data-s="${id - 1}"`, ST[id + 1] && `data-s="${id + 1}"`, T('上一个故事', 'Previous story'), T('下一个故事', 'Next story'))}`;
  } else if (type === 'k') {
    const [q, qe, per] = String(id).split('|');
    setHead(T('页内阅读', 'Read here'), '#2b5d9c');
    h = readerHTML(q, qe, per);
  }
  body.innerHTML = h; body.scrollTop = 0;
  if (type === 'k') { const [q, qe] = String(id).split('|'); loadReader(q, qe); }
};
const perOfTop = () => { const top = hist[hist.length - 1]; if (!top) return '';
  const [t, i] = top; return t === 'p' ? i : t === 'r' ? RL[i].per : t === 'e' ? EVI[i].per : t === 's' ? ST[i].per : t === 'h' ? HP[i].per : t === 'm' ? perOf(PM[i].s).id : t === 'l' ? LWI[i].per : ''; };
const open = (type, id) => {
  if (id === '' || id == null) return;
  if (type === 'k' && String(id).split('|').length < 3) id = id + '|' + perOfTop();
  hist.push([type, id]); render(hist[hist.length - 1]);
  if (!modal.classList.contains('on')) { modal.classList.add('on'); document.body.style.overflow = 'hidden'; $('mClose').focus({preventScroll: true}); }
};
const close = () => { modal.classList.remove('on'); hist.length = 0; rdToken++; body.innerHTML = ''; document.body.style.overflow = ''; };
$('mClose').onclick = close;
$('mBack').onclick = () => { if (hist.length > 1) { hist.pop(); render(hist[hist.length - 1]); } };
modal.addEventListener('click', e => { if (e.target === modal) close(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('on')) close(); });
const TYPES = ['p', 'r', 'm', 'h', 'l', 'e', 'w', 'x', 's'];
const NUMT = new Set(['r', 'm', 'h', 'l', 'e', 'w', 's']);
document.addEventListener('click', e => {
  const gm = e.target.closest('[data-gomap]');
  if (gm) { mapEra = gm.dataset.gomap; close(); location.hash = 'map'; window.scrollTo({top: 0}); if (chart) drawMap(); return; }
  const gg = e.target.closest('[data-gograph]');
  if (gg) { gsel = gg.dataset.gograph; close(); location.hash = 'graph'; window.scrollTo({top: 0}); if (cur === 'graph') drawGraph(); return; }
  const vb = e.target.closest('[data-yt]');
  if (vb) { playVid(vb, vb.dataset.yt); return; }
  const im = e.target.closest('[data-img]');
  if (im) { $('rdBig').innerHTML = `<img src="${esc(im.dataset.img)}" alt="${esc(im.dataset.cap)}"><p class="small">${esc(im.dataset.cap)} · <a href="${esc(im.dataset.page)}" target="_blank" rel="noopener">${T('图片页面与著作权', 'File page and licence')}</a></p>`; if ($('rdBig').scrollIntoView) $('rdBig').scrollIntoView({block: 'nearest', behavior: 'smooth'}); return; }
  const rd = e.target.closest('[data-rd]');
  if (rd) { open('k', rd.dataset.rd); return; }
  const b = e.target.closest(TYPES.map(t => `[data-${t}]`).join(',')); if (!b || b.disabled) return;
  for (const t of TYPES) if (b.dataset[t] !== undefined) { const v = b.dataset[t]; open(t, v === '' ? '' : NUMT.has(t) ? +v : v); return; }
});

// ===== 全部渲染 =====
let first = true;
const renderAll = () => {
  applyUI();
  setTheme(first ? dark0 : isDark()); first = false;
  drawOverview(); drawPeriods(); drawKinds(); drawRulers(); drawEras(); drawPMs(); drawHC(); drawPeople(); drawLaws(); drawCats(); drawEvents(); drawStories(); drawGraphChips(); drawMapChips(); drawTables(); drawCmp(); drawCharts(); drawSources();
  gw = 0; pw = 0;
  if (cur === 'timeline') drawGantt();
  if (cur === 'world') drawPar();
  if (cur === 'map') { if (chart) drawMap(); else initMap(); }
  if (cur === 'graph') drawGraph();
  if (hist.length) render(hist[hist.length - 1]);
};
renderAll();
show(location.hash.slice(1));
}
