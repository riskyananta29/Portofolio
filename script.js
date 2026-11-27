/**
 * ============================================================================
 * PORTFOLIO INTERACTIVE CONTROLLER — RISKY ANANTA PRADANA
 * ============================================================================
 */

if (typeof lucide !== 'undefined') {
  lucide.createIcons();
}

/* ============================================================================
   1. DATA PORTOFOLIO, JURNAL SCHOLAR, 7 SERTIFIKAT & PENGHARGAAN
   ============================================================================ */
const PORTFOLIO_DATA = {
  projects: [
    {
      title: "Rancang Bangun Website CV. WD Advertising Medan",
      category: "Rancang Bangun Website • 2026",
      desc: "Perancangan dan pengembangan website profil perusahaan serta portofolio pembuatan huruf timbul (channel letter) dan akrilik dengan tata letak responsif serta deployment Vercel.",
      image: "assets/images/Website/wd-advertising/web-wd.png",
      tags: ["HTML5", "CSS3", "JavaScript", "Vercel"],
      link: "https://wd-advertising-medan.vercel.app",
      linkText: "Kunjungi Website"
    },
    {
      title: "Web-Based Mosque Financial Management Information System",
      category: "Incremental Method • 2025",
      desc: "Rancang bangun sistem informasi pengelolaan keuangan kas masjid berbasis web menggunakan metode Incremental untuk transparansi pencatatan pemasukan dan pengeluaran.",
      image: "assets/images/Website/masjid/1.png",
      tags: ["Web App", "Incremental", "Database"],
      link: "https://scholar.google.com/citations?user=V8lvQUUAAAAJ&hl=id",
      linkText: "Lihat Publikasi Terkait"
    },
    {
      title: "Web-Based Employee Leave Information System (Deli Serdang)",
      category: "Waterfall Method • 2026",
      desc: "Perancangan sistem informasi pengajuan dan pengelolaan cuti pegawai berbasis web pada Dinas Pertanian Kabupaten Deli Serdang menggunakan metode Waterfall.",
      image: "assets/images/Website/distan/web-distan.png",
      tags: ["Information System", "Waterfall", "Web Dev"],
      link: "https://scholar.google.com/citations?user=V8lvQUUAAAAJ&hl=id",
      linkText: "Lihat Publikasi Terkait"
    }
    
  ],
  scholar: [
    {
      title: "Strategi Digitalisasi UMKM melalui Rancang Bangun Website sebagai Langkah Promosi dan Pelayanan Informasi",
      category: "Jurnal Pengabdian kepada Masyarakat Nusantara • 2026 (10 Kutipan)",
      desc: "Penulis: RA Pradana, MR Nasution, MA Syabil, MF Atiqi, AA Lubis. Terbit pada Jurnal Pengabdian kepada Masyarakat Nusantara Vol. 7 (1), hal. 6–12.",
      image: "assets/images/jurnal/1.png",
      tags: ["Google Scholar", "10 Citations", "2026"],
      link: "https://ejournal.sisfokomtek.org/index.php/jpkm/article/view/7515",
      linkText: "Buka Jurnal"
    },
    {
      title: "Web-Based Employee Leave Information System Design Using the Waterfall Method at the Deli Serdang District Agricultural Office",
      category: "Journal of Information Technology and Computer System • 2026",
      desc: "Penulis: RA Pradana, MNA Marpaung. Terbit pada Journal of Information Technology and Computer System Vol. 2 (1), hal. 97–107.",
      image: "assets/images/jurnal/2.png",
      tags: ["Waterfall Method", "Information System", "2026"],
      link: "https://jitcos.com/index.php/jitcos/article/view/94",
      linkText: "Buka Jurnal"
    },
    {
      title: "A Analysis and Modeling Simulation King Kuphi Cafe Queuing System With Customer Arrival Variations Using Python",
      category: "Komputasi: Jurnal Ilmiah Ilmu Komputer dan Matematika • 2026",
      desc: "Penulis: NF Nurul_Fikria, RA Pradana, JR Zebua, F Athallah. Terbit pada Komputasi: Jurnal Ilmiah Ilmu Komputer dan Matematika Vol. 23 (1), hal. 68–79.",
      image: "assets/images/jurnal/3.png",
      tags: ["Python Simulation", "Queuing System", "2026"],
      link: "https://komputasi-fmipa.unpak.ac.id/index.php/komputasi/article/view/78",
      linkText: "Buka Jurnal"
    },
    {
      title: "Design and Development of a Web-Based Mosque Financial Management Information System Using the Incremental Method",
      category: "Journal of Computer Science and Informatics Engineering • 2025",
      desc: "Penulis: MC Amri, R Anjani, A Rasyid, RA Pradana, I Zufria. Terbit pada Journal of Computer Science and Informatics Engineering Vol. 4 (4), hal. 345–360.",
      image: "assets/images/jurnal/4.png",
      tags: ["Incremental Method", "Web System", "2025"],
      link: "https://journal.aira.or.id/cosie/article/view/1212",
      linkText: "Buka Jurnal"
    }
  ],
  certificates: [
    {
      title: "DSF 51.0 — Fullstack Web Development (Front-End dan Back-End)",
      category: "Dibimbing.id • 11–13 Mei 2026",
      desc: "Certificate of Appreciation atas partisipasi aktif dalam Digital Skill Fair 51.0 — Fullstack Web Development (Front-End dan Back-End) yang diselenggarakan oleh Dibimbing.id.",
      image: "assets/images/sertifikat/5.jpg",
      tags: ["Fullstack Web", "Dibimbing.id", "2026"],
      link: "",
      linkText: ""
    },
    {
      title: "Sertifikat Kompetensi: Belajar Dasar Pemrograman Web",
      category: "Dicoding Academy • 03 Maret 2026 (ID: 81P2088WYZOY)",
      desc: "Sertifikat kompetensi kelulusan kelas Belajar Dasar Pemrograman Web dari Dicoding Indonesia (Berlaku hingga 03 Maret 2029).",
      image: "assets/images/sertifikat/6.jpg",
      tags: ["Dicoding", "HTML/CSS", "Verified"],
      link: "https://www.dicoding.com/certificates/81P2088WYZOY",
      linkText: "Verifikasi Sertifikat"
    },
    {
      title: "Peserta Web Design Competition 2026 — TechSoft",
      category: "Politeknik Negeri Indramayu • April 2026",
      desc: "Sertifikat Nomor: 193/SRT-e/PK-TECHSOFT/HIMA-RPL/IV/2026 atas partisipasi sebagai Peserta Web Design Competition 2026 oleh HIMA-RPL Politeknik Negeri Indramayu.",
      image: "assets/images/sertifikat/3.jpeg",
      tags: ["Web Design", "Competition", "2026"],
      link: "",
      linkText: ""
    },
    {
      title: "Cisco Networking Academy: Introduction to Data Science",
      category: "Cisco & GSP Academy • 26 Feb 2026",
      desc: "Sertifikat kelulusan resmi Introduction to Data Science yang diselenggarakan oleh GSP Academy melalui program Cisco Networking Academy.",
      image: "assets/images/sertifikat/7.jpg",
      tags: ["Cisco", "Data Science", "2026"],
      link: "",
      linkText: ""
    },
    {
      title: "Cisco Networking Academy: Introduction to Cybersecurity",
      category: "Cisco Networking Academy • 24 Feb 2026",
      desc: "Sertifikat kelulusan resmi Introduction to Cybersecurity melalui program Cisco Networking Academy.",
      image: "assets/images/sertifikat/2.jpeg",
      tags: ["Cisco", "Cybersecurity", "2026"],
      link: "",
      linkText: ""
    },
    {
      title: "Sertifikat Kompetensi: Belajar Dasar AI",
      category: "Dicoding Academy • 02 Oktober 2025 (ID: NVP7J764VXR0)",
      desc: "Sertifikat kompetensi kelulusan kelas Belajar Dasar Artificial Intelligence (AI) dari Dicoding Indonesia (Berlaku hingga 02 Oktober 2028).",
      image: "assets/images/sertifikat/1.jpeg",
      tags: ["Dicoding", "Artificial Intelligence", "Verified"],
      link: "https://www.dicoding.com/certificates/NVP7J764VXR0",
      linkText: "Verifikasi Sertifikat"
    },
    {
      title: "Sertifikat Kompetensi: Introduction to Financial Literacy",
      category: "Dicoding Academy • 03 Maret 2026 (ID: 6RPN766Y8X2M)",
      desc: "Sertifikat kompetensi kelulusan kelas Introduction to Financial Literacy dari Dicoding Indonesia (Berlaku hingga 03 Maret 2029).",
      image: "assets/images/sertifikat/7.jpg",
      tags: ["Dicoding", "Financial Literacy", "Verified"],
      link: "https://www.dicoding.com/certificates/6RPN766Y8X2M",
      linkText: "Verifikasi Sertifikat"
    }
  ],
  awards: [
    {
      title: "Juara 1 Kelas XII Semester Ganjil",
      category: "Prestasi Akademik • 2022/2023",
      desc: "Meraih peringkat pertama prestasi akademik kelas XII semester ganjil di SMA Negeri 1 Siabu.",
      image: "assets/images/piagam/2.jpeg",
      tags: ["Juara 1", "SMA N 1 Siabu"],
      link: "",
      linkText: ""
    },
    {
      title: "Peraih Medali Emas Jenjang PTN",
      category: "Prestasi Akademik • Event GASP",
      desc: "Meraih Medali Emas pada Event Gelora Akademik Sumpah Pemuda (GASP) jenjang Perguruan Tinggi Negeri.",
      image: "assets/images/piagam/6.jpeg",
      tags: ["Medali Emas", "GASP"],
      link: "",
      linkText: ""
    },
    {
      title: "Ketua OSIS SMA Negeri 1 Siabu",
      category: "Leadership Award • 2022/2023",
      desc: "Penghargaan atas dedikasi kepemimpinan sebagai Ketua OSIS periode 2022/2023.",
      image: "assets/images/piagam/4.jpeg",
      tags: ["Ketua OSIS", "Organisasi"],
      link: "",
      linkText: ""
    },
    {
      title: "Juara 1 Kelas XI (Semester Ganjil & Genap)",
      category: "Prestasi Akademik • 2021/2022",
      desc: "Mempertahankan peringkat 1 kelas XI selama dua semester berturut-turut (Ganjil dan Genap) di SMA Negeri 1 Siabu.",
      image: "assets/images/piagam/3.jpeg",
      tags: ["Juara 1", "Akademik"],
      link: "",
      linkText: ""
    },
    {
      title: "Peringkat 1 Futsal Tingkat SLTA",
      category: "Prestasi Olahraga • 2022",
      desc: "Meraih juara 1 turnamen futsal tingkat SLTA sebagai bagian dari tim perwakilan sekolah.",
      image: "assets/images/piagam/1.jpeg",
      tags: ["Futsal", "Juara 1"],
      link: "",
      linkText: ""
    },
    {
      title: "Peringkat 3 Futsal Computer Science Festival 2026",
      category: "Prestasi Olahraga • 2026",
      desc: "Meraih juara 3 turnamen futsal Computer Science Festival 2026.",
      image: "assets/images/piagam/5.jpeg",
      tags: ["Futsal", "Juara 3"],
      link: "",
      linkText: ""
    }
  ]
};

/* ============================================================================
   2. HERO PARALLAX & ZOOM-UP "PORTFOLIO" BRIDGE
   ============================================================================ */
const heroSection = document.getElementById('home');
const heroBgLayer = document.getElementById('heroBgLayer');
const heroTextLayer = document.getElementById('heroTextLayer');
const portfolioTransition = document.getElementById('portfolioTransition');
const giantPortfolioWord = document.getElementById('giantPortfolioWord');
const portfolioBridgeSub = document.getElementById('portfolioBridgeSub');

function updateScrollEffects() {
  // Hero Parallax
  if (heroSection && heroTextLayer) {
    const rect = heroSection.getBoundingClientRect();
    const scrollable = Math.max(heroSection.offsetHeight - window.innerHeight, 1);
    const progress = Math.min(Math.max(-rect.top / scrollable, 0), 1);

    heroTextLayer.style.transform = `translateY(${progress * 55}px)`;
    heroTextLayer.style.opacity = `${1 - progress * 0.65}`;

    if (heroBgLayer) {
      heroBgLayer.style.transform = `scale(${1.05 + progress * 0.06}) translateY(${progress * 25}px)`;
    }
  }

  // Zoom-Up & Dark-to-Light Morph pada Tulisan Besar "PORTFOLIO"
  if (portfolioTransition && giantPortfolioWord) {
    const rect = portfolioTransition.getBoundingClientRect();
    const scrollable = Math.max(portfolioTransition.offsetHeight - window.innerHeight, 1);
    const progress = Math.min(Math.max(-rect.top / scrollable, 0), 1);

    // Zoom membesar ke atas saat scroll
    const scaleVal = 0.85 + (progress * 0.95);
    const translateYVal = 30 - (progress * 95);
    giantPortfolioWord.style.transform = `translateY(${translateYVal}px) scale(${scaleVal})`;

    if (progress > 0.38) {
      portfolioTransition.style.backgroundColor = '#F3F4F6';
      portfolioTransition.classList.remove('topo-dark');
      portfolioTransition.classList.add('topo-light');
      giantPortfolioWord.style.color = '#0F172A';
      if (portfolioBridgeSub) portfolioBridgeSub.style.color = '#1D63ED';
    } else {
      portfolioTransition.style.backgroundColor = '#090B0E';
      portfolioTransition.classList.remove('topo-light');
      portfolioTransition.classList.add('topo-dark');
      giantPortfolioWord.style.color = '#FFFFFF';
      if (portfolioBridgeSub) portfolioBridgeSub.style.color = '#60A5FA';
    }
  }
}

/* ============================================================================
   3. FLOATING NAVBAR & MASCOT POSITIONING
   ============================================================================ */
const navLinks = document.querySelectorAll('.nav-link');
const mascot = document.getElementById('navMascot');
const floatingNav = document.getElementById('floatingNav');
const sectionIds = ['home', 'about', 'portfolio', 'contact'];

function moveMascotTo(linkEl) {
  if (!linkEl || !mascot) return;
  const mascotHalf = mascot.offsetWidth / 2 || 15;
  const leftPos = linkEl.offsetLeft + (linkEl.offsetWidth / 2) - mascotHalf;
  mascot.style.left = `${leftPos}px`;
}

function updateNavbar() {
  let current = 'home';
  sectionIds.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 220) {
      current = id;
    }
  });

  const isLight = current === 'portfolio' || current === 'contact';
  if (floatingNav) {
    floatingNav.classList.toggle('bg-slate-900/85', isLight);
    floatingNav.classList.toggle('bg-black/45', !isLight);
  }

  navLinks.forEach(link => {
    const active = link.getAttribute('data-section') === current;
    link.classList.toggle('bg-[#1D63ED]', active);
    link.classList.toggle('text-white', active);
    link.classList.toggle('shadow-md', active);
    link.classList.toggle('font-semibold', active);
    link.classList.toggle('text-white/90', !active);
    link.classList.toggle('font-medium', !active);
    if (active) moveMascotTo(link);
  });
}

window.addEventListener('scroll', () => {
  updateScrollEffects();
  updateNavbar();
});

window.addEventListener('load', () => {
  updateScrollEffects();
  updateNavbar();
  moveMascotTo(document.querySelector('.nav-link.active'));
});

window.addEventListener('resize', updateNavbar);

/* ============================================================================
   4. RADIAL SPOTLIGHT HOVER PADA FOTO PROFIL
   ============================================================================ */
const spotlightBox = document.getElementById('spotlightPortrait');
const alterEgoMask = document.getElementById('alterEgoMask');

if (spotlightBox && alterEgoMask) {
  spotlightBox.addEventListener('mousemove', (e) => {
    const rect = spotlightBox.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    alterEgoMask.style.opacity = '1';
    const mask = `radial-gradient(circle 80px at ${x}px ${y}px, black 70%, transparent 100%)`;
    alterEgoMask.style.webkitMaskImage = mask;
    alterEgoMask.style.maskImage = mask;
  });

  spotlightBox.addEventListener('mouseleave', () => {
    alterEgoMask.style.opacity = '0';
  });
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('is-visible');
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal-up').forEach(el => revealObserver.observe(el));

/* ============================================================================
   5. RENDER KARTU PORTFOLIO DINAMIS (LOAD MORE + GRID ALL + MODAL)
   ============================================================================ */
let currentTab = 'projects';
let visibleLimit = 3;
let isGridAllMode = false;

function renderCards(tab) {
  currentTab = tab;
  const carousel = document.getElementById('portfolioCarousel');
  const counterEl = document.getElementById('portfolioCounterText');
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  const toggleGridLabel = document.getElementById('toggleGridLabel');
  const prevBtn = document.getElementById('prevSlideBtn');
  const nextBtn = document.getElementById('nextSlideBtn');

  const allItems = PORTFOLIO_DATA[tab] || [];
  const itemsToShow = isGridAllMode ? allItems : allItems.slice(0, visibleLimit);

  // Switch between Horizontal Slider & Multi-Row Grid
  if (isGridAllMode) {
    carousel.className = "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-1 transition-all duration-300";
    if (prevBtn) prevBtn.classList.add('md:hidden');
    if (nextBtn) nextBtn.classList.add('md:hidden');
    if (toggleGridLabel) toggleGridLabel.textContent = "Mode Slide";
  } else {
    carousel.className = "flex lg:justify-start gap-5 sm:gap-6 overflow-x-auto pb-4 snap-x snap-mandatory no-scrollbar scroll-smooth px-1 transition-all duration-300";
    if (prevBtn) prevBtn.classList.remove('md:hidden');
    if (nextBtn) nextBtn.classList.remove('md:hidden');
    if (toggleGridLabel) toggleGridLabel.textContent = `Lihat Semua (${allItems.length})`;
  }

  // Update Counter & Load More Button State
  if (counterEl) {
    counterEl.textContent = `Menampilkan ${itemsToShow.length} dari ${allItems.length} item`;
  }
  if (loadMoreBtn) {
    if (itemsToShow.length >= allItems.length) {
      loadMoreBtn.classList.add('hidden');
    } else {
      loadMoreBtn.classList.remove('hidden');
    }
  }

  carousel.innerHTML = itemsToShow.map((item, idx) => `
    <article class="${isGridAllMode ? 'w-full' : 'snap-start shrink-0 w-[85%] sm:w-[340px]'} bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group animate-cardIn">
      <div class="relative h-48 overflow-hidden bg-slate-100">
        <img 
          src="${item.image}" 
          onerror="this.src='https://images.unsplash.com/photo-1589330694653-ded6df03f754?auto=format&fit=crop&w=800&q=80'"
          alt="${item.title}" 
          class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
        />
        <span class="absolute top-3 left-3 right-3 truncate font-mono text-[11px] font-medium px-2.5 py-1 rounded-full ${tab === 'scholar' ? 'bg-blue-600' : 'bg-slate-900/85'} text-white backdrop-blur-sm">
          ${item.category}
        </span>
      </div>
      <div class="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        <div>
          <h3 class="font-display text-base sm:text-lg font-bold text-slate-900 leading-snug">${item.title}</h3>
          <p class="text-slate-600 text-xs sm:text-sm mt-2 line-clamp-3 leading-relaxed">${item.desc}</p>
        </div>
        <div class="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <span class="font-mono text-[11px] text-slate-500 truncate">${item.tags.slice(0, 2).join(' • ')}</span>
          <button onclick="openModal('${tab}', ${idx})" class="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#1D63ED] hover:bg-blue-700 text-white font-semibold text-xs transition">
            ${tab === 'scholar' ? 'Detail Jurnal' : (tab === 'certificates' ? 'Lihat Sertifikat' : 'Details')} <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
          </button>
        </div>
      </div>
    </article>
  `).join('');

  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function switchTab(tab) {
  visibleLimit = 3;
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('bg-[#1D63ED]', 'text-white', 'shadow-lg', 'shadow-blue-600/25');
    btn.classList.add('bg-white', 'text-slate-700', 'border', 'border-slate-200');
  });
  const activeBtn = document.getElementById(`tab-${tab}`);
  if (activeBtn) {
    activeBtn.classList.add('bg-[#1D63ED]', 'text-white', 'shadow-lg', 'shadow-blue-600/25');
    activeBtn.classList.remove('bg-white', 'text-slate-700', 'border', 'border-slate-200');
  }
  renderCards(tab);
}

function loadMoreItems() {
  visibleLimit += 3;
  renderCards(currentTab);
  const carousel = document.getElementById('portfolioCarousel');
  if (carousel && !isGridAllMode) {
    setTimeout(() => carousel.scrollBy({ left: 360, behavior: 'smooth' }), 100);
  }
}

function toggleShowAllGrid() {
  isGridAllMode = !isGridAllMode;
  renderCards(currentTab);
}

function jumpToCategory(tab) {
  isGridAllMode = true;
  switchTab(tab);
  document.getElementById('portfolio').scrollIntoView({ behavior: 'smooth' });
}

function slideCards(dir) {
  const carousel = document.getElementById('portfolioCarousel');
  if (carousel) carousel.scrollBy({ left: dir * 350, behavior: 'smooth' });
}

function openModal(tab, index) {
  const item = PORTFOLIO_DATA[tab][index];
  if (!item) return;
  document.getElementById('modalImg').src = item.image;
  document.getElementById('modalBadge').textContent = item.category;
  document.getElementById('modalTitle').textContent = item.title;
  document.getElementById('modalDesc').textContent = item.desc;
  document.getElementById('modalTags').innerHTML = item.tags
    .map(t => `<span class="font-mono text-xs font-medium px-3 py-1 rounded-full bg-slate-100 text-slate-700">${t}</span>`)
    .join('');

  const linkWrap = document.getElementById('modalLinkWrap');
  if (item.link) {
    linkWrap.innerHTML = `
      <a href="${item.link}" target="_blank" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1D63ED] hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm transition">
        <span>${item.linkText || 'Buka Tautan'}</span>
        <i data-lucide="external-link" class="w-4 h-4"></i>
      </a>
    `;
  } else {
    linkWrap.innerHTML = '';
  }

  if (typeof lucide !== 'undefined') lucide.createIcons();

  const modal = document.getElementById('detailModal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeModal() {
  const modal = document.getElementById('detailModal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

/* ============================================================================
   6. RUNNING PHOTO GALLERY (DUAL INFINITE MARQUEE)
   ============================================================================ */
const GALLERY_PHOTOS = [
  { src: "assets/images/foto1.jpeg", caption: "Dokumentasi Kegiatan 1" },
  { src: "assets/images/piagam/2.jpeg", caption: "Juara 1 Kelas XII Semester Ganjil" },
  { src: "assets/images/foto2.jpeg", caption: "Dokumentasi Kegiatan 2" },
  { src: "assets/images/piagam/4.jpeg", caption: "Ketua OSIS SMA Negeri 1 Siabu" },
  { src: "assets/images/sertifikat/5.jpg", caption: "Fullstack Web Dev — Dibimbing.id" },
  { src: "assets/images/sertifikat/6.jpg", caption: "Pemrograman Web — Dicoding" },
  { src: "assets/images/sertifikat/3.jpeg", caption: "Web Design Competition 2026" },
  { src: "assets/images/sertifikat/7.jpg", caption: "Data Science — Cisco Academy" },
  { src: "assets/images/sertifikat/2.jpeg", caption: "Cybersecurity — Cisco Academy" },
  { src: "assets/images/piagam/6.jpeg", caption: "Peraih Medali Emas Jenjang PTN" },
  { src: "assets/images/sertifikat/7.jpg", caption: "Financial Literacy — Dicoding" }
];

function renderPhotoMarquee() {
  const row1 = document.getElementById('photoMarqueeRow1');
  const row2 = document.getElementById('photoMarqueeRow2');
  if (!row1 || !row2) return;

  const half = Math.ceil(GALLERY_PHOTOS.length / 2);
  const firstGroup = GALLERY_PHOTOS.slice(0, half);
  const secondGroup = GALLERY_PHOTOS.slice(half);

  const buildCards = (arr) => [...arr, ...arr].map(photo => `
    <div class="group relative shrink-0 w-60 sm:w-72 h-40 sm:h-48 bg-white p-2 rounded-2xl shadow-md border border-slate-200 overflow-hidden hover:scale-105 transition-transform duration-300">
      <img src="${photo.src}" onerror="this.src='https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80'" alt="${photo.caption}" class="w-full h-full object-cover rounded-xl" />
      <div class="absolute inset-x-2 bottom-2 px-3 py-1.5 rounded-b-xl bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
        <p class="text-[11px] font-semibold text-white truncate">${photo.caption}</p>
      </div>
    </div>
  `).join('');

  row1.innerHTML = buildCards(firstGroup);
  row2.innerHTML = buildCards(secondGroup.length ? secondGroup : firstGroup);
}

/* ============================================================================
   7. FORM KONTAK & GUESTBOOK KOMENTAR
   ============================================================================ */
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const fb = document.getElementById('contactFeedback');
  fb.classList.remove('hidden');
  e.target.reset();
  setTimeout(() => fb.classList.add('hidden'), 4000);
});

const INITIAL_COMMENTS = [
  { name: "Zahra", text: "Izin buat jadi referensi ya kak, penelitian dan website-nya keren!", date: "Nov 26, 2026", avatar: "" },
  { name: "Laurela", text: "Keren bang Risky, animasinya halus di HP maupun laptop.", date: "Nov 25, 2026", avatar: "" },
  { name: "Rekan UINSU", text: "Sukses terus publikasi jurnal Scholar & proyek webnya!", date: "Nov 24, 2026", avatar: "" }
];

function renderComments() {
  const list = JSON.parse(localStorage.getItem('risky_guestbook_v6') || 'null') || INITIAL_COMMENTS;
  const container = document.getElementById('commentsList');
  const countEl = document.getElementById('commentCount');

  countEl.textContent = `(${list.length})`;
  container.innerHTML = list.map(item => {
    const initial = item.name.charAt(0).toUpperCase();
    const avatarHtml = item.avatar
      ? `<img src="${item.avatar}" alt="${item.name}" class="w-10 h-10 rounded-full object-cover shrink-0 border border-slate-200" />`
      : `<div class="w-10 h-10 rounded-full bg-blue-100 text-blue-700 font-bold text-sm flex items-center justify-center shrink-0">${initial}</div>`;

    return `
      <div class="flex items-start justify-between gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
        <div class="flex items-start gap-3 min-w-0">
          ${avatarHtml}
          <div class="min-w-0">
            <h4 class="font-bold text-sm text-slate-900 truncate">${item.name}</h4>
            <p class="text-slate-600 text-xs sm:text-sm mt-0.5 break-words">${item.text}</p>
          </div>
        </div>
        <span class="font-mono text-[10px] text-slate-400 whitespace-nowrap shrink-0">${item.date}</span>
      </div>
    `;
  }).join('');
}

const guestAvatarInput = document.getElementById('guestAvatar');
guestAvatarInput.addEventListener('change', () => {
  const label = document.getElementById('fileLabelText');
  if (guestAvatarInput.files && guestAvatarInput.files[0]) {
    label.textContent = guestAvatarInput.files[0].name;
  }
});

document.getElementById('guestbookForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('guestName').value.trim();
  const text = document.getElementById('guestComment').value.trim();
  const file = guestAvatarInput.files[0];

  const save = (avatarUrl) => {
    const list = JSON.parse(localStorage.getItem('risky_guestbook_v6') || 'null') || [...INITIAL_COMMENTS];
    list.unshift({
      name,
      text,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      avatar: avatarUrl || ""
    });
    localStorage.setItem('risky_guestbook_v6', JSON.stringify(list));
    e.target.reset();
    document.getElementById('fileLabelText').textContent = "Choose Profile Photo";
    renderComments();
  };

  if (file) {
    const reader = new FileReader();
    reader.onload = (ev) => save(ev.target.result);
    reader.readAsDataURL(file);
  } else {
    save("");
  }
});

// Boot
renderCards('projects');
renderPhotoMarquee();
renderComments();