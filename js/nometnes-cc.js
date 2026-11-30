/* nometnes.html: galerija (filtri + lightbox), tehnoloģiju modālis, mobilā pieteikšanās josla. Pārnests no iekļautā skripta. */
/* ===== NOMETNES GALERIJA (filtri + lightbox) ===== */
const CAMP_GALLERY = [
  { src: 'images/Skolotaji/ALL-162.jpg', alt: 'Draudzīgi skolotāji nometnē', cat: 'Skolotāji' },
  { src: 'images/Skolotaji/ALL-277.jpg', alt: 'Skolotāji palīdz bērniem', cat: 'Skolotāji' },
  { src: 'images/3d-printeris.jpg', alt: '3D printeris nometnē', cat: '3D printeris' },
  { src: 'images/3D printēta sēne ar taisnu malu.jpg', alt: '3D printēta sēne', cat: '3D printeris' },
  { src: 'images/3d printeris/ALL-91 (1).jpg', alt: '3D drukāšana nometnē', cat: '3D printeris' },
  { src: 'images/3d printeris/ALL05715.jpg', alt: '3D printera darbs', cat: '3D printeris' },
  { src: 'images/3d printeris/ALL07642.jpg', alt: '3D printēti modeļi', cat: '3D printeris' },
  { src: 'images/3d printeris/ALL07646.jpg', alt: '3D drukāšanas process', cat: '3D printeris' },
  { src: 'images/3d printeris/ALL07747.jpg', alt: '3D printeris darbībā', cat: '3D printeris' },
  { src: 'images/3d printeris/ALL07752.jpg', alt: '3D printēti darbi', cat: '3D printeris' },
  { src: 'images/ploteris.jpg', alt: 'Vinila ploteris', cat: 'Ploteris' },
  { src: 'images/ploteris/ALL-147.jpg', alt: 'Ploteris griež uzlīmes', cat: 'Ploteris' },
  { src: 'images/ploteris/ALL-155.jpg', alt: 'Uzlīmju izstrāde', cat: 'Ploteris' },
  { src: 'images/ploteris/ALL-161.jpg', alt: 'Ploteris darbībā', cat: 'Ploteris' },
  { src: 'images/co2-lazeris.jpg', alt: 'CO2 lāzergriezējs', cat: 'CO2 lāzeris' },
  { src: 'images/CO2 lazeris/ALL-132.jpg', alt: 'Lāzergriešanas process', cat: 'CO2 lāzeris' },
  { src: 'images/CO2 lazeris/ALL-134.jpg', alt: 'CO2 lāzera darbs', cat: 'CO2 lāzeris' },
  { src: 'images/CO2 lazeris/ALL05810.jpg', alt: 'Lāzergravēšana', cat: 'CO2 lāzeris' },
  { src: 'images/CO2 lazeris/ALL05835.jpg', alt: 'CO2 lāzergriezējs darbībā', cat: 'CO2 lāzeris' },
  { src: 'images/mikroelektronika.jpg', alt: 'Mikroelektronikas apguve', cat: 'Mikroelektronika' },
  { src: 'images/Mikroelektronikas korpus Balts.jpg', alt: 'Mikroelektronikas korpuss (balts)', cat: 'Mikroelektronika' },
  { src: 'images/Mikroelektronikas korpus Galaxy Sarkans.jpg', alt: 'Mikroelektronikas korpuss (sarkans)', cat: 'Mikroelektronika' },
  { src: 'images/Mikroelektronika/ALL-170.jpg', alt: 'Elektronikas shēmas', cat: 'Mikroelektronika' },
  { src: 'images/Mikroelektronika/ALL-232.jpg', alt: 'Lodēšana nometnē', cat: 'Mikroelektronika' },
  { src: 'images/Mikroelektronika/ALL-246.jpg', alt: 'Viedās sistēmas', cat: 'Mikroelektronika' },
  { src: 'images/Mikroelektronika/ALL-27.jpg', alt: 'Komponentes un shēmas', cat: 'Mikroelektronika' },
  { src: 'images/Mikroelektronika/ALL-58.jpg', alt: 'Darbs ar elektroniku', cat: 'Mikroelektronika' },
  { src: 'images/Mikroelektronika/ALL-89.jpg', alt: 'Mikroelektronikas projekts', cat: 'Mikroelektronika' },
  { src: 'images/materialu-un-projektu-apstrade.jpg', alt: 'Materiālu apstrāde', cat: 'Rokdarbi' },
  { src: 'images/Rokdarbi/ALL-16.jpg', alt: 'Rokdarbi nometnē', cat: 'Rokdarbi' },
  { src: 'images/Rokdarbi/ALL05975.jpg', alt: 'Projektu apstrāde', cat: 'Rokdarbi' },
  { src: 'images/Rokdarbi/ALL06005.jpg', alt: 'Materiālu apstrādes process', cat: 'Rokdarbi' },
  { src: 'images/apgerbu-apdruka.jpg', alt: 'Apģērbu apdruka', cat: 'Kreklu apdruka' },
  { src: 'images/Kreklu apdruka/ALL-141.jpg', alt: 'Krekla apdruka', cat: 'Kreklu apdruka' },
  { src: 'images/Kreklu apdruka/ALL-150.jpg', alt: 'Apdrukas process', cat: 'Kreklu apdruka' },
  { src: 'images/Kreklu apdruka/ALL06021.jpg', alt: 'Apdrukāts krekls', cat: 'Kreklu apdruka' },
  { src: 'images/gravesana-ar-skiedru-lazeri.jpg', alt: 'Gravēšana ar šķiedru lāzeri', cat: 'Šķiedru lāzers' },
  { src: 'images/nodarbibas-atmosfera.jpg', alt: 'Nometnes atmosfēra', cat: 'Atmosfēra' },
  { src: 'images/nodarbibas-darbs-ar-tehnologijam.jpg', alt: 'Darbs ar tehnoloģijām', cat: 'Atmosfēra' }
];

(function () {
  const filtersEl = document.getElementById('campGalleryFilters');
  const mainImg = document.getElementById('campGalleryMainImg');
  const galleryCounter = document.getElementById('campGalleryCounter');
  const prevBtn = document.getElementById('campGalleryPrev');
  const nextBtn = document.getElementById('campGalleryNext');
  let activeCat = 'Visi';
  let currentImages = [];
  let currentIndex = 0;

  const cats = ['Visi'].concat(
    CAMP_GALLERY.map(function (i) { return i.cat; })
      .filter(function (v, idx, a) { return a.indexOf(v) === idx; })
  );

  function currentFiltered() {
    return activeCat === 'Visi'
      ? CAMP_GALLERY.slice()
      : CAMP_GALLERY.filter(function (i) { return i.cat === activeCat; });
  }

  function renderFilters() {
    if (!filtersEl) return;
    filtersEl.innerHTML = cats.map(function (c) {
      return '<button type="button" class="camp-filter' + (c === activeCat ? ' active' : '') + '" aria-pressed="' + (c === activeCat) + '" data-cat="' + c + '">' + c + '</button>';
    }).join('');
  }

  function renderViewer() {
    currentImages = currentFiltered();
    if (currentIndex >= currentImages.length) currentIndex = 0;
    const img = currentImages[currentIndex];
    if (!img) return;
    if (mainImg) {
      mainImg.src = encodeURI(img.src);
      mainImg.alt = img.alt;
    }
    if (galleryCounter) galleryCounter.textContent = (currentImages.length ? (currentIndex + 1) : 0) + ' / ' + currentImages.length;
  }

  function stepViewer(delta) {
    if (!currentImages.length) return;
    currentIndex = (currentIndex + delta + currentImages.length) % currentImages.length;
    renderViewer();
  }

  function renderAll() { renderFilters(); currentIndex = 0; renderViewer(); }

  if (filtersEl) {
    filtersEl.addEventListener('click', function (e) {
      const btn = e.target.closest('.camp-filter');
      if (!btn) return;
      activeCat = btn.getAttribute('data-cat');
      currentIndex = 0;
      renderAll();
    });
  }

  if (prevBtn) prevBtn.addEventListener('click', function () { stepViewer(-1); });
  if (nextBtn) nextBtn.addEventListener('click', function () { stepViewer(1); });
  if (mainImg) {
    mainImg.addEventListener('click', function () { openCampLightbox(currentIndex); });
  }

  /* Lightbox */
  const lb = document.getElementById('campLightbox');
  const lbImg = document.getElementById('campLightboxImg');
  const lbCaption = document.getElementById('campLightboxCaption');
  const lbCounter = document.getElementById('campLightboxCounter');
  const lbClose = document.getElementById('campLightboxClose');
  const lbPrev = document.getElementById('campLightboxPrev');
  const lbNext = document.getElementById('campLightboxNext');
  let lbIndex = 0;

  function updateCampLbNav() {
    const count = currentImages.length;
    if (lbCounter) {
      lbCounter.hidden = count <= 1;
      if (count > 1) lbCounter.textContent = (lbIndex + 1) + ' / ' + count;
    }
    if (lbPrev) lbPrev.hidden = count <= 1;
    if (lbNext) lbNext.hidden = count <= 1;
  }

  function renderCampLb() {
    const img = currentImages[lbIndex];
    if (!img) return;
    lbImg.src = encodeURI(img.src);
    lbImg.alt = img.alt;
    lbCaption.textContent = img.alt;
    updateCampLbNav();
  }

  function openCampLightbox(index) {
    lbIndex = index;
    renderCampLb();
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeCampLightbox() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
  }

  function stepCampLb(delta) {
    if (!currentImages.length) return;
    lbIndex = (lbIndex + delta + currentImages.length) % currentImages.length;
    renderCampLb();
  }

  if (lbClose) lbClose.addEventListener('click', closeCampLightbox);
  if (lbPrev) lbPrev.addEventListener('click', function () { stepCampLb(-1); });
  if (lbNext) lbNext.addEventListener('click', function () { stepCampLb(1); });
  if (lb) {
    lb.addEventListener('click', function (e) {
      if (e.target === lb) closeCampLightbox();
    });
    let touchX = 0;
    lb.addEventListener('touchstart', function (e) { touchX = e.changedTouches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 50) stepCampLb(dx < 0 ? 1 : -1);
    }, { passive: true });
  }
  document.addEventListener('keydown', function (e) {
    if (lb && lb.classList.contains('open')) {
      if (e.key === 'Escape') closeCampLightbox();
      else if (e.key === 'ArrowLeft') stepCampLb(-1);
      else if (e.key === 'ArrowRight') stepCampLb(1);
    } else if (currentImages.length) {
      if (e.key === 'ArrowLeft') stepViewer(-1);
      else if (e.key === 'ArrowRight') stepViewer(1);
    }
  });

  function preloadImages(list) {
    (list || []).forEach(function (item) {
      var pre = new Image();
      pre.src = encodeURI(item.src);
    });
  }

  renderAll();
  preloadImages(CAMP_GALLERY);
})();

/* ===== TEHNOLOĢIJU MODĀLIS ===== */
const TECH_DETAILS = {
  '3D Printeris': {
    desc: 'Ar FDM 3D printeri bērni iemācās veidot trīsdimensiju objektus no idejas līdz gatavam izstrādājumam — sākot ar CAD modeļa sagatavošanu un drukas iestatījumiem, līdz slāņu drukāšanai un pēcapstrādei.',
    images: ['images/3d printeris/ALL-91 (1).jpg', 'images/3d printeris/ALL07642.jpg', 'images/3d printeris/ALL07747.jpg', 'images/3D printēta sēne ar taisnu malu.jpg']
  },
  'CO2 Lāzergriezējs': {
    desc: 'CO2 lāzers precīzi griež un gravē koku, akrilu un citus materiālus. Bērni veido vektorgrafikas rasējumus un redz, kā gaismas stars pārvērš ideju gatavā izstrādājumā.',
    images: ['images/CO2 lazeris/ALL-132.jpg', 'images/CO2 lazeris/ALL-134.jpg', 'images/CO2 lazeris/ALL05810.jpg', 'images/co2-lazeris.jpg']
  },
  'CNC Frēzēšana': {
    desc: 'CNC frēze slāni pa slānim noņem materiālu, veidojot reljefus, formas un funkcionālas detaļas. Tiek apgūti G-koda pamati un koka, plastmasas apstrādes principi.',
    images: ['images/Rokdarbi/ALL-16.jpg', 'images/Rokdarbi/ALL05975.jpg', 'images/Rokdarbi/ALL06005.jpg']
  },
  'Vinila Ploteris': {
    desc: 'Vinila ploteris precīzi griež plēves, veidojot uzlīmes, šablonus un apģērbu apdrukas. Bērni sagatavo dizainu un iestata pareizos griešanas parametrus.',
    images: ['images/ploteris/ALL-147.jpg', 'images/ploteris/ALL-155.jpg', 'images/ploteris/ALL-161.jpg']
  },
  'Fiber Lāzers': {
    desc: 'Šķiedru lāzers marķē un gravē metālu ar industriālu precizitāti. Ieskats profesionālajā metālapstrādē un tās pielietojumos ražošanā.',
    images: ['images/gravesana-ar-skiedru-lazeri.jpg']
  }
};

(function () {
  const modal = document.getElementById('techModal');
  const title = document.getElementById('techModalTitle');
  const desc = document.getElementById('techModalDesc');
  const gallery = document.getElementById('techModalGallery');
  const closeBtn = document.getElementById('techModalClose');

  function openTech(name) {
    const data = TECH_DETAILS[name];
    if (!data || !modal) return;
    title.textContent = name;
    desc.textContent = data.desc;
    gallery.innerHTML = (data.images || []).map(function (src) {
      return '<img src="' + encodeURI(src) + '" alt="' + name + '" loading="lazy">';
    }).join('');
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeTech() {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-tech]').forEach(function (card) {
    card.addEventListener('click', function () { openTech(card.getAttribute('data-tech')); });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeTech);
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal || e.target.closest('.tech-modal-backdrop')) closeTech();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal && modal.classList.contains('open')) closeTech();
  });
})();

/* Mobilā josla: paslēpta, kamēr redzama hero vai noslēguma poga (lai nedublētos). */
(function () {
  const bar = document.getElementById('ccMbar');
  const targets = document.querySelectorAll('.cn-hero .cn-actions, .cn-close .cn-actions');
  if (!bar || !targets.length || !('IntersectionObserver' in window)) return;
  const seen = new Set();
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); });
    bar.classList.toggle('is-hidden', seen.size > 0);
  });
  targets.forEach(function (t) { io.observe(t); });
})();
