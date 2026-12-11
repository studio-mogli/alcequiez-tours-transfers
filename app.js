/* ==========================================================================
   ALCEQUIEZ TOURS & TRANSFERS — CORE APPLICATION ENGINE (app.js)
   Modular, block-organized controller with auto-hide language loader
   ========================================================================== */

(function () {
  'use strict';

  /* ===== BLOCK 1: CONFIGURATION & CORE DATA TABLES ===== */
  const WA_NUMBER = '18295259389';
  const LANG_KEY = 'alcequiez_lang';
  const LANGS = window.SITE_LANGS || {};
  const AVAILABLE_LANGS = Object.keys(LANGS);

  if (!AVAILABLE_LANGS.length) return;

  // Card 1: 6 Local / North Coast POP Airport Rates (Private Minivan 1–6 pax, USD)
  const POP_RATES = [
    { id: 'puerto-plata', type: 'local', maxPax: 6, ow: 33, rt: 65 },
    { id: 'sosua',        type: 'local', maxPax: 6, ow: 33, rt: 65 },
    { id: 'cabarete',     type: 'local', maxPax: 6, ow: 45, rt: 65 },
    { id: 'cofresi',      type: 'local', maxPax: 6, ow: 45, rt: 80 },
    { id: 'maimon',       type: 'local', maxPax: 6, ow: 50, rt: 90 },
    { id: 'santiago',     type: 'local', maxPax: 6, ow: 115, rt: 220 }
  ];

  // Card 2: 10 Long-Distance Destinations from Puerto Plata (Private Minivan 7–8 pax, USD)
  const LONG_DIST_RATES = [
    { id: 'santo-domingo', type: 'long', maxPax: 8, ow: 180, rt: 330 },
    { id: 'juan-dolio',    type: 'long', maxPax: 8, ow: 220, rt: 400 },
    { id: 'san-pedro',     type: 'long', maxPax: 8, ow: 240, rt: 440 },
    { id: 'la-romana',     type: 'long', maxPax: 8, ow: 270, rt: 490 },
    { id: 'bayahibe',      type: 'long', maxPax: 8, ow: 270, rt: 490 },
    { id: 'higuey',        type: 'long', maxPax: 8, ow: 300, rt: 550 },
    { id: 'punta-cana',    type: 'long', maxPax: 8, ow: 310, rt: 570 },
    { id: 'las-terrenas',  type: 'long', maxPax: 8, ow: 180, rt: 330 },
    { id: 'samana',        type: 'long', maxPax: 8, ow: 200, rt: 370 },
    { id: 'las-galeras',   type: 'long', maxPax: 8, ow: 230, rt: 420 }
  ];

  const ALL_DESTS = POP_RATES.concat(LONG_DIST_RATES);

  const AIRPORTS = [
    { code: 'POP', full: 'Gregorio Luperón (POP)', hasRates: true },
    { code: 'STI', full: 'Cibao International (STI)', hasRates: false },
    { code: 'PUJ', full: 'Punta Cana (PUJ)', hasRates: false },
    { code: 'SDQ', full: 'Las Américas (SDQ)', hasRates: false },
    { code: 'LRM', full: 'La Romana (LRM)', hasRates: false },
    { code: 'AZS', full: 'El Catey (AZS)', hasRates: false }
  ];

  const OTHER_AIRPORT_QUICK = [
    { id: 'sti-pop', code: 'STI', dest: 'Puerto Plata' },
    { id: 'sti-sos', code: 'STI', dest: 'Sosúa' },
    { id: 'sti-cab', code: 'STI', dest: 'Cabarete' },
    { id: 'puj',     code: 'PUJ', dest: 'Bávaro / Punta Cana' },
    { id: 'sdq',     code: 'SDQ', dest: 'Santo Domingo' },
    { id: 'lrm',     code: 'LRM', dest: 'La Romana' },
    { id: 'azs',     code: 'AZS', dest: 'Samaná / Las Terrenas' }
  ];

  // 17 Verified Priced Excursions (including #17 Paragliding)
  const TOURS = [
    { id: 'paradise-vip',      cat: 'islands',    price: 150,          img: 'tour-beach.jpg' },
    { id: 'fishing-private',   cat: 'buggy',      price: '$490–$690',  img: 'tour-fishing-vip.jpg', featured: true },
    { id: 'paragliding',       cat: 'waterfalls', price: 100,          img: 'tour-paragliding.jpg' },
    { id: 'paradise-boat',     cat: 'islands',    price: 90,           img: 'tour-boat.jpg' },
    { id: 'blue-lagoon',       cat: 'islands',    price: 70,           img: 'tour-cove.jpg' },
    { id: 'catamaran',         cat: 'islands',    price: 65,           img: 'tour-catamaran.jpg' },
    { id: 'damajagua-lunch',   cat: 'waterfalls', price: 78,           img: 'tour-damajagua.jpg' },
    { id: 'damajagua-nolunch', cat: 'waterfalls', price: 65,           img: 'tour-damajagua-2.jpg' },
    { id: 'zip-waterfalls',    cat: 'waterfalls', price: 100,          img: 'tour-damajagua-3.jpg' },
    { id: 'zip-monkey',        cat: 'waterfalls', price: 90,           img: 'tour-monkey.jpg' },
    { id: 'zip-horse',         cat: 'waterfalls', price: 75,           img: 'tour-horse.jpg' },
    { id: 'zip-buggy',         cat: 'waterfalls', price: 135,          img: 'tour-zip.jpg' },
    { id: 'buggy-double',      cat: 'buggy',      price: 100,          img: 'tour-buggy-double.jpg' },
    { id: 'buggy-family',      cat: 'buggy',      price: 150,          img: 'tour-atv.jpg' },
    { id: 'fishing-regular',   cat: 'buggy',      price: 85,           img: 'tour-fishing-reg.jpg' },
    { id: 'city-tour',         cat: 'city',       price: 55,           img: 'tour-pinkstreet.jpg' },
    { id: 'city-monkey',       cat: 'city',       price: 55,           img: 'tour-umbrella.jpg' }
  ];

  const CUSTOM_TOURS = [
    'saona',
    'samana-cayo',
    'los-haitises',
    'catalina',
    'sdq-city',
    'sti-city',
    'cabarete-surf'
  ];

  const FLEET = [
    { id: 'minivan', img: 'fleet-minivan.jpg' },
    { id: 'suv',     img: 'fleet-suv.jpg' },
    { id: 'hiace',   img: 'fleet-hiace.jpg' },
    { id: 'coach',   img: 'fleet-coach.jpg' }
  ];

  /* ===== BLOCK 2: APPLICATION STATE & HELPERS ===== */
  const savedLang = localStorage.getItem(LANG_KEY);
  const initialLang = (savedLang && LANGS[savedLang])
    ? savedLang
    : (LANGS.es ? 'es' : AVAILABLE_LANGS[0]);

  const state = {
    lang: initialLang,
    mode: 'transfer', // transfer | excursion | cruise
    airport: 'POP',
    tripType: 'ow',   // ow | rt
    destId: 'puerto-plata',
    customDestLabel: '',
    trPax: 2,
    trDate: '',
    trVehicleIdx: 0,
    trFlightHotel: '',
    perks: { baby: false, drinks: false, surf: false },

    exTourId: 'paradise-vip',
    exPax: 2,
    exDate: '',
    exPickup: '',

    crPort: 'Amber Cove',
    crTourId: 'city-tour',
    crPax: 4,
    crDate: '',
    crShip: '',
    crTime: '',

    tblTripType: 'ow',
    activeTourCat: 'all',
    activeFleetId: 'minivan',

    calMonthOffset: 0,
    calTarget: 'tr'
  };

  const $ = (id) => document.getElementById(id);
  const t = (langCode) => LANGS[langCode || state.lang] || LANGS[AVAILABLE_LANGS[0]];

  function getDestObj(id) {
    return ALL_DESTS.find((d) => d.id === id) || null;
  }
  function getTourObj(id) {
    return TOURS.find((x) => x.id === id) || (CUSTOM_TOURS.includes(id) ? { id, isCustom: true } : null);
  }
  function getDestText(id, langCode) {
    const d = t(langCode);
    return (d.dests && d.dests[id]) ? d.dests[id] : { name: id, zone: '' };
  }
  function getTourText(id, langCode) {
    const d = t(langCode);
    if (d.tours && d.tours[id]) return d.tours[id];
    if (d.customTours && d.customTours[id]) return { title: d.customTours[id], desc: '', dur: '' };
    return { title: id, desc: '', dur: '' };
  }
  function getActiveTransferRate(dest) {
    if (state.airport !== 'POP' || !dest || state.trVehicleIdx !== 0) return null;
    if (state.trPax > dest.maxPax) return null;
    return state.tripType === 'ow' ? dest.ow : dest.rt;
  }
  function formatTourPrice(price, langCode) {
    const d = t(langCode);
    if (!price) return d.sumQuoteBadge;
    if (typeof price === 'number') return `$${price} USD`;
    return String(price).includes('USD') ? String(price) : `${price} USD`;
  }
  function formatTourPriceCompact(price) {
    if (!price) return t().sumQuoteBadge;
    if (typeof price === 'number') return `$${price}`;
    return String(price);
  }
  function formatLocalISO(year, month, day) {
    const m = String(month + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    return `${year}-${m}-${d}`;
  }
  function formatDisplayDate(iso) {
    if (!iso) return t().dateFlexible;
    const [y, m, d] = iso.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.toLocaleDateString(t().locale, { day: 'numeric', month: 'short', year: 'numeric' });
  }
  function escapeAttr(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  }

  /* ===== BLOCK 3: AUTO-HIDE LANGUAGE LOADER & MASTER RENDER ===== */
  function initLanguageControls() {
    const pill = $('langPill');
    let visibleCount = 0;
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const code = btn.dataset.lang;
      if (!LANGS[code]) {
        btn.hidden = true;
      } else {
        btn.hidden = false;
        visibleCount++;
        btn.addEventListener('click', () => {
          state.lang = code;
          localStorage.setItem(LANG_KEY, state.lang);
          applyLang();
        });
      }
    });
    if (pill && visibleCount <= 1) pill.hidden = true;
  }

  function applyLang() {
    const dict = t();
    document.documentElement.lang = state.lang;
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === state.lang);
    });
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    if ($('heroTitle')) $('heroTitle').innerHTML = dict.heroTitleHtml;

    renderDock();
    renderRatesTable();
    renderLongDistTable();
    renderOtherAirports();
    renderTourFilters();
    renderToursGrid();
    renderCustomTours();
    renderFleet();
    renderFaqs();
  }

  /* ===== BLOCK 4: FLOATING V4 BOOKING DOCK RENDER ===== */
  function renderDock() {
    const dict = t();
    document.querySelectorAll('.dock-tab').forEach((b) => {
      b.classList.toggle('active', b.dataset.mode === state.mode);
    });
    $('dockTransfer').style.display = state.mode === 'transfer' ? 'block' : 'none';
    $('dockExcursion').style.display = state.mode === 'excursion' ? 'block' : 'none';
    $('dockCruise').style.display = state.mode === 'cruise' ? 'block' : 'none';

    // Transfer fields
    const ap = AIRPORTS.find((a) => a.code === state.airport) || AIRPORTS[0];
    $('dispAirport').textContent = (dict.airports && dict.airports[ap.code]) || ap.code;
    $('dockOneWay').classList.toggle('active', state.tripType === 'ow');
    $('dockRoundTrip').classList.toggle('active', state.tripType === 'rt');

    const dest = getDestObj(state.destId);
    const destLabel = dest ? getDestText(dest.id).name : (state.customDestLabel || dict.customDestOpt);
    $('dispDest').textContent = destLabel;
    const rate = getActiveTransferRate(dest);
    $('dispDestPrice').textContent = rate ? `$${rate} USD` : dict.sumQuoteBadge;
    $('trPaxVal').textContent = state.trPax;
    $('dispTrDate').textContent = formatDisplayDate(state.trDate);

    // Excursion fields
    const ex = getTourObj(state.exTourId) || TOURS[0];
    $('dispTour').textContent = getTourText(ex.id).title;
    $('dispTourPrice').textContent = formatTourPrice(ex.price);
    $('exPaxVal').textContent = state.exPax;
    $('dispExDate').textContent = formatDisplayDate(state.exDate);

    // Cruise fields
    $('dockPortAmber').classList.toggle('active', state.crPort === 'Amber Cove');
    $('dockPortTaino').classList.toggle('active', state.crPort === 'Taíno Bay');
    const cr = state.crTourId === 'custom-driver' ? null : getTourObj(state.crTourId);
    $('dispCruiseTour').textContent = cr ? getTourText(cr.id).title : dict.customDriverOption;
    $('dispCruisePrice').textContent = (cr && cr.price) ? formatTourPrice(cr.price) : dict.sumQuoteBadge;
    $('crPaxVal').textContent = state.crPax;
    $('dispCrDate').textContent = formatDisplayDate(state.crDate);

    // Summary box
    const priceEl = $('dockSumPrice');
    if (state.mode === 'transfer') {
      if (rate && dest) {
        const isLong = dest.type === 'long';
        $('dockSumTitle').textContent = isLong ? dict.sumMinivanLong : dict.sumMinivan;
        $('dockSumSub').textContent = isLong ? dict.sumLongSub : dict.sumPopSub;
        priceEl.textContent = `$${rate} USD`;
        priceEl.classList.remove('quote');
      } else {
        const titleFallback = state.trVehicleIdx !== 0
          ? dict.vehOpts[state.trVehicleIdx]
          : (state.trPax > (dest ? dest.maxPax : 6) ? dict.sumGroupTitle : ap.full);
        $('dockSumTitle').textContent = titleFallback;
        $('dockSumSub').textContent = dict.sumQuoteSub;
        priceEl.textContent = dict.sumQuoteBadge;
        priceEl.classList.add('quote');
      }
    } else if (state.mode === 'excursion') {
      $('dockSumTitle').textContent = getTourText(ex.id).title;
      $('dockSumSub').textContent = ex.price ? dict.sumExSub : dict.sumQuoteSub;
      if (ex.price) {
        priceEl.textContent = formatTourPrice(ex.price);
        priceEl.classList.remove('quote');
      } else {
        priceEl.textContent = dict.sumQuoteBadge;
        priceEl.classList.add('quote');
      }
    } else {
      $('dockSumTitle').textContent = `${state.crPort} · ${cr ? getTourText(cr.id).title : dict.customDriverOption}`;
      $('dockSumSub').textContent = dict.sumCrSub;
      if (cr && cr.price) {
        priceEl.textContent = formatTourPrice(cr.price);
        priceEl.classList.remove('quote');
      } else {
        priceEl.textContent = dict.sumQuoteBadge;
        priceEl.classList.add('quote');
      }
    }
  }

  /* ===== BLOCK 5: TRANSFER TABLES (LOCAL POP + 10 LONG-DISTANCE) ===== */
  function renderRatesTable() {
    const dict = t();
    $('tblOneWay').classList.toggle('active', state.tblTripType === 'ow');
    $('tblRoundTrip').classList.toggle('active', state.tblTripType === 'rt');
    const grid = $('popRatesGrid');
    grid.innerHTML = POP_RATES.map((r) => {
      const text = getDestText(r.id);
      const price = state.tblTripType === 'ow' ? r.ow : r.rt;
      return `
        <button type="button" class="rate-row" data-rate-id="${r.id}">
          <div class="rate-dest">
            ${text.name}
            <small>${text.zone}</small>
          </div>
          <div class="rate-right">
            <span class="rate-price">$${price}</span>
            <span class="rate-cta-chip">${dict.bookBtnChip}</span>
          </div>
        </button>
      `;
    }).join('');
    grid.querySelectorAll('.rate-row').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.mode = 'transfer';
        state.airport = 'POP';
        state.tripType = state.tblTripType;
        state.destId = btn.dataset.rateId;
        state.customDestLabel = '';
        state.trVehicleIdx = 0;
        if (state.trPax > 6) state.trPax = 2;
        renderDock();
        openConfirmSheet();
      });
    });
  }

  function renderLongDistTable() {
    const tbody = $('longDistTableBody');
    if (!tbody) return;
    tbody.innerHTML = LONG_DIST_RATES.map((r) => {
      const text = getDestText(r.id);
      return `
        <tr>
          <td>
            <button type="button" class="ld-dest-btn" data-ld-id="${r.id}" data-ld-trip="ow">${text.name}</button>
          </td>
          <td class="num">
            <button type="button" class="ld-price-btn" data-ld-id="${r.id}" data-ld-trip="ow">US$${r.ow}</button>
          </td>
          <td class="num">
            <button type="button" class="ld-price-btn rt" data-ld-id="${r.id}" data-ld-trip="rt">US$${r.rt}</button>
          </td>
        </tr>
      `;
    }).join('');

    tbody.querySelectorAll('[data-ld-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.mode = 'transfer';
        state.airport = 'POP';
        state.tripType = btn.dataset.ldTrip;
        state.destId = btn.dataset.ldId;
        state.customDestLabel = '';
        state.trVehicleIdx = 0;
        if (state.trPax > 8) state.trPax = 4;
        renderDock();
        openConfirmSheet();
      });
    });
  }

  function renderOtherAirports() {
    const dict = t();
    const wrap = $('otherAirportChips');
    wrap.innerHTML = OTHER_AIRPORT_QUICK.map((item, idx) => `
      <button type="button" class="airport-chip" data-oair="${idx}">
        <span>${item.code}</span> ${(dict.otherAirports && dict.otherAirports[item.id]) || item.dest}
      </button>
    `).join('');
    wrap.querySelectorAll('.airport-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = OTHER_AIRPORT_QUICK[Number(btn.dataset.oair)];
        state.mode = 'transfer';
        state.airport = item.code;
        state.destId = 'custom';
        state.customDestLabel = item.dest;
        renderDock();
        openConfirmSheet();
      });
    });
  }

  /* ===== BLOCK 6: EXCURSIONS, FLEET & FAQS ===== */
  function renderTourFilters() {
    const dict = t();
    const cats = [
      { id: 'all',        label: dict.catAll },
      { id: 'islands',    label: dict.catIslands },
      { id: 'waterfalls', label: dict.catWaterfalls },
      { id: 'buggy',      label: dict.catBuggy },
      { id: 'city',       label: dict.catCity }
    ];
    const wrap = $('tourFilterPills');
    wrap.innerHTML = cats.map((c) => `
      <button type="button" class="filter-pill ${state.activeTourCat === c.id ? 'active' : ''}" data-cat="${c.id}">${c.label}</button>
    `).join('');
    wrap.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeTourCat = btn.dataset.cat;
        renderTourFilters();
        renderToursGrid();
      });
    });
  }

  function renderToursGrid() {
    const dict = t();
    const list = state.activeTourCat === 'all' ? TOURS : TOURS.filter((x) => x.cat === state.activeTourCat);
    const catMap = {
      islands: dict.catIslands,
      waterfalls: dict.catWaterfalls,
      buggy: dict.catBuggy,
      city: dict.catCity
    };
    const grid = $('toursGrid');
    grid.innerHTML = list.map((item) => {
      const tx = getTourText(item.id);
      return `
        <article class="tour-card${item.featured ? ' featured' : ''}">
          <div class="tour-media">
            <img src="${item.img}" alt="${escapeAttr(tx.title)}" loading="lazy" />
            <span class="tour-price-badge">${formatTourPrice(item.price)}</span>
            <span class="tour-dur-badge">${tx.dur}</span>
          </div>
          <div class="tour-body">
            <h3 class="tour-title">${tx.title}</h3>
            <p class="tour-desc">${tx.desc}</p>
            <div class="tour-foot">
              <span class="tour-cat-tag">${catMap[item.cat]}</span>
              <button type="button" class="tour-book-btn" data-book-tour="${item.id}">${dict.bookBtnChip} →</button>
            </div>
          </div>
        </article>
      `;
    }).join('');
    grid.querySelectorAll('[data-book-tour]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.mode = 'excursion';
        state.exTourId = btn.dataset.bookTour;
        renderDock();
        openConfirmSheet();
      });
    });
  }

  function renderCustomTours() {
    const dict = t();
    const wrap = $('customTourChips');
    wrap.innerHTML = CUSTOM_TOURS.map((id) => `
      <button type="button" class="custom-tour-chip" data-ctour="${id}">
        <span>${(dict.customTours && dict.customTours[id]) || id}</span>
        <span aria-hidden="true">→</span>
      </button>
    `).join('');
    wrap.querySelectorAll('[data-ctour]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.mode = 'excursion';
        state.exTourId = btn.dataset.ctour;
        renderDock();
        openConfirmSheet();
      });
    });
  }

  function renderFleet(scrollActiveTab) {
    const dict = t();
    const tabs = $('fleetTabs');
    const activeIdx = Math.max(0, FLEET.findIndex((x) => x.id === state.activeFleetId));
    const f = FLEET[activeIdx] || FLEET[0];
    const fText = (dict.fleet && dict.fleet[f.id]) || {};

    tabs.innerHTML = FLEET.map((item) => {
      const tx = (dict.fleet && dict.fleet[item.id]) || {};
      return `<button type="button" class="fleet-tab ${state.activeFleetId === item.id ? 'active' : ''}" data-fleet="${item.id}">${tx.tab || item.id}</button>`;
    }).join('');
    tabs.querySelectorAll('.fleet-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeFleetId = btn.dataset.fleet;
        renderFleet(true);
      });
    });

    const dots = $('fleetDots');
    if (dots) {
      dots.innerHTML = FLEET.map((item, idx) => {
        const tx = (dict.fleet && dict.fleet[item.id]) || {};
        return `<button type="button" class="fleet-dot ${idx === activeIdx ? 'active' : ''}" data-fleet-dot="${item.id}" aria-label="${escapeAttr(tx.tab || item.id)}"></button>`;
      }).join('');
      dots.querySelectorAll('[data-fleet-dot]').forEach((dot) => {
        dot.addEventListener('click', () => {
          state.activeFleetId = dot.dataset.fleetDot;
          renderFleet(true);
        });
      });
    }

    if ($('fleetCounter')) $('fleetCounter').textContent = `${activeIdx + 1} / ${FLEET.length}`;
    $('fleetImg').src = f.img;
    $('fleetImg').alt = fText.name || 'Alcequiez Tours & Transfers';
    $('fleetTier').textContent = fText.tier || '';
    $('fleetName').textContent = fText.name || '';
    $('fleetDesc').textContent = fText.desc || '';
    $('fleetSpecs').innerHTML = (fText.specs || []).map((s) => `<span class="fleet-spec">${s}</span>`).join('');

    if (scrollActiveTab) {
      const activeBtn = tabs.querySelector('.fleet-tab.active');
      if (activeBtn && activeBtn.scrollIntoView) {
        activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    }
  }

  function stepFleet(delta) {
    const idx = Math.max(0, FLEET.findIndex((x) => x.id === state.activeFleetId));
    const nextIdx = (idx + delta + FLEET.length) % FLEET.length;
    state.activeFleetId = FLEET[nextIdx].id;
    renderFleet(true);
  }

  function renderFaqs() {
    const list = $('faqList');
    if (!list) return;
    list.innerHTML = (t().faqs || []).map((item, i) => `
      <div class="faq-item ${i === 0 ? 'open' : ''}">
        <button type="button" class="faq-q" aria-expanded="${i === 0 ? 'true' : 'false'}">
          <span>${item.q}</span>
          <span class="faq-icon">+</span>
        </button>
        <div class="faq-a">
          <div class="faq-a-inner">${item.a}</div>
        </div>
      </div>
    `).join('');
    const firstAns = list.querySelector('.faq-item.open .faq-a');
    if (firstAns) firstAns.style.maxHeight = (firstAns.scrollHeight || 360) + 'px';
    list.querySelectorAll('.faq-q').forEach((btn) => {
      btn.addEventListener('click', () => {
        const parent = btn.parentElement;
        const isOpen = parent.classList.contains('open');
        list.querySelectorAll('.faq-item').forEach((el) => {
          el.classList.remove('open');
          el.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
          el.querySelector('.faq-a').style.maxHeight = '0px';
        });
        if (!isOpen) {
          parent.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
          const ans = parent.querySelector('.faq-a');
          ans.style.maxHeight = ans.scrollHeight + 'px';
        }
      });
    });
  }

  /* ===== BLOCK 7: V4 SHEETS, PICKERS & MINI CALENDAR ===== */
  function syncBodyLock() {
    const anyOpen = $('v4Sheet').classList.contains('open') || $('v4SubSheet').classList.contains('open');
    document.body.classList.toggle('sheet-open', anyOpen);
  }
  function closeMainSheet() {
    $('v4Backdrop').classList.remove('open');
    $('v4Sheet').classList.remove('open');
    syncBodyLock();
  }
  function closeSubSheet() {
    $('v4SubBackdrop').classList.remove('open');
    $('v4SubSheet').classList.remove('open');
    syncBodyLock();
  }
  function openSubSheet(title, html, bindFn) {
    $('subSheetHeading').textContent = title;
    $('subSheetBody').innerHTML = html;
    $('subSheetBody').scrollTop = 0;
    if (bindFn) bindFn($('subSheetBody'));
    $('v4SubBackdrop').classList.add('open');
    $('v4SubSheet').classList.add('open');
    syncBodyLock();
  }

  function openAirportPicker() {
    const dict = t();
    const html = AIRPORTS.map((a) => `
      <button type="button" class="picker-item ${state.airport === a.code ? 'selected' : ''}" data-ap="${a.code}">
        <div>
          <span class="picker-item-title">${(dict.airports && dict.airports[a.code]) || a.code}</span>
          <span class="picker-item-sub">${a.full}</span>
        </div>
        <span class="picker-item-price">${a.hasRates ? 'USD ✓' : dict.sumQuoteBadge}</span>
      </button>
    `).join('');
    openSubSheet(dict.pickAirportTitle, html, (body) => {
      body.querySelectorAll('[data-ap]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.airport = btn.dataset.ap;
          renderDock();
          if ($('v4Sheet').classList.contains('open')) renderConfirmBody();
          closeSubSheet();
        });
      });
    });
  }

  function openDestPicker() {
    const dict = t();
    let html = `<div class="picker-group-label">${dict.trMetaRight}</div>`;
    html += POP_RATES.map((r) => {
      const tx = getDestText(r.id);
      const p = getActiveTransferRate(r);
      return `
        <button type="button" class="picker-item ${state.destId === r.id ? 'selected' : ''}" data-dest="${r.id}">
          <div>
            <span class="picker-item-title">${tx.name}</span>
            <span class="picker-item-sub">${tx.zone}</span>
          </div>
          <span class="picker-item-price">${p ? '$' + p : dict.sumQuoteBadge}</span>
        </button>
      `;
    }).join('');

    html += `<div class="picker-group-label">${dict.ldMetaRight}</div>`;
    html += LONG_DIST_RATES.map((r) => {
      const tx = getDestText(r.id);
      const p = getActiveTransferRate(r);
      return `
        <button type="button" class="picker-item ${state.destId === r.id ? 'selected' : ''}" data-dest="${r.id}">
          <div>
            <span class="picker-item-title">${tx.name}</span>
            <span class="picker-item-sub">${tx.zone}</span>
          </div>
          <span class="picker-item-price">${p ? 'US$' + p : dict.sumQuoteBadge}</span>
        </button>
      `;
    }).join('');

    html += `
      <button type="button" class="picker-item ${state.destId === 'custom' ? 'selected' : ''}" data-dest="custom">
        <div>
          <span class="picker-item-title">${dict.customDestOpt}</span>
          <span class="picker-item-sub">${dict.customDestSub}</span>
        </div>
        <span class="picker-item-price">${dict.sumQuoteBadge}</span>
      </button>
    `;
    openSubSheet(dict.pickDestTitle, html, (body) => {
      body.querySelectorAll('[data-dest]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.destId = btn.dataset.dest;
          if (state.destId !== 'custom') state.customDestLabel = '';
          renderDock();
          if ($('v4Sheet').classList.contains('open')) renderConfirmBody();
          closeSubSheet();
        });
      });
    });
  }

  function openTourPicker(forCruise) {
    const dict = t();
    const currentId = forCruise ? state.crTourId : state.exTourId;
    let html = '';
    if (forCruise) {
      html += `
        <button type="button" class="picker-item ${currentId === 'custom-driver' ? 'selected' : ''}" data-ptour="custom-driver">
          <div>
            <span class="picker-item-title">${dict.customDriverOption}</span>
            <span class="picker-item-sub">${state.crPort} · VIP</span>
          </div>
          <span class="picker-item-price">${dict.sumQuoteBadge}</span>
        </button>
      `;
    }
    const groups = [
      { key: 'islands',    label: dict.catIslands },
      { key: 'waterfalls', label: dict.catWaterfalls },
      { key: 'buggy',      label: dict.catBuggy },
      { key: 'city',       label: dict.catCity }
    ];
    groups.forEach((g) => {
      html += `<div class="picker-group-label">${g.label}</div>`;
      TOURS.filter((x) => x.cat === g.key).forEach((item) => {
        const tx = getTourText(item.id);
        html += `
          <button type="button" class="picker-item ${currentId === item.id ? 'selected' : ''}" data-ptour="${item.id}">
            <div>
              <span class="picker-item-title">${tx.title}</span>
              <span class="picker-item-sub">${tx.dur}</span>
            </div>
            <span class="picker-item-price">${formatTourPriceCompact(item.price)}</span>
          </button>
        `;
      });
    });
    if (!forCruise) {
      html += `<div class="picker-group-label">${dict.customKicker}</div>`;
      CUSTOM_TOURS.forEach((id) => {
        html += `
          <button type="button" class="picker-item ${currentId === id ? 'selected' : ''}" data-ptour="${id}">
            <div><span class="picker-item-title">${(dict.customTours && dict.customTours[id]) || id}</span></div>
            <span class="picker-item-price">${dict.sumQuoteBadge}</span>
          </button>
        `;
      });
    }
    openSubSheet(dict.pickTourTitle, html, (body) => {
      body.querySelectorAll('[data-ptour]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (forCruise) state.crTourId = btn.dataset.ptour;
          else state.exTourId = btn.dataset.ptour;
          renderDock();
          if ($('v4Sheet').classList.contains('open')) renderConfirmBody();
          closeSubSheet();
        });
      });
    });
  }

  function openCalendar(target) {
    state.calTarget = target;
    state.calMonthOffset = 0;
    renderCalendarSheet();
  }

  function renderCalendarSheet() {
    const dict = t();
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const viewDate = new Date(now.getFullYear(), now.getMonth() + state.calMonthOffset, 1);
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const monthTitle = viewDate.toLocaleDateString(dict.locale, { month: 'long', year: 'numeric' });
    const selectedIso = state.calTarget === 'tr' ? state.trDate : (state.calTarget === 'ex' ? state.exDate : state.crDate);

    let cells = '';
    for (let i = 0; i < firstDay; i++) cells += '<span></span>';
    for (let d = 1; d <= daysInMonth; d++) {
      const cellDate = new Date(year, month, d);
      const iso = formatLocalISO(year, month, d);
      const isPast = cellDate < todayStart;
      const isToday = cellDate.getTime() === todayStart.getTime();
      const isSel = selectedIso === iso;
      cells += `<button type="button" class="cal-day ${isToday ? 'today' : ''} ${isSel ? 'selected' : ''}" data-iso="${iso}" ${isPast ? 'disabled' : ''}>${d}</button>`;
    }

    const html = `
      <div class="cal-header">
        <button type="button" class="cal-nav" id="calPrev" ${state.calMonthOffset <= 0 ? 'disabled style="opacity:0.4;"' : ''}>‹</button>
        <div class="cal-month">${monthTitle}</div>
        <button type="button" class="cal-nav" id="calNext">›</button>
      </div>
      <div class="cal-weekdays">${dict.weekdays.map((w) => `<span>${w}</span>`).join('')}</div>
      <div class="cal-days">${cells}</div>
      <div class="cal-actions">
        <button type="button" class="cal-action-btn" id="calClearBtn">${dict.calClear}</button>
        <button type="button" class="cal-action-btn" id="calTodayBtn">${dict.calToday}</button>
      </div>
    `;

    openSubSheet(dict.pickDateTitle, html, (body) => {
      body.querySelector('#calPrev').addEventListener('click', () => {
        if (state.calMonthOffset > 0) { state.calMonthOffset--; renderCalendarSheet(); }
      });
      body.querySelector('#calNext').addEventListener('click', () => {
        state.calMonthOffset++; renderCalendarSheet();
      });
      const setDate = (val) => {
        if (state.calTarget === 'tr') state.trDate = val;
        else if (state.calTarget === 'ex') state.exDate = val;
        else state.crDate = val;
        renderDock();
        if ($('v4Sheet').classList.contains('open')) renderConfirmBody();
        closeSubSheet();
      };
      body.querySelectorAll('.cal-day:not(:disabled)').forEach((btn) => {
        btn.addEventListener('click', () => setDate(btn.dataset.iso));
      });
      body.querySelector('#calClearBtn').addEventListener('click', () => setDate(''));
      body.querySelector('#calTodayBtn').addEventListener('click', () => {
        setDate(formatLocalISO(now.getFullYear(), now.getMonth(), now.getDate()));
      });
    });
  }

  /* ===== BLOCK 8: MAIN CONFIRMATION SHEET ===== */
  function openConfirmSheet() {
    renderConfirmBody();
    $('sheetBody').scrollTop = 0;
    $('v4Backdrop').classList.add('open');
    $('v4Sheet').classList.add('open');
    syncBodyLock();
  }

  function renderConfirmBody() {
    const dict = t();
    $('sheetSendLabel').textContent = dict.sheetSendBtn;
    const body = $('sheetBody');

    if (state.mode === 'transfer') {
      $('sheetHeading').textContent = dict.sheetTitleTransfer;
      const ap = AIRPORTS.find((a) => a.code === state.airport) || AIRPORTS[0];
      const dest = getDestObj(state.destId);
      const destLabel = dest ? getDestText(dest.id).name : (state.customDestLabel || dict.customDestOpt);
      const rate = getActiveTransferRate(dest);
      const showWaitingNote = dest && dest.type === 'long' && state.tripType === 'rt';

      body.innerHTML = `
        <div class="dock-summary" style="margin-top:0;">
          <div class="dock-summary-label">
            <strong>${ap.code} ↔ ${destLabel}</strong>
            <span>${state.tripType === 'ow' ? dict.oneWayFull : dict.roundTripFull} · ${state.trPax} ${dict.lblPassengers.toLowerCase()}</span>
          </div>
          <div class="dock-summary-price ${rate ? '' : 'quote'}">${rate ? '$' + rate + ' USD' : dict.sumQuoteBadge}</div>
        </div>
        ${showWaitingNote ? `<div class="charter-note"><strong>${dict.ldNoteLabel}</strong> ${dict.ldNoteText}</div>` : ''}

        <div class="dock-row-2">
          <div>
            <span class="dock-label">${dict.lblAirport}</span>
            <button type="button" class="dock-trigger" id="shPickAp"><span>${ap.code}</span><span class="dock-trigger-sub">▾</span></button>
          </div>
          <div>
            <span class="dock-label">${dict.lblTripType}</span>
            <div class="seg-2">
              <button type="button" id="shOw" class="${state.tripType === 'ow' ? 'active' : ''}">${dict.oneWayShort}</button>
              <button type="button" id="shRt" class="${state.tripType === 'rt' ? 'active' : ''}">${dict.roundTripShort}</button>
            </div>
          </div>
        </div>

        <div class="field-group">
          <span class="dock-label">${dict.lblDestination}</span>
          <button type="button" class="dock-trigger" id="shPickDest"><span>${destLabel}</span><span class="dock-trigger-sub">▾</span></button>
        </div>

        <div class="dock-row-2">
          <div>
            <span class="dock-label">${dict.lblPassengers}</span>
            <div class="stepper">
              <button type="button" id="shPaxMinus">−</button>
              <span class="stepper-val">${state.trPax}</span>
              <button type="button" id="shPaxPlus">+</button>
            </div>
          </div>
          <div>
            <span class="dock-label">${dict.lblDateOpt}</span>
            <button type="button" class="dock-trigger" id="shPickDate"><span>${formatDisplayDate(state.trDate)}</span><span class="dock-trigger-sub">📅</span></button>
          </div>
        </div>

        <div class="field-group">
          <span class="dock-label">${dict.lblVehiclePref}</span>
          <div class="chip-wrap">
            ${dict.vehOpts.map((v, idx) => `<button type="button" class="toggle-chip ${state.trVehicleIdx === idx ? 'active' : ''}" data-veh="${idx}">${v}</button>`).join('')}
          </div>
        </div>

        <div class="field-group">
          <label class="dock-label" for="shFlightInput">${dict.lblFlightHotel}</label>
          <input id="shFlightInput" class="field-input" type="text" placeholder="${escapeAttr(dict.phFlightHotel)}" value="${escapeAttr(state.trFlightHotel)}" />
        </div>

        <div class="field-group" style="margin-bottom:4px;">
          <span class="dock-label">${dict.lblVipPerks}</span>
          <div class="chip-wrap">
            <button type="button" class="toggle-chip ${state.perks.baby ? 'active' : ''}" data-perk="baby">${dict.perkBaby}</button>
            <button type="button" class="toggle-chip ${state.perks.drinks ? 'active' : ''}" data-perk="drinks">${dict.perkDrinks}</button>
            <button type="button" class="toggle-chip ${state.perks.surf ? 'active' : ''}" data-perk="surf">${dict.perkSurf}</button>
          </div>
        </div>
      `;

      body.querySelector('#shPickAp').addEventListener('click', openAirportPicker);
      body.querySelector('#shPickDest').addEventListener('click', openDestPicker);
      body.querySelector('#shPickDate').addEventListener('click', () => openCalendar('tr'));
      body.querySelector('#shOw').addEventListener('click', () => { state.tripType = 'ow'; renderDock(); renderConfirmBody(); });
      body.querySelector('#shRt').addEventListener('click', () => { state.tripType = 'rt'; renderDock(); renderConfirmBody(); });
      body.querySelector('#shPaxMinus').addEventListener('click', () => { if (state.trPax > 1) { state.trPax--; renderDock(); renderConfirmBody(); } });
      body.querySelector('#shPaxPlus').addEventListener('click', () => {
        if (state.trPax < 50) {
          state.trPax++;
          const limit = dest ? dest.maxPax : 6;
          if (state.trPax > limit && state.trVehicleIdx === 0) state.trVehicleIdx = 2;
          renderDock();
          renderConfirmBody();
        }
      });
      body.querySelectorAll('[data-veh]').forEach((b) => b.addEventListener('click', () => {
        state.trVehicleIdx = Number(b.dataset.veh);
        renderDock();
        renderConfirmBody();
      }));
      body.querySelector('#shFlightInput').addEventListener('input', (e) => { state.trFlightHotel = e.target.value; });
      body.querySelectorAll('[data-perk]').forEach((b) => b.addEventListener('click', () => {
        const k = b.dataset.perk;
        state.perks[k] = !state.perks[k];
        b.classList.toggle('active', state.perks[k]);
      }));

    } else if (state.mode === 'excursion') {
      $('sheetHeading').textContent = dict.sheetTitleExcursion;
      const ex = getTourObj(state.exTourId) || TOURS[0];
      const exTitle = getTourText(ex.id).title;

      body.innerHTML = `
        <div class="dock-summary" style="margin-top:0;">
          <div class="dock-summary-label">
            <strong>${exTitle}</strong>
            <span>${state.exPax} ${dict.lblGuests.toLowerCase()} · ${formatDisplayDate(state.exDate)}</span>
          </div>
          <div class="dock-summary-price ${ex.price ? '' : 'quote'}">${formatTourPrice(ex.price)}</div>
        </div>
        ${ex.id === 'fishing-private' ? `<div class="charter-note">${dict.charterNoteHtml}</div>` : ''}

        <div class="field-group">
          <span class="dock-label">${dict.lblSelectTour}</span>
          <button type="button" class="dock-trigger" id="shPickExTour"><span>${exTitle}</span><span class="dock-trigger-sub">▾</span></button>
        </div>

        <div class="dock-row-2">
          <div>
            <span class="dock-label">${dict.lblGuests}</span>
            <div class="stepper">
              <button type="button" id="shExMinus">−</button>
              <span class="stepper-val">${state.exPax}</span>
              <button type="button" id="shExPlus">+</button>
            </div>
          </div>
          <div>
            <span class="dock-label">${dict.lblDateOpt}</span>
            <button type="button" class="dock-trigger" id="shExDate"><span>${formatDisplayDate(state.exDate)}</span><span class="dock-trigger-sub">📅</span></button>
          </div>
        </div>

        <div class="field-group">
          <label class="dock-label" for="shExPickup">${dict.lblPickupHotel}</label>
          <input id="shExPickup" class="field-input" type="text" placeholder="${escapeAttr(dict.phPickupHotel)}" value="${escapeAttr(state.exPickup)}" />
          <div class="chip-wrap" style="margin-top:8px;">
            <button type="button" class="toggle-chip" data-quick-pick="Puerto Plata / Playa Dorada">Puerto Plata</button>
            <button type="button" class="toggle-chip" data-quick-pick="Sosúa / Cabarete">Sosúa / Cabarete</button>
            <button type="button" class="toggle-chip" data-quick-pick="Amber Cove">Amber Cove</button>
            <button type="button" class="toggle-chip" data-quick-pick="Taíno Bay">Taíno Bay</button>
          </div>
        </div>
      `;

      body.querySelector('#shPickExTour').addEventListener('click', () => openTourPicker(false));
      body.querySelector('#shExDate').addEventListener('click', () => openCalendar('ex'));
      body.querySelector('#shExMinus').addEventListener('click', () => { if (state.exPax > 1) { state.exPax--; renderDock(); renderConfirmBody(); } });
      body.querySelector('#shExPlus').addEventListener('click', () => { if (state.exPax < 30) { state.exPax++; renderDock(); renderConfirmBody(); } });
      const inp = body.querySelector('#shExPickup');
      inp.addEventListener('input', (e) => { state.exPickup = e.target.value; });
      body.querySelectorAll('[data-quick-pick]').forEach((b) => b.addEventListener('click', () => {
        state.exPickup = b.dataset.quickPick;
        inp.value = state.exPickup;
      }));

    } else {
      $('sheetHeading').textContent = dict.sheetTitleCruise;
      const cr = state.crTourId === 'custom-driver' ? null : getTourObj(state.crTourId);
      const crTitle = cr ? getTourText(cr.id).title : dict.customDriverOption;

      body.innerHTML = `
        <div class="dock-summary" style="margin-top:0;">
          <div class="dock-summary-label">
            <strong>${state.crPort} · ${crTitle}</strong>
            <span>${state.crPax} ${dict.lblGuests.toLowerCase()} · ${formatDisplayDate(state.crDate)}</span>
          </div>
          <div class="dock-summary-price ${(cr && cr.price) ? '' : 'quote'}">${(cr && cr.price) ? formatTourPrice(cr.price) : dict.sumQuoteBadge}</div>
        </div>
        ${(cr && cr.id === 'fishing-private') ? `<div class="charter-note">${dict.charterNoteHtml}</div>` : ''}

        <div class="field-group">
          <span class="dock-label">${dict.lblCruisePort}</span>
          <div class="seg-2">
            <button type="button" id="shPortAmber" class="${state.crPort === 'Amber Cove' ? 'active' : ''}">Amber Cove</button>
            <button type="button" id="shPortTaino" class="${state.crPort === 'Taíno Bay' ? 'active' : ''}">Taíno Bay</button>
          </div>
        </div>

        <div class="field-group">
          <span class="dock-label">${dict.lblCruiseService}</span>
          <button type="button" class="dock-trigger" id="shPickCrTour"><span>${crTitle}</span><span class="dock-trigger-sub">▾</span></button>
        </div>

        <div class="dock-row-2">
          <div>
            <span class="dock-label">${dict.lblGuests}</span>
            <div class="stepper">
              <button type="button" id="shCrMinus">−</button>
              <span class="stepper-val">${state.crPax}</span>
              <button type="button" id="shCrPlus">+</button>
            </div>
          </div>
          <div>
            <span class="dock-label">${dict.lblDateOpt}</span>
            <button type="button" class="dock-trigger" id="shCrDate"><span>${formatDisplayDate(state.crDate)}</span><span class="dock-trigger-sub">📅</span></button>
          </div>
        </div>

        <div class="field-group">
          <label class="dock-label" for="shCrShip">${dict.lblShipName}</label>
          <input id="shCrShip" class="field-input" type="text" placeholder="${escapeAttr(dict.phShipName)}" value="${escapeAttr(state.crShip)}" />
        </div>

        <div class="field-group" style="margin-bottom:4px;">
          <label class="dock-label" for="shCrTime">${dict.lblPortTime}</label>
          <input id="shCrTime" class="field-input" type="text" placeholder="${escapeAttr(dict.phPortTime)}" value="${escapeAttr(state.crTime)}" />
        </div>
      `;

      body.querySelector('#shPortAmber').addEventListener('click', () => { state.crPort = 'Amber Cove'; renderDock(); renderConfirmBody(); });
      body.querySelector('#shPortTaino').addEventListener('click', () => { state.crPort = 'Taíno Bay'; renderDock(); renderConfirmBody(); });
      body.querySelector('#shPickCrTour').addEventListener('click', () => openTourPicker(true));
      body.querySelector('#shCrDate').addEventListener('click', () => openCalendar('cr'));
      body.querySelector('#shCrMinus').addEventListener('click', () => { if (state.crPax > 1) { state.crPax--; renderDock(); renderConfirmBody(); } });
      body.querySelector('#shCrPlus').addEventListener('click', () => { if (state.crPax < 30) { state.crPax++; renderDock(); renderConfirmBody(); } });
      body.querySelector('#shCrShip').addEventListener('input', (e) => { state.crShip = e.target.value; });
      body.querySelector('#shCrTime').addEventListener('input', (e) => { state.crTime = e.target.value; });
    }
  }

  /* ===== BLOCK 9: DUAL-LANGUAGE WHATSAPP MESSAGE BUILDER ===== */
  function buildWhatsAppMessage() {
    const lang = state.lang;

    function composeFor(L) {
      const d = t(L);
      if (state.mode === 'transfer') {
        const ap = AIRPORTS.find((a) => a.code === state.airport) || AIRPORTS[0];
        const dest = getDestObj(state.destId);
        const destName = dest ? getDestText(dest.id, L).name : (state.customDestLabel || d.customDestOpt);
        const rate = getActiveTransferRate(dest);
        const tripLabel = state.tripType === 'ow' ? d.oneWayFull : d.roundTripFull;
        const veh = d.vehOpts[state.trVehicleIdx] || d.vehOpts[0];
        const capNote = (dest && dest.type === 'long') ? 'Minivan 7–8 pax' : 'Minivan 1–6 pax';
        const perksList = [];
        if (state.perks.baby) perksList.push(d.perkBaby);
        if (state.perks.drinks) perksList.push(d.perkDrinks);
        if (state.perks.surf) perksList.push(d.perkSurf);

        const lines = [
          d.waGreetTransfer,
          `• ${d.lblAirport}: ${ap.full}`,
          `• ${d.lblDestination}: ${destName}`,
          `• ${d.lblTripType}: ${tripLabel}`,
          `• ${d.lblPassengers}: ${state.trPax}`,
          `• ${d.waVehicleLbl}: ${veh}`,
          `• ${d.waRateLbl}: ${rate ? '$' + rate + ' USD (' + capNote + ')' : d.sumQuoteSub}`
        ];
        if (state.trDate) lines.push(`• ${d.waDateLbl}: ${state.trDate}`);
        if (state.trFlightHotel.trim()) lines.push(`• ${d.waFlightLbl}: ${state.trFlightHotel.trim()}`);
        if (perksList.length) lines.push(`• VIP: ${perksList.join(', ')}`);
        return lines.join('\n');
      }

      if (state.mode === 'excursion') {
        const ex = getTourObj(state.exTourId) || TOURS[0];
        const title = getTourText(ex.id, L).title;
        const lines = [
          d.waGreetExcursion,
          `• ${d.waExcursionLbl}: ${title}`,
          `• ${d.lblGuests}: ${state.exPax}`,
          `• ${d.waRefRateLbl}: ${ex.price ? formatTourPrice(ex.price, L) : d.sumQuoteSub}`
        ];
        if (state.exDate) lines.push(`• ${d.waDateLbl}: ${state.exDate}`);
        if (state.exPickup.trim()) lines.push(`• ${d.waPickupLbl}: ${state.exPickup.trim()}`);
        return lines.join('\n');
      }

      const cr = state.crTourId === 'custom-driver' ? null : getTourObj(state.crTourId);
      const crTitle = cr ? getTourText(cr.id, L).title : d.customDriverOption;
      const lines = [
        d.waGreetCruise,
        `• ${d.lblCruisePort}: ${state.crPort}`,
        `• ${d.waServiceLbl}: ${crTitle}`,
        `• ${d.lblGuests}: ${state.crPax}`,
        `• ${d.waRefRateLbl}: ${(cr && cr.price) ? formatTourPrice(cr.price, L) : d.sumQuoteSub}`
      ];
      if (state.crDate) lines.push(`• ${d.waDateLbl}: ${state.crDate}`);
      if (state.crShip.trim()) lines.push(`• ${d.waShipLbl}: ${state.crShip.trim()}`);
      if (state.crTime.trim()) lines.push(`• ${d.waPortTimeLbl}: ${state.crTime.trim()}`);
      return lines.join('\n');
    }

    const primary = composeFor(lang);
    if (lang === 'es' || !LANGS.es) return primary;
    const esSummary = composeFor('es');
    return `${primary}\n\n--- Resumen en Español para Lic. Pablo Alcequiez ---\n${esSummary}`;
  }

  function openWhatsApp(customText) {
    const text = customText || buildWhatsAppMessage();
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  }

  /* ===== BLOCK 10: EVENT BINDINGS & INIT ===== */
  function bindEvents() {
    document.querySelectorAll('.dock-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.mode = btn.dataset.mode;
        renderDock();
      });
    });

    $('btnPickAirport').addEventListener('click', openAirportPicker);
    $('btnPickDest').addEventListener('click', openDestPicker);
    $('btnPickTour').addEventListener('click', () => openTourPicker(false));
    $('btnPickCruiseTour').addEventListener('click', () => openTourPicker(true));
    $('btnPickTrDate').addEventListener('click', () => openCalendar('tr'));
    $('btnPickExDate').addEventListener('click', () => openCalendar('ex'));
    $('btnPickCrDate').addEventListener('click', () => openCalendar('cr'));

    $('dockOneWay').addEventListener('click', () => { state.tripType = 'ow'; renderDock(); });
    $('dockRoundTrip').addEventListener('click', () => { state.tripType = 'rt'; renderDock(); });

    $('trPaxMinus').addEventListener('click', () => { if (state.trPax > 1) { state.trPax--; renderDock(); } });
    $('trPaxPlus').addEventListener('click', () => {
      if (state.trPax < 50) {
        state.trPax++;
        const dest = getDestObj(state.destId);
        const limit = dest ? dest.maxPax : 6;
        if (state.trPax > limit && state.trVehicleIdx === 0) state.trVehicleIdx = 2;
        renderDock();
      }
    });
    $('exPaxMinus').addEventListener('click', () => { if (state.exPax > 1) { state.exPax--; renderDock(); } });
    $('exPaxPlus').addEventListener('click', () => { if (state.exPax < 30) { state.exPax++; renderDock(); } });
    $('crPaxMinus').addEventListener('click', () => { if (state.crPax > 1) { state.crPax--; renderDock(); } });
    $('crPaxPlus').addEventListener('click', () => { if (state.crPax < 30) { state.crPax++; renderDock(); } });

    $('dockPortAmber').addEventListener('click', () => { state.crPort = 'Amber Cove'; renderDock(); });
    $('dockPortTaino').addEventListener('click', () => { state.crPort = 'Taíno Bay'; renderDock(); });

    $('dockContinueBtn').addEventListener('click', openConfirmSheet);
    $('mobileDockBtn').addEventListener('click', openConfirmSheet);
    $('headerWaBtn').addEventListener('click', openConfirmSheet);

    $('tblOneWay').addEventListener('click', () => { state.tblTripType = 'ow'; renderRatesTable(); });
    $('tblRoundTrip').addEventListener('click', () => { state.tblTripType = 'rt'; renderRatesTable(); });

    document.querySelectorAll('[data-open-port]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.mode = 'cruise';
        state.crPort = btn.dataset.openPort;
        renderDock();
        openConfirmSheet();
      });
    });

    $('fleetQuoteBtn').addEventListener('click', () => {
      const idxMap = { minivan: 0, suv: 1, hiace: 2, coach: 3 };
      state.mode = 'transfer';
      state.trVehicleIdx = idxMap[state.activeFleetId] || 0;
      renderDock();
      openConfirmSheet();
    });

    $('fleetPrevBtn').addEventListener('click', () => stepFleet(-1));
    $('fleetNextBtn').addEventListener('click', () => stepFleet(1));

    const stage = $('fleetStage');
    if (stage) {
      let startX = 0, startY = 0, tracking = false;
      stage.addEventListener('touchstart', (e) => {
        if (e.touches.length !== 1) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        tracking = true;
      }, { passive: true });
      stage.addEventListener('touchend', (e) => {
        if (!tracking || !e.changedTouches.length) return;
        tracking = false;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          stepFleet(dx < 0 ? 1 : -1);
        }
      }, { passive: true });
    }

    $('sheetSendWaBtn').addEventListener('click', () => openWhatsApp());
    $('sheetCloseBtn').addEventListener('click', closeMainSheet);
    $('v4Backdrop').addEventListener('click', closeMainSheet);
    $('subSheetCloseBtn').addEventListener('click', closeSubSheet);
    $('v4SubBackdrop').addEventListener('click', closeSubSheet);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if ($('v4SubSheet').classList.contains('open')) closeSubSheet();
        else if ($('v4Sheet').classList.contains('open')) closeMainSheet();
      }
    });

    document.addEventListener('contextmenu', (e) => {
      if (e.target.tagName === 'IMG') e.preventDefault();
    });
    document.addEventListener('dragstart', (e) => {
      if (e.target.tagName === 'IMG') e.preventDefault();
    });
  }

  $('yr').textContent = new Date().getFullYear();
  initLanguageControls();
  bindEvents();
  applyLang();
})();