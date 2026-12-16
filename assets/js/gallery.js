// =====================================================================
// Field gallery data
// Edit this list to add / change locations and photos.
//   x, y   : marker position on the map, in % of the map width / height
//   label  : which side of the marker the name is shown ("left" | "right")
//   photos : each photo has src, title and caption (+ titleZh / captionZh for 中文)
//   region : which map tab the location belongs to (default "taiwan")
// =====================================================================

// Map tabs. Each region has its own outline map (made with the same projection method).
const REGIONS = [
  { id: 'taiwan', name: 'Taiwan', zh: '臺灣', map: 'assets/img/taiwan.svg', ratio: 560 / 759, zoom: 2.0 },
  { id: 'nz', name: 'New Zealand', zh: '紐西蘭', map: 'assets/img/nz.svg', ratio: 560 / 621, zoom: 3.0 },
];

const GALLERY = [
  {
    id: 'shihcheng',
    name: 'Shihcheng, Yilan',
    zh: '宜蘭石城',
    subtitle: 'Hsuehshan Range · Oligocene Tatungshan Formation',
    subtitleZh: '雪山山脈 · 漸新世大桶山層',
    x: 93.1, y: 11.7, label: 'left',
    photos: [
      { src: 'assets/img/gallery/shihcheng-1.jpg', title: 'Differential erosion',
        caption: 'Resistant sandstone beds of the Oligocene Tatungshan Formation stand out above the softer argillite, sculpted by differential erosion along the coast.',
        titleZh: '差異侵蝕', captionZh: '漸新世大桶山層中較堅硬的砂岩層，經海岸差異侵蝕後突出於較軟的硬頁岩之上。' },
      { src: 'assets/img/gallery/shihcheng-2.jpg', title: 'Small-scale strike-slip fault',
        caption: 'A small-scale strike-slip fault cutting across the abrasion platform.',
        titleZh: '小尺度平移斷層', captionZh: '切過海蝕平台的小尺度平移斷層。' },
      { src: 'assets/img/gallery/shihcheng-3.jpg', title: 'Small-scale strike-slip offset',
        caption: 'Bedding on the abrasion platform displaced by small-scale strike-slip faulting.',
        titleZh: '小尺度平移錯動', captionZh: '海蝕平台上的地層被小尺度平移斷層錯開。' },
    ],
  },
  {
    id: 'taroko',
    name: 'Taroko Gorge, Hualien',
    zh: '花蓮太魯閣',
    subtitle: 'Tailuko Belt · Coseismic landslides of the 2024 Hualien earthquake',
    subtitleZh: '太魯閣帶 · 2024 年 0403 花蓮地震同震山崩',
    x: 81.7, y: 34.4, label: 'left',
    photos: [
      { src: 'assets/img/gallery/taroko-1.jpg', title: 'Coseismic landslide',
        caption: 'A large landslide scar on the steep walls of Taroko Gorge, triggered by the April 3, 2024 Hualien earthquake. An RTK GNSS receiver stands in the foreground.',
        titleZh: '同震山崩', captionZh: '2024 年 4 月 3 日花蓮地震於太魯閣峽谷陡峭岩壁上誘發的大型崩塌，前景為 RTK GNSS 接收器。' },
      { src: 'assets/img/gallery/taroko-2.jpg', title: 'Landslide debris on the highway',
        caption: 'Rockfall debris buries the road while excavators clear the highway after the earthquake.',
        titleZh: '公路上的崩落物', captionZh: '落石堆滿道路，怪手正於震後清理公路。' },
      { src: 'assets/img/gallery/taroko-3.jpg', title: 'RTK survey',
        caption: 'Setting up an RTK GNSS survey near the entrance of Taroko Gorge.',
        titleZh: 'RTK 測量', captionZh: '於太魯閣峽谷入口附近架設 RTK GNSS 進行測量。' },
    ],
  },
  {
    id: 'lanyu',
    name: 'Lanyu Island',
    zh: '蘭嶼',
    subtitle: 'Northern Luzon Arc · Volcanic island',
    subtitleZh: '呂宋島弧北段 · 火山島',
    x: 79.3, y: 93.3, label: 'left',
    photos: [
      { src: 'assets/img/gallery/lanyu-1.jpg', title: 'Xiaotianchi',
        caption: 'The crater landform of Xiaotianchi remains relatively intact, indicating that it is geologically young. Its morphology is characteristic of a volcanic ring.',
        titleZh: '小天池', captionZh: '小天池的火山口地形保持相對完整，顯示其年齡年輕；其地形特徵指示為火山環（volcanic ring）。' },
      { src: 'assets/img/gallery/lanyu-3.jpg', title: 'Xiaotianchi',
        caption: 'Field discussion at Xiaotianchi.',
        titleZh: '小天池', captionZh: '於小天池進行野外討論。' },
      { src: 'assets/img/gallery/lanyu-2.jpg', title: 'Lahar Deposits',
        caption: 'Stratified lahar deposits dipping away from the crater. The presence of zeolite indicates deposition in a shallow-marine environment.',
        titleZh: '火山泥流（lahar）堆積', captionZh: '成層的火山泥流堆積，岩層朝火山口外傾斜；沸石的出現顯示其為淺海沉積。' },
      { src: 'assets/img/gallery/lanyu-4.jpg', title: 'Multi-phase Volcanic Sequence',
        caption: 'Alternating lahar, lava-flow and pyroclastic-flow deposits recording multiple eruptive phases, all dipping outward from the volcanic center. Note the person at the base for scale.',
        titleZh: '多期火山堆積序列', captionZh: '可見火山泥流（lahar）、熔岩流（lava flow）與火山碎屑流（pyroclastic flow）交替出現，記錄多期火山活動，岩層皆由火山中心向外傾斜。底部人物可作為比例尺。' },
    ],
  },
  {
    id: 'liuchiu',
    name: 'Liuchiu Island',
    zh: '小琉球',
    subtitle: 'Offshore SW Taiwan · Liuchiu Mudstone and coral-reef limestone',
    subtitleZh: '臺灣西南外海 · 琉球泥岩與珊瑚礁石灰岩',
    x: 38.6, y: 85.0, label: 'left',
    photos: [
      { src: 'assets/img/gallery/liuchiu-1.jpg', title: 'Angular unconformity above the Liuchiu Mudstone',
        caption: 'An angular unconformity separates the Pliocene mudstone from the overlying limestone. The exposed erosion surface records the uplift history of the island.',
        titleZh: '琉球泥岩交角不整合面', captionZh: '上新世泥岩與石灰岩層之間存在交角不整合，可見侵蝕面，顯示其抬升歷史。' },
      { src: 'assets/img/gallery/liuchiu-2.jpg', title: 'Liuchiu Mudstone',
        caption: 'Bluish-gray mudstone.',
        titleZh: '琉球泥岩', captionZh: '青灰色泥岩。' },
      { src: 'assets/img/gallery/liuchiu-3.jpg', title: 'Uplifted bedrock at Sanlong Temple',
        caption: 'Uplifted bedrock exposed on the slope beneath Sanlong Temple.',
        titleZh: '三隆宮底岩抬升', captionZh: '三隆宮下方邊坡出露的抬升底岩。' },
    ],
  },
  {
    id: 'penghu',
    name: 'Penghu Islands',
    zh: '澎湖',
    subtitle: 'Taiwan Strait · Miocene basaltic lava flows',
    subtitleZh: '臺灣海峽 · 中新世玄武岩熔岩流',
    x: 11.4, y: 50.2, label: 'right',
    photos: [
      { src: 'assets/img/gallery/penghu-pillow-lava.jpg', title: 'Shallow-water pillow lava, Jinguitou',
        caption: 'A thick lava flow entered shallow water, and contact with the water produced pillow lava. A lateritized lava flow is exposed alongside.',
        titleZh: '金龜頭：淺水環境形成的枕狀熔岩', captionZh: '厚層熔岩流（lava flow）流經淺水環境，與水接觸後形成枕狀熔岩（pillow lava）；旁邊亦可見紅土化的熔岩流。' },
      { src: 'assets/img/gallery/penghu-shili.jpg', title: 'Alkali basalt, Shamaoshan',
        caption: 'Dense alkali basalt with few vesicles, showing columnar jointing.',
        titleZh: '紗帽山鹼性玄武岩', captionZh: '氣孔較少、質地緻密，並呈現柱狀節理。' },
      { src: 'assets/img/gallery/penghu-jiangmei.jpg', title: 'Multiple lava flows, Jiangmei',
        caption: 'At least two lava flows are exposed. A well-developed red soil formed on top of the first flow and is covered by a thin layer of volcanic ash.',
        titleZh: '講美多期熔岩流', captionZh: '可見至少兩期熔岩流（lava flow），第一期熔岩流上部發育良好的紅土，並有薄層火山灰覆蓋。' },
    ],
  },
  {
    id: 'biexi',
    name: 'Biexi River',
    zh: '鱉溪',
    subtitle: 'Coastal Range · Lichi Mélange',
    subtitleZh: '海岸山脈 · 利吉混同層',
    x: 70.0, y: 66.9, label: 'right',
    photos: [
      { src: 'assets/img/gallery/biexi-1.jpg', title: 'Lichi Formation outcrop',
        caption: 'Bedding is indistinct, and igneous rock fragments are occasionally found within the outcrop.',
        titleZh: '利吉層露頭', captionZh: '層理不明顯，其中偶見火成岩碎塊。' },
      { src: 'assets/img/gallery/biexi-2.jpg', title: 'Small-scale chevron fold in the Lichi Formation',
        caption: '',
        titleZh: '利吉層中的小尺度尖稜褶皺（chevron fold）', captionZh: '' },
    ],
  },
  {
    id: 'scih',
    name: 'Southern Cross-Island Highway',
    zh: '南橫公路',
    subtitle: 'Eastern Central Range · Yuli and Tailuko Belts',
    subtitleZh: '中央山脈東翼 · 玉里帶與太魯閣帶',
    x: 61.4, y: 61.6, label: 'left',
    photos: [
      { src: 'assets/img/gallery/scih-qingshui-outcrop.jpg', title: 'Qingshui River outcrop',
        caption: 'This outcrop of the Yuli Belt consists mainly of black schist, siliceous schist and metasandstone, and displays S–C structures and multiple generations of foliation.',
        titleZh: '清水溪露頭', captionZh: '屬玉里帶，主要由黑色片岩、矽質片岩與變質砂岩組成，露頭可見 S–C 構造與多期葉理。' },
      { src: 'assets/img/gallery/scih-qingshui-fold.jpg', title: 'Fold at the Qingshui River outcrop',
        caption: 'A parasitic fold within a regional-scale fold in the Yuli Belt.',
        titleZh: '清水溪露頭的褶皺', captionZh: '此為玉里帶區域尺度褶皺中的寄生褶皺。' },
      { src: 'assets/img/gallery/scih-3.jpg', title: 'Abundant quartz veins in black schist',
        caption: 'Black schist of the Tailuko Belt containing abundant quartz veins. The abundance and deformation of the veins indicate that the rock has undergone intense shearing.',
        titleZh: '黑色片岩中含大量石英脈', captionZh: '屬太魯閣帶，黑色片岩中含大量石英脈；石英脈的大量出現與變形，指示其曾受強烈剪切作用。' },
      { src: 'assets/img/gallery/scih-4.jpg', title: 'Mylonite in the Yuli–Tailuko shear zone',
        caption: 'Mylonite from the shear zone at the contact between the Yuli and Tailuko Belts. Numerous plastically deformed quartz veins indicate sinistral (left-lateral) shear. Pen for scale.',
        titleZh: '玉里帶與太魯閣帶接觸帶的糜稜岩', captionZh: '位於玉里帶與太魯閣帶接觸的剪切帶，糜稜岩中可見大量呈塑性變形的石英脈，指示左移剪切。以筆作為比例尺。' },
    ],
  },
  // ---------------- New Zealand ----------------
  {
    id: 'nz-wellington-fault',
    region: 'nz',
    name: 'Harcourt Park, Upper Hutt',
    zh: '哈考特公園',
    subtitle: 'Wellington Fault · Fault scarp',
    subtitleZh: '威靈頓斷層 · 斷層崖',
    x: 45.3, y: 58.1, label: 'left',
    photos: [
      { src: 'assets/img/gallery/nz-harcourt.jpg', title: 'Wellington Fault scarp',
        caption: 'The slope here is the scarp of the Wellington Fault, one of the major active faults in the southern North Island. The fault is predominantly right-lateral and runs along the northwestern side of the Hutt Valley through Wellington City.',
        titleZh: '威靈頓斷層崖', captionZh: '此處坡地為威靈頓斷層的斷層崖。威靈頓斷層是紐西蘭北島南部主要的活動斷層之一，以右移為主，沿哈特河谷西北側延伸並穿過威靈頓市區。' },
    ],
  },
  {
    id: 'nz-wairarapa',
    region: 'nz',
    name: 'Wairarapa Fault, Featherston',
    zh: 'Wairarapa 斷層',
    subtitle: 'Wairarapa Fault · 1855 Wairarapa earthquake',
    subtitleZh: 'Wairarapa 斷層 · 1855 年 Wairarapa 地震',
    x: 50.6, y: 60.0, label: 'right',
    photos: [
      { src: 'assets/img/gallery/nz-wairarapa-1.jpg', title: 'Offset stream channels',
        caption: 'Stream channels are offset right-laterally across the Wairarapa Fault. As the fault moved, older channels were abandoned and preserved beside the modern stream. The displacement is remarkable: the 1855 Wairarapa earthquake alone offset the stream by about 18 m.',
        titleZh: '錯位的河道', captionZh: '河道通過 Wairarapa 斷層處呈右移錯位。隨著斷層活動，舊河道被遺棄並保留在現代河道旁。錯動量相當驚人，1855 年 Wairarapa 地震單次即造成約 18 m 的錯位。' },
      { src: 'assets/img/gallery/nz-wairarapa-2.jpg', title: 'Offset stream channels (interpreted)',
        caption: 'Stream channels are offset right-laterally across the Wairarapa Fault. As the fault moved, older channels were abandoned and preserved beside the modern stream. The displacement is remarkable: the 1855 Wairarapa earthquake alone offset the stream by about 18 m. Compare with the unannotated photo above.',
        titleZh: '錯位的河道（判釋）', captionZh: '河道通過 Wairarapa 斷層處呈右移錯位。隨著斷層活動，舊河道被遺棄並保留在現代河道旁。錯動量相當驚人，1855 年 Wairarapa 地震單次即造成約 18 m 的錯位。可與上方未標註的照片對照。' },
    ],
  },
  {
    id: 'nz-wainuiomata',
    region: 'nz',
    name: 'Wainuiomata Coast',
    zh: 'Wainuiomata 海岸',
    subtitle: 'South Wellington coast · MIS 5e marine terrace',
    subtitleZh: '威靈頓南岸 · MIS 5e 海階',
    x: 41.6, y: 68.4, label: 'left',
    photos: [
      { src: 'assets/img/gallery/nz-wainuiomata.jpg', title: 'MIS 5e marine terrace',
        caption: 'The Last Interglacial (MIS 5e, ~125 ka) marine terrace along the south Wellington coast records long-term tectonic uplift.',
        titleZh: 'MIS 5e 海階', captionZh: '威靈頓南岸的末次間冰期（MIS 5e，約 12.5 萬年前）海階，記錄了長期的構造抬升。' },
    ],
  },
];

// =====================================================================
// Rendering: map → click a marker → zoom in + side panel with photo cards
// =====================================================================
(function () {
  const stage = document.getElementById('gallery-stage');
  const map = document.getElementById('gallery-map');
  const panel = document.getElementById('site-panel');
  if (!stage || !map || !panel) return;

  const tabs = document.getElementById('region-tabs');
  const mapImg = map.querySelector('.map-base');
  let region = REGIONS[0];       // current map tab
  const regionOf = (site) => site.region || 'taiwan';
  const mobile = () => window.matchMedia('(max-width: 760px)').matches;

  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let current = null;
  const markers = {};
  const isZh = () => document.documentElement.lang.startsWith('zh');
  const nameOf = (site) => (isZh() ? site.zh : site.name);

  // ---- Size and centre the map inside the stage ----
  let base = { left: 0, top: 0, w: 0, h: 0 };
  function layout() {
    const sw = stage.clientWidth;
    const sh = mobile() ? sw / region.ratio : stage.clientHeight;
    let h = sh - (mobile() ? 0 : 40);
    let w = h * region.ratio;
    if (w > sw) { w = sw; h = w / region.ratio; }
    base = { left: (sw - w) / 2, top: (sh - h) / 2, w, h };
    if (mobile()) stage.style.setProperty('--map-h', sh + 'px');
    zoomTo(current, false);
  }

  // ---- Zoom so the selected marker sits in the centre of the map area ----
  // Zoom by resizing the map (not CSS scale) so the SVG stays sharp
  function zoomTo(site, animate = true) {
    map.classList.toggle('no-anim', !animate);
    let box = { left: base.left, top: base.top, w: base.w, h: base.h };
    if (site) {
      const sw = stage.clientWidth;
      const sh = mobile() ? sw / region.ratio : stage.clientHeight;
      const cx = mobile() ? sw / 2 : sw * 0.24;   // centre of the map area (left of the panel)
      const cy = sh / 2;
      const w = base.w * region.zoom, h = base.h * region.zoom;
      box = { left: cx - (site.x / 100) * w, top: cy - (site.y / 100) * h, w, h };
    }
    Object.assign(map.style, {
      left: box.left + 'px', top: box.top + 'px', width: box.w + 'px', height: box.h + 'px',
    });
  }

  function renderPanel(site) {
    const zh = isZh();
    panel.querySelector('.panel-name').textContent = zh ? site.zh : site.name;
    panel.querySelector('.panel-zh').textContent = zh ? site.name : site.zh;
    panel.querySelector('.panel-sub').textContent = zh ? (site.subtitleZh || site.subtitle) : site.subtitle;
    panel.querySelector('.photo-cards').innerHTML = site.photos.map((p) => {
      const title = zh ? (p.titleZh || p.title) : p.title;
      const caption = zh ? (p.captionZh || p.caption) : p.caption;
      return `
      <figure class="photo-card">
        <img src="${esc(p.src)}" alt="${esc(title)}" loading="lazy">
        <figcaption>
          <span class="photo-card-title">${esc(title)}</span>
          ${caption ? `<span class="photo-card-text">${esc(caption)}</span>` : ''}
        </figcaption>
      </figure>`;
    }).join('');
  }

  function select(site) {
    current = site;
    stage.classList.add('is-open');
    Object.values(markers).forEach((m) => m.classList.toggle('is-active', m === markers[site.id]));
    renderPanel(site);
    panel.hidden = false;
    panel.scrollTop = 0;
    void panel.offsetWidth;            // force layout so the slide-in transition runs
    panel.classList.add('is-visible');
    zoomTo(site);
    if (mobile()) setTimeout(() => panel.scrollIntoView({ behavior: 'smooth', block: 'start' }), 350);
  }

  function close() {
    current = null;
    stage.classList.remove('is-open');
    Object.values(markers).forEach((m) => m.classList.remove('is-active'));
    panel.classList.remove('is-visible');
    setTimeout(() => { if (!current) panel.hidden = true; }, 400);
    zoomTo(null);
  }

  // ---- Markers for the current region ----
  function buildMarkers() {
    Object.values(markers).forEach((m) => m.remove());
    Object.keys(markers).forEach((k) => delete markers[k]);
    GALLERY.filter((site) => regionOf(site) === region.id).forEach(addMarker);
  }

  function addMarker(site) {
    const m = document.createElement('button');
    m.type = 'button';
    m.className = `map-marker label-${site.label}`;
    m.style.left = site.x + '%';
    m.style.top = site.y + '%';
    m.setAttribute('aria-label', `${site.name}: ${site.photos.length} photos`);
    m.innerHTML = `<span class="map-dot"></span><span class="map-label">${esc(nameOf(site))}</span>`;
    m.addEventListener('click', () => (current === site ? close() : select(site)));
    map.appendChild(m);
    markers[site.id] = m;
  }

  // ---- Region tabs ----
  const tabButtons = REGIONS.map((r) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'region-tab';
    b.setAttribute('role', 'tab');
    b.textContent = isZh() ? r.zh : r.name;
    b.addEventListener('click', () => switchRegion(r));
    tabs.appendChild(b);
    return b;
  });

  function switchRegion(r) {
    if (r === region) return;
    if (current) { current = null; stage.classList.remove('is-open'); panel.classList.remove('is-visible'); panel.hidden = true; }
    region = r;
    tabButtons.forEach((b, i) => { const on = REGIONS[i] === r; b.classList.toggle('is-active', on); b.setAttribute('aria-selected', on); });
    mapImg.src = r.map;
    mapImg.alt = `Map of ${r.name} showing fieldwork locations`;
    buildMarkers();
    layout();
  }

  tabButtons[0].classList.add('is-active');
  tabButtons[0].setAttribute('aria-selected', 'true');
  buildMarkers();

  panel.querySelector('.panel-close').addEventListener('click', close);

  // Language switch: update marker labels and the open panel
  document.addEventListener('langchange', () => {
    GALLERY.forEach((site) => { if (markers[site.id]) markers[site.id].querySelector('.map-label').textContent = nameOf(site); });
    tabButtons.forEach((b, i) => { b.textContent = isZh() ? REGIONS[i].zh : REGIONS[i].name; });
    if (current) renderPanel(current);
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && current && !document.querySelector('dialog[open]')) close(); });
  // Open a location from elsewhere on the page (e.g. "See field photos" in a research modal)
  window.openFieldSite = (id) => {
    const site = GALLERY.find((g) => g.id === id);
    if (!site) return;
    switchRegion(REGIONS.find((r) => r.id === regionOf(site)));
    (mobile() ? document.getElementById('gallery') : stage).scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => { if (current !== site) select(site); }, 600);
  };

  window.addEventListener('resize', layout);
  layout();
})();
