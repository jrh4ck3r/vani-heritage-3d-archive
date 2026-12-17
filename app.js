const ARTIFACTS = [
  {
    id: 'ART-01',
    title: 'Gambar Perkahwinan Tradisional (Sari Biru & Pakaian Putih)',
    subtitle: 'Potret pengantin memakai sari biru dan pakaian tradisional putih',
    category: 'fotografi',
    categoryLabel: 'Fotografi Warisan',
    media: [
      { type: 'image', src: '6131692077566334301.jpg', label: 'Potret Asal' }
    ],
    latarBelakang: [
      'Pengantin perempuan memakai sari berwarna biru, manakala pengantin lelaki memakai pakaian tradisional berwarna putih.',
      'Gambar ini menggambarkan adat dan budaya masyarakat India dalam meraikan perkahwinan.'
    ],
    kegunaan: [
      'Menjadi bukti visual adat dan pakaian tradisional masyarakat India.',
      'Sebagai bahan rujukan untuk generasi akan datang mengenali budaya perkahwinan tradisional.'
    ],
    kerosakan: [
      'Warna gambar semakin pudar akibat faktor usia.',
      'Permukaan gambar berkemungkinan mengalami perubahan warna akibat pendedahan cahaya dan penyimpanan yang lama.'
    ],
    konservasi: [
      'Elakkan menyentuh permukaan gambar dengan tangan secara kerap.',
      'Elakkan pendedahan secara langsung kepada cahaya matahari.'
    ]
  },
  {
    id: 'ART-02',
    title: 'Sari Tradisional Biru (Corak Tenunan Tebal)',
    subtitle: 'Sari tenunan tradisional dengan corak tebal dan terperinci di bahagian tepi',
    category: 'tekstil',
    categoryLabel: 'Tekstil & Pakaian',
    media: [
      { type: 'image', src: '6131692077566334303.jpg', label: 'Paparan Penuh' },
      { type: 'image', src: '6131692077566334302.jpg', label: 'Perincian Tenunan' },
      { type: 'image', src: 'WhatsApp Image 2026-12-15 at 1.37.28 AM.jpeg', label: 'Paparan Koleksi Busana' }
    ],
    latarBelakang: [
      'Sari merupakan pakaian tradisional wanita masyarakat India yang mempunyai nilai budaya dan warisan.',
      'Bahagian tepi sari mempunyai corak tenunan yang lebih tebal dan menarik.'
    ],
    kegunaan: [
      'Digunakan semasa majlis perkahwinan dan pertunangan.',
      'Menjadi simbol identiti dan warisan tradisional masyarakat India.'
    ],
    kerosakan: [
      'Benang tenunan pada bahagian hiasan berisiko menjadi longgar.',
      'Warna kain mengalami sedikit kepudaran akibat faktor usia.'
    ],
    konservasi: [
      'Lipat kain dengan berhati-hati dan elakkan lipatan yang terlalu ketat.',
      'Simpan sari di tempat yang bersih, kering dan mempunyai pengudaraan baik.'
    ]
  },
  {
    id: 'ART-03',
    title: 'Pakaian Tradisional Lelaki (Kemeja Putih & Kain Veshti)',
    subtitle: 'Set kemeja berlengan panjang berwarna putih dan kain veshti',
    category: 'tekstil',
    categoryLabel: 'Tekstil & Pakaian',
    media: [
      { type: 'image', src: '6131692077566334311.jpg', label: 'Paparan Penuh' },
      { type: 'image', src: 'WhatsApp Image 2026-12-15 at 1.37.28 AM.jpeg', label: 'Paparan Koleksi Busana' }
    ],
    latarBelakang: [
      'Pakaian ini merupakan pakaian tradisional lelaki masyarakat India.',
      'Terdiri daripada kemeja berlengan panjang berwarna putih dan kain veshti yang dipakai di bahagian bawah.'
    ],
    kegunaan: [
      'Dipakai semasa majlis perkahwinan tradisional India.',
      'Digunakan dalam majlis kebudayaan dan acara rasmi masyarakat India.'
    ],
    kerosakan: [
      'Warna putih kain mengalami sedikit kekuningan akibat faktor usia.',
      'Jahitan pada bahagian tepi berisiko menjadi longgar.'
    ],
    konservasi: [
      'Pastikan pakaian dilipat dengan kemas tanpa tekanan berlebihan.',
      'Bersihkan pakaian menggunakan kaedah yang sesuai dengan jenis fabrik.'
    ]
  },
  {
    id: 'ART-04',
    title: 'Gambar Perkahwinan Nenek dan Datuk (~70 Tahun Dahulu)',
    subtitle: 'Dokumentasi fotografi bersejarah kehidupan dan adat perkahwinan terdahulu',
    category: 'fotografi',
    categoryLabel: 'Fotografi Warisan',
    media: [
      { type: 'image', src: '6131692077566334300.jpg', label: 'Jalur Gambar Asal' },
      { type: 'video', src: 'video6133943876920026275.mp4', label: 'Video Paparan Hadapan' },
      { type: 'video', src: 'video6133943876920026277.mp4', label: 'Video Hadapan & Belakang' }
    ],
    latarBelakang: [
      'Gambar perkahwinan nenek dan datuk yang dianggarkan berusia sekitar 70 tahun dahulu.',
      'Merupakan dokumentasi kehidupan dan adat masyarakat India pada zaman tersebut.'
    ],
    kegunaan: [
      'Merakam kenangan dan perjalanan perkahwinan generasi terdahulu.',
      'Menjadi bukti visual warisan budaya dan tradisi perkahwinan masyarakat India.'
    ],
    kerosakan: [
      'Warna gambar semakin pudar akibat faktor usia.',
      'Terdapat kesan kekuningan dan perubahan warna pada permukaan gambar.'
    ],
    konservasi: [
      'Menyimpan gambar dalam sampul pelindung bebas asid.',
      'Mengelakkan pendedahan kepada cahaya matahari dan kelembapan berlebihan.'
    ]
  },
  {
    id: 'ART-05',
    title: 'Sari Hijau (Corak Hiasan Hitam & Keemasan)',
    subtitle: 'Sari berwarna hijau dengan motif tepi hitam dan keemasan',
    category: 'tekstil',
    categoryLabel: 'Tekstil & Pakaian',
    media: [
      { type: 'image', src: '6129834263692645024.jpg', label: 'Paparan Penuh' },
      { type: 'image', src: '6129834263692645025.jpg', label: 'Perincian Kain & Corak' },
      { type: 'image', src: 'WhatsApp Image 2026-12-15 at 1.37.28 AM.jpeg', label: 'Paparan Koleksi Busana' }
    ],
    latarBelakang: [
      'Merupakan pakaian tradisional wanita masyarakat India yang dikenali sebagai sari.',
      'Mempunyai warna hijau dengan corak hiasan berwarna hitam dan keemasan.'
    ],
    kegunaan: [
      'Dipakai oleh wanita dalam majlis perkahwinan dan upacara kebudayaan.',
      'Melambangkan identiti, keanggunan dan tradisi masyarakat India.'
    ],
    kerosakan: [
      'Terdapat kesan kotoran (stain) pada permukaan kain.',
      'Kain sari mengalami kerosakan akibat faktor usia sehingga koyak dan terkoyak pada beberapa bahagian.'
    ],
    konservasi: [
      'Membersihkan kain menggunakan kaedah yang sesuai dengan jenis fabrik.',
      'Menyimpan sari dalam keadaan kering dan tidak terdedah kepada cahaya matahari secara langsung.'
    ]
  },
  {
    id: 'ART-06',
    title: 'Kad Jemputan Perkahwinan (Dinesh Printing Press, Bedong)',
    subtitle: 'Kad jemputan & sampul bermotif dewa — S. Muniandy & T. Vasantha Devi',
    category: 'dokumen',
    categoryLabel: 'Dokumen & Kad',
    media: [
      { type: 'image', src: '6111489801241433565 (2).jpg', label: 'Hadapan (Tertutup)' },
      { type: 'image', src: '6111489801241433566 (1).jpg', label: 'Lipatan Terbuka' },
      { type: 'image', src: '6111489801241433567 (1).jpg', label: 'Teks Jemputan Dalam' },
      { type: 'image', src: '6111489801241433568 (2).jpg', label: 'Bahagian Belakang Penuh' },
      { type: 'image', src: '6111489801241433568 (1).jpg', label: 'Perincian Belakang' },
      { type: 'image', src: '6133943877380019540.jpg', label: 'Sudut Menegak Hadapan' },
      { type: 'image', src: '6133943877380019541.jpg', label: 'Sudut Menegak Belakang' },
      { type: 'video', src: 'video6133943876920026272.mp4', label: 'Video Lipatan Kad' }
    ],
    latarBelakang: [
      'Dicetak oleh Dinesh Printing Press, Bedong.',
      'Warna merah, hijau, coklat/keemasan, dan putih dengan motif tradisional serta ilustrasi dewa.',
      'Kad perkahwinan diperbuat daripada kertas tebal atau cardboard.'
    ],
    kegunaan: [
      'Digunakan sebagai kad jemputan untuk menjemput tetamu ke majlis perkahwinan (S. Muniandy & T. Vasantha Devi).',
      'Berfungsi sebagai sampul/sarung kad jemputan bermotif tradisional dan keagamaan untuk upacara majlis perkahwinan.'
    ],
    kerosakan: [
      'Koyak dan ada bahagian hilang di sekitar lubang tengah.',
      'Ada calar dan contengan pada permukaan kertas.',
      'Warna pudar akibat lembapan.'
    ],
    konservasi: [
      'Pembersihan kering ringan dengan berus lembut untuk habuk/kotoran.',
      'Elak air, bahan kimia, dan lipatan paksa pada bahagian koyak/hilang.',
      'Simpan secara mendatar dalam sampul/folder bebas asid (acid-free) di tempat kering dan teduh.'
    ]
  },
  {
    id: 'ART-07',
    title: 'Pinggan Aarthi Loyang (Aarthi Tattu) dari Kedah',
    subtitle: 'Dulang upacara restu perkahwinan India berasaskan aloi tembaga',
    category: 'logam',
    categoryLabel: 'Logam & Upacara',
    media: [
      { type: 'image', src: '6111489801241433528 (1).jpg', label: 'Pandangan Atas' },
      { type: 'image', src: '6133943877380019535.jpg', label: 'Perincian Permukaan' },
      { type: 'image', src: '6133943877380019534.jpg', label: 'Bahagian Bawah' },
      { type: 'image', src: '6133943877380019536.jpg', label: 'Profil Sisi (Kemek/Bengkok)' },
      { type: 'video', src: 'video6133943876920026268.mp4', label: 'Video Permukaan' },
      { type: 'video', src: 'video6133943876920026269.mp4', label: 'Video Depan & Belakang' }
    ],
    latarBelakang: [
      'Pinggan Aarthi loyang (Aarthi Tattu) dari Kedah (aloi tembaga).',
      'Dulang upacara restu perkahwinan India (memuatkan kapur barus, sirih, bunga & kumkum).',
      'Keadaan terpakai untuk tujuan penyelidikan/pengajaran.'
    ],
    kegunaan: [
      'Menyambut ketibaan pengantin baharu ke rumah pengantin lelaki dalam adat perkahwinan masyarakat India.'
    ],
    kerosakan: [
      'Perubahan bentuk fizikal (struktur): Bahagian pinggan mengalami bengkok (bent) dan kemek (dented).',
      'Kesan calar pada permukaan: Terdapat garisan atau kesan calar (scratch) akibat geseran atau penggunaan.',
      'Perubahan warna dan oksidasi permukaan: Terdapat kesan kotoran/tompokan (stain), kusam (tarnish), serta lapisan patina (patina) hasil tindak balas semula jadi logam loyang dari semasa ke semasa.'
    ],
    konservasi: [
      'Membersihkan permukaan brass aarthi tattu menggunakan campuran limau, garam dan asam jawa untuk menghilangkan kotoran serta kesan kekusaman.'
    ]
  }
];

// App State
const state = {
  view: 'grid',
  category: 'all',
  search: '',
  stageIndex: 0,
  modalArtifactIndex: 0,
  modalMediaIndex: 0,
  modalTab: 'all',
  tiltEnabled: true,
  zoomed: false
};

// DOM Elements
const gridViewEl = document.getElementById('grid-view');
const stage3dViewEl = document.getElementById('stage3d-view');
const stage3dTrackEl = document.getElementById('stage3d-track');
const stageCaptionEl = document.getElementById('stage3d-caption');
const emptyStateEl = document.getElementById('empty-state');
const searchInputEl = document.getElementById('search-input');

const modalEl = document.getElementById('artifact-modal');
const modalBackdropEl = document.getElementById('modal-backdrop');
const modalCloseEl = document.getElementById('modal-close');
const mediaFrame3dEl = document.getElementById('media-frame-3d');
const mediaFrameInnerEl = document.getElementById('media-frame-inner');
const mediaThumbsEl = document.getElementById('media-thumbs');
const dossierContentEl = document.getElementById('dossier-content');
const toggleTiltBtn = document.getElementById('toggle-tilt-btn');
const tiltStatusEl = document.getElementById('tilt-status');
const toggleZoomBtn = document.getElementById('toggle-zoom-btn');
const zoomStatusEl = document.getElementById('zoom-status');

function getFilteredArtifacts() {
  const query = state.search.trim().toLowerCase();
  return ARTIFACTS.filter((item) => {
    const matchCategory = state.category === 'all' || item.category === state.category;
    if (!matchCategory) return false;
    if (!query) return true;
    const haystack = [
      item.title,
      item.subtitle,
      item.categoryLabel,
      ...item.latarBelakang,
      ...item.kegunaan,
      ...item.kerosakan,
      ...item.konservasi
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(query);
  });
}

function renderGrid() {
  const items = getFilteredArtifacts();
  gridViewEl.innerHTML = '';

  if (items.length === 0) {
    emptyStateEl.classList.remove('hidden');
    return;
  }
  emptyStateEl.classList.add('hidden');

  items.forEach((item, idx) => {
    const card = document.createElement('article');
    card.className = 'artifact-card';
    card.style.animationDelay = `${idx * 65}ms`;
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Buka butiran ${item.title}`);

    const primaryImg = item.media.find((m) => m.type === 'image') || item.media[0];
    const mediaCountLabel = item.media.length > 1 ? `${item.media.length} Media` : '1 Imej 2D';

    card.innerHTML = `
      <div class="card-glare" aria-hidden="true"></div>
      <div class="card-media">
        <span class="card-media-badge">${mediaCountLabel}</span>
        <img src="${encodeURI(primaryImg.src)}" alt="${item.title}" loading="lazy" />
      </div>
      <div class="card-body">
        <div class="card-top-row">
          <span class="card-category">${item.categoryLabel}</span>
          <span class="card-code">${item.id}</span>
        </div>
        <h3 class="card-title">${item.title}</h3>
        <p class="card-excerpt">${item.latarBelakang[0]}</p>
        <div class="card-footer">
          <span>Lihat Konservasi &amp; Butiran</span>
          <span class="card-arrow">→</span>
        </div>
      </div>
    `;

    // 3D Tilt interaction on hover
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const px = (x / rect.width) * 100;
      const py = (y / rect.height) * 100;
      const rotateY = ((x / rect.width) - 0.5) * 14;
      const rotateX = ((y / rect.height) - 0.5) * -14;

      card.style.setProperty('--mx', `${px}%`);
      card.style.setProperty('--my', `${py}%`);
      card.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });

    const openAction = () => {
      const globalIdx = ARTIFACTS.findIndex((a) => a.id === item.id);
      openModal(globalIdx);
    };

    card.addEventListener('click', openAction);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openAction();
      }
    });

    gridViewEl.appendChild(card);
  });
}

function renderStage3D() {
  const items = getFilteredArtifacts();
  stage3dTrackEl.innerHTML = '';

  if (items.length === 0) {
    emptyStateEl.classList.remove('hidden');
    stage3dViewEl.classList.add('hidden');
    return;
  }

  emptyStateEl.classList.add('hidden');
  if (state.view === 'stage3d') {
    stage3dViewEl.classList.remove('hidden');
  }

  if (state.stageIndex >= items.length) state.stageIndex = 0;
  if (state.stageIndex < 0) state.stageIndex = items.length - 1;

  items.forEach((item, idx) => {
    const el = document.createElement('div');
    el.className = 'stage-item';
    const offset = idx - state.stageIndex;
    const absOffset = Math.abs(offset);

    if (offset === 0) el.classList.add('is-active');

    const translateX = offset * 250;
    const translateZ = -absOffset * 170;
    const rotateY = Math.max(-42, Math.min(42, offset * -24));
    const scale = offset === 0 ? 1 : Math.max(0.72, 1 - absOffset * 0.14);
    const opacity = absOffset > 3 ? 0 : Math.max(0.25, 1 - absOffset * 0.26);

    el.style.transform = `translate3d(${translateX}px, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`;
    el.style.zIndex = String(20 - absOffset);
    el.style.opacity = String(opacity);

    const primaryImg = item.media.find((m) => m.type === 'image') || item.media[0];
    el.innerHTML = `
      <img src="${encodeURI(primaryImg.src)}" alt="${item.title}" />
      <div class="stage-item-label">${item.title}</div>
    `;

    el.addEventListener('click', () => {
      if (offset === 0) {
        const globalIdx = ARTIFACTS.findIndex((a) => a.id === item.id);
        openModal(globalIdx);
      } else {
        state.stageIndex = idx;
        renderStage3D();
      }
    });

    stage3dTrackEl.appendChild(el);
  });

  const activeItem = items[state.stageIndex];
  stageCaptionEl.querySelector('.caption-index').textContent =
    `${String(state.stageIndex + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
  stageCaptionEl.querySelector('.caption-title').textContent = activeItem.title;
}

function openModal(artifactIdx) {
  state.modalArtifactIndex = artifactIdx;
  state.modalMediaIndex = 0;
  state.modalTab = 'all';
  state.zoomed = false;
  updateZoomUI();
  renderModal();
  modalEl.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalEl.classList.add('hidden');
  document.body.style.overflow = '';
  mediaFrameInnerEl.innerHTML = '';
}

function renderModal() {
  const item = ARTIFACTS[state.modalArtifactIndex];
  document.getElementById('modal-category').textContent = item.categoryLabel;
  document.getElementById('modal-id').textContent = item.id;
  document.getElementById('modal-title').textContent = item.title;
  document.getElementById('modal-subtitle').textContent = item.subtitle;

  renderModalMedia();
  renderModalThumbs();
  renderDossier();
}

function renderModalMedia() {
  const item = ARTIFACTS[state.modalArtifactIndex];
  const media = item.media[state.modalMediaIndex] || item.media[0];
  mediaFrameInnerEl.innerHTML = '';

  if (media.type === 'video') {
    const video = document.createElement('video');
    video.src = encodeURI(media.src);
    video.controls = true;
    video.playsInline = true;
    video.preload = 'metadata';
    mediaFrameInnerEl.appendChild(video);
  } else {
    const img = document.createElement('img');
    img.src = encodeURI(media.src);
    img.alt = `${item.title} — ${media.label}`;
    img.addEventListener('click', () => {
      state.zoomed = !state.zoomed;
      updateZoomUI();
    });
    mediaFrameInnerEl.appendChild(img);
  }
}

function renderModalThumbs() {
  const item = ARTIFACTS[state.modalArtifactIndex];
  mediaThumbsEl.innerHTML = '';

  item.media.forEach((m, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `thumb-btn ${idx === state.modalMediaIndex ? 'active' : ''}`;
    btn.title = m.label;

    if (m.type === 'video') {
      btn.innerHTML = `<div class="thumb-video-badge">▶ Video</div>`;
    } else {
      btn.innerHTML = `<img src="${encodeURI(m.src)}" alt="${m.label}" />`;
    }

    btn.addEventListener('click', () => {
      state.modalMediaIndex = idx;
      state.zoomed = false;
      updateZoomUI();
      renderModalMedia();
      renderModalThumbs();
    });

    mediaThumbsEl.appendChild(btn);
  });
}

function renderDossier() {
  const item = ARTIFACTS[state.modalArtifactIndex];
  const sections = [
    { key: 'latarBelakang', title: 'Latar Belakang', icon: '📜', cls: 'type-bg', list: item.latarBelakang },
    { key: 'kegunaan', title: 'Kegunaan', icon: '✦', cls: 'type-use', list: item.kegunaan },
    { key: 'kerosakan', title: 'Kerosakan', icon: '⚠', cls: 'type-dmg', list: item.kerosakan },
    { key: 'konservasi', title: 'Langkah Konservasi', icon: '🛡', cls: 'type-con', list: item.konservasi }
  ];

  const visible = state.modalTab === 'all'
    ? sections
    : sections.filter((s) => s.key === state.modalTab);

  dossierContentEl.innerHTML = visible
    .map(
      (sec) => `
      <div class="dossier-card ${sec.cls}">
        <h4><span>${sec.icon}</span> ${sec.title}</h4>
        <ul>
          ${sec.list.map((point) => `<li>${point}</li>`).join('')}
        </ul>
      </div>
    `
    )
    .join('');

  document.querySelectorAll('.dossier-tab').forEach((tabBtn) => {
    tabBtn.classList.toggle('active', tabBtn.dataset.tab === state.modalTab);
  });
}

function updateZoomUI() {
  mediaFrame3dEl.classList.toggle('is-zoomed', state.zoomed);
  toggleZoomBtn.classList.toggle('active', state.zoomed);
  zoomStatusEl.textContent = state.zoomed ? '1.65×' : '1×';
}

// 3D Tilt inside Modal Media Stage
mediaFrame3dEl.addEventListener('mousemove', (e) => {
  if (!state.tiltEnabled || state.zoomed) {
    mediaFrameInnerEl.style.transform = '';
    return;
  }
  const rect = mediaFrame3dEl.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const rotateY = ((x / rect.width) - 0.5) * 12;
  const rotateX = ((y / rect.height) - 0.5) * -12;

  mediaFrame3dEl.style.setProperty('--gx', `${(x / rect.width) * 100}%`);
  mediaFrame3dEl.style.setProperty('--gy', `${(y / rect.height) * 100}%`);
  mediaFrameInnerEl.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
});

mediaFrame3dEl.addEventListener('mouseleave', () => {
  mediaFrameInnerEl.style.transform = '';
});

toggleTiltBtn.addEventListener('click', () => {
  state.tiltEnabled = !state.tiltEnabled;
  toggleTiltBtn.classList.toggle('active', state.tiltEnabled);
  tiltStatusEl.textContent = state.tiltEnabled ? 'ON' : 'OFF';
  if (!state.tiltEnabled) mediaFrameInnerEl.style.transform = '';
});

toggleZoomBtn.addEventListener('click', () => {
  state.zoomed = !state.zoomed;
  updateZoomUI();
});

// Dossier Tabs
document.querySelectorAll('.dossier-tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.modalTab = btn.dataset.tab;
    renderDossier();
  });
});

// Modal Navigation
modalCloseEl.addEventListener('click', closeModal);
modalBackdropEl.addEventListener('click', closeModal);

document.getElementById('modal-prev').addEventListener('click', () => {
  state.modalArtifactIndex = (state.modalArtifactIndex - 1 + ARTIFACTS.length) % ARTIFACTS.length;
  state.modalMediaIndex = 0;
  state.zoomed = false;
  updateZoomUI();
  renderModal();
});

document.getElementById('modal-next').addEventListener('click', () => {
  state.modalArtifactIndex = (state.modalArtifactIndex + 1) % ARTIFACTS.length;
  state.modalMediaIndex = 0;
  state.zoomed = false;
  updateZoomUI();
  renderModal();
});

// View Switcher
document.getElementById('btn-view-grid').addEventListener('click', () => {
  state.view = 'grid';
  document.getElementById('btn-view-grid').classList.add('active');
  document.getElementById('btn-view-3d').classList.remove('active');
  gridViewEl.classList.remove('hidden');
  stage3dViewEl.classList.add('hidden');
  renderGrid();
});

document.getElementById('btn-view-3d').addEventListener('click', () => {
  state.view = 'stage3d';
  document.getElementById('btn-view-3d').classList.add('active');
  document.getElementById('btn-view-grid').classList.remove('active');
  gridViewEl.classList.add('hidden');
  stage3dViewEl.classList.remove('hidden');
  renderStage3D();
});

// Stage 3D Controls
document.getElementById('stage-prev').addEventListener('click', () => {
  state.stageIndex -= 1;
  renderStage3D();
});

document.getElementById('stage-next').addEventListener('click', () => {
  state.stageIndex += 1;
  renderStage3D();
});

document.getElementById('stage-inspect-btn').addEventListener('click', () => {
  const items = getFilteredArtifacts();
  const active = items[state.stageIndex];
  if (!active) return;
  const globalIdx = ARTIFACTS.findIndex((a) => a.id === active.id);
  openModal(globalIdx);
});

// Category Filters
document.querySelectorAll('.filter-pill').forEach((pill) => {
  pill.addEventListener('click', () => {
    document.querySelectorAll('.filter-pill').forEach((p) => p.classList.remove('active'));
    pill.classList.add('active');
    state.category = pill.dataset.category;
    state.stageIndex = 0;
    if (state.view === 'grid') renderGrid();
    else renderStage3D();
  });
});

// Search
searchInputEl.addEventListener('input', (e) => {
  state.search = e.target.value;
  state.stageIndex = 0;
  if (state.view === 'grid') renderGrid();
  else renderStage3D();
});

document.getElementById('btn-reset-filters').addEventListener('click', () => {
  state.category = 'all';
  state.search = '';
  searchInputEl.value = '';
  document.querySelectorAll('.filter-pill').forEach((p) => {
    p.classList.toggle('active', p.dataset.category === 'all');
  });
  if (state.view === 'grid') renderGrid();
  else renderStage3D();
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
  if (!modalEl.classList.contains('hidden')) {
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') document.getElementById('modal-prev').click();
    if (e.key === 'ArrowRight') document.getElementById('modal-next').click();
  } else if (state.view === 'stage3d') {
    if (e.key === 'ArrowLeft') document.getElementById('stage-prev').click();
    if (e.key === 'ArrowRight') document.getElementById('stage-next').click();
  }
});

// Ambient Gold Dust Particles Canvas
function initAmbientParticles() {
  const canvas = document.getElementById('ambient-canvas');
  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const particles = Array.from({ length: 42 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 1.8 + 0.5,
    vx: (Math.random() - 0.5) * 0.22,
    vy: -Math.random() * 0.28 - 0.08,
    alpha: Math.random() * 0.45 + 0.15
  }));

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  function tick() {
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -10) {
        p.y = height + 10;
        p.x = Math.random() * width;
      }
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(212, 168, 83, ${p.alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  tick();
}

// Initialize
initAmbientParticles();
renderGrid();
