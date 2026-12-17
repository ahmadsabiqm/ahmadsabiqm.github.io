// 1. KAMUS TEKS ANTARMUKA (ID & EN)
const translations = {
  id: {
    nav_home: "Beranda",
    nav_business: "Bisnis",
    nav_sustainability: "Sustainability",
    nav_supply_chain: "Supply Chain",
    nav_others: "Lain-lain",
    nav_profile: "Profil",
    home_badge: "Ruang Tulisan & Gagasan",
    home_title: "Catatan Pemikiran Seputar Bisnis, Sustainability, dan Supply Chain.",
    home_desc: "Selamat datang di arsip tulisan pribadi Ahmad Sabiq Mubarok—tempat mendokumentasikan analisis model bisnis, tata kelola rantai pasok, ekonomi berkelanjutan, serta refleksi lintas disiplin.",
    topic_business_desc: "Strategi pengembangan usaha, model bisnis inklusif, kelembagaan, dan penciptaan nilai komersial.",
    topic_sust_desc: "Ekonomi sirkular, agribisnis berkelanjutan, transisi hijau, dan tata kelola dampak lingkungan.",
    topic_sc_desc: "Efisiensi rantai nilai hulu-hilir, distribusi B2B, logistik pangan, dan pengurangan susut pascapanen.",
    topic_others_desc: "Esai bebas, ulasan buku, catatan kebijakan publik, dan refleksi pengembangan diri.",
    explore_topic: "Buka Kategori →",
    latest_writing: "Tulisan Terbaru",
    category_label: "Kategori Tulisan",
    read_article: "Baca Selengkapnya →",
    back_btn: "← Kembali",
    author_role_short: "Penulis & Analis Rantai Nilai",
    profile_headline: "Business Development, Supply Chain Management & Sustainable Agribusiness",
    profile_bio_1: "Lulusan Magister (S2) Manajemen dan Bisnis dengan ketertarikan mendalam pada perancangan model bisnis inklusif, tata kelola rantai pasok pangan, ekonomi sirkular, dan strategi pengembangan usaha.",
    profile_bio_2: "Melalui riset lapangan pada kelembagaan koperasi petani, korporatisasi agribisnis, serta pemetaan distribusi komoditas B2B, saya percaya bahwa efisiensi komersial dan keberlanjutan lingkungan dapat berjalan beriringan apabila dirancang dengan struktur rantai nilai yang tepat.",
    profile_focus_title: "Fokus Kajian & Tulisan",
    focus_1: "Bisnis: Pengembangan bisnis (Business Development), strategi kemitraan B2B, dan model bisnis inklusif.",
    focus_2: "Sustainability: Ekonomi sirkular, adopsi praktik ramah lingkungan, dan tata kelola agribisnis berkelanjutan.",
    focus_3: "Supply Chain: Optimalisasi rantai pasok hulu-hilir, kelembagaan petani, dan pengurangan food loss.",
    btn_linkedin: "Terhubung di LinkedIn ↗",
    btn_email: "Kirim Email",
    footer_tagline: "Catatan Pemikiran Seputar Bisnis, Sustainability, Supply Chain & Gagasan Lainnya."
  },
  en: {
    nav_home: "Home",
    nav_business: "Business",
    nav_sustainability: "Sustainability",
    nav_supply_chain: "Supply Chain",
    nav_others: "Others",
    nav_profile: "Profile",
    home_badge: "Essays & Ideas",
    home_title: "Notes & Essays on Business, Sustainability, and Supply Chain.",
    home_desc: "Welcome to Ahmad Sabiq Mubarok's personal writing archive—documenting business model analysis, supply chain governance, sustainable economics, and cross-disciplinary reflections.",
    topic_business_desc: "Business development strategies, inclusive business models, institutional design, and commercial value creation.",
    topic_sust_desc: "Circular economy, sustainable agribusiness, green transition, and environmental impact governance.",
    topic_sc_desc: "End-to-end value chain efficiency, B2B distribution, food logistics, and post-harvest loss reduction.",
    topic_others_desc: "General essays, book reviews, public policy notes, and personal growth reflections.",
    explore_topic: "Open Category →",
    latest_writing: "Latest Writing",
    category_label: "Writing Category",
    read_article: "Read Full Essay →",
    back_btn: "← Back",
    author_role_short: "Writer & Value Chain Analyst",
    profile_headline: "Business Development, Supply Chain Management & Sustainable Agribusiness",
    profile_bio_1: "Master's graduate in Management and Business with a strong focus on inclusive business model design, food supply chain governance, circular economy, and business development strategy.",
    profile_bio_2: "Drawing from field research on farmer cooperatives, agribusiness corporatization, and B2B commodity distribution, I believe commercial efficiency and environmental sustainability reinforce each other when supported by sound value chain structures.",
    profile_focus_title: "Writing & Research Focus",
    focus_1: "Business: Business development, B2B partnership strategy, and inclusive business models.",
    focus_2: "Sustainability: Circular economy, green practice adoption, and sustainable agribusiness governance.",
    focus_3: "Supply Chain: Upstream-downstream logistics optimization, farmer institutions, and food loss reduction.",
    btn_linkedin: "Connect on LinkedIn ↗",
    btn_email: "Send Email",
    footer_tagline: "Essays & Reflections on Business, Sustainability, Supply Chain & Beyond."
  }
};

// 2. DESKRIPSI HALAMAN PER SUB-TEMA
const categoryMeta = {
  bisnis: {
    id: {
      title: "Bisnis",
      desc: "Kumpulan tulisan mengenai pengembangan bisnis (business development), model bisnis inklusif, kelembagaan usaha, dan strategi penciptaan nilai."
    },
    en: {
      title: "Business",
      desc: "Essays on business development, inclusive business models, institutional design, and value creation strategies."
    }
  },
  sustainability: {
    id: {
      title: "Sustainability",
      desc: "Catatan seputar ekonomi sirkular, praktik pertanian berkelanjutan, efisiensi sumber daya, dan dampak lingkungan dalam rantai nilai."
    },
    en: {
      title: "Sustainability",
      desc: "Notes on circular economy, sustainable agricultural practices, resource efficiency, and environmental impact across value chains."
    }
  },
  "supply-chain": {
    id: {
      title: "Supply Chain",
      desc: "Analisis distribusi komoditas B2B, manajemen logistik pangan, tata kelola rantai pasok, serta strategi menekan susut pascapanen."
    },
    en: {
      title: "Supply Chain",
      desc: "Analysis of B2B commodity distribution, food logistics management, supply chain governance, and post-harvest loss reduction."
    }
  },
  "lain-lain": {
    id: {
      title: "Lain-lain",
      desc: "Ruang esai bebas untuk refleksi kebijakan ekonomi, ulasan bacaan, catatan karier, dan topik lintas bidang lainnya."
    },
    en: {
      title: "Others",
      desc: "An open essay space for economic policy reflections, book notes, career thoughts, and other cross-disciplinary topics."
    }
  }
};

// 3. DATABASE TULISAN (TAMBAHKAN ARTIKEL BARU DI SINI)
// Kategori yang valid: "bisnis" | "sustainability" | "supply-chain" | "lain-lain"
const articlesDatabase = [
  {
    id: "model-bisnis-inklusif-koperasi",
    category: "bisnis",
    idContent: {
      badge: "Bisnis",
      title: "Model Bisnis Inklusif & Korporatisasi Petani: Pembelajaran dari Koperasi Citra Kinaraya & PT TMT",
      meta: "November 2026 • 4 menit baca",
      paragraphs: [
        "Petani kecil sering kali menghadapi hambatan struktural ketika berhadapan dengan pasar modern maupun pembeli institusional berskala besar: volume pasokan yang terfragmentasi, standar kualitas yang belum seragam, serta keterbatasan akses pembiayaan modal kerja.",
        "Melalui pengamatan pada Koperasi Citra Kinaraya dan PT TMT dalam kemitraan pasokan beras bersama PT Food Station Tjipinang Jaya, struktur kelembagaan hibrida—kombinasi entitas koperasi berbasis anggota dan perseroan terbatas yang lincah secara komersial—terbukti mampu menjembatani kesenjangan tersebut.",
        "Keberhasilan model bisnis inklusif tidak hanya bergantung pada kontrak harga, melainkan pada kejelasan pembagian risiko, pendampingan teknis budidaya, serta transparansi tata kelola dari tingkat sawah hingga penggilingan."
      ]
    },
    enContent: {
      badge: "Business",
      title: "Inclusive Business Models & Farmer Corporatization: Lessons from Koperasi Citra Kinaraya & PT TMT",
      meta: "November 2026 • 4 min read",
      paragraphs: [
        "Smallholder farmers frequently encounter structural barriers when engaging with modern retail and large institutional buyers: fragmented supply volumes, inconsistent quality standards, and constrained working capital access.",
        "Examining Koperasi Citra Kinaraya and PT TMT within their rice supply partnership with PT Food Station Tjipinang Jaya, a hybrid institutional structure—combining member-based cooperative governance with commercial corporate agility—effectively bridges these gaps.",
        "Sustainable inclusive business models rely not merely on price contracts, but on clear risk-sharing mechanisms, agronomic technical assistance, and transparent governance from farm gate to milling."
      ]
    }
  },
  {
    id: "ekonomi-sirkular-pertanian",
    category: "sustainability",
    idContent: {
      badge: "Sustainability",
      title: "Mendorong Ekonomi Sirkular di Tingkat Usaha Tani Melalui Adopsi Pupuk Organik",
      meta: "Desember 2026 • 4 menit baca",
      paragraphs: [
        "Ketergantungan tinggi pada input kimia sintetis tidak hanya menekan margin keuntungan petani saat harga pupuk berfluktuasi, tetapi juga menurunkan kesuburan tanah dalam jangka panjang.",
        "Penerapan ekonomi sirkular di sektor pertanian—dengan mengolah kembali limbah biomassa dan residu panen menjadi pupuk organik lokal—menawarkan jalan keluar ganda: menekan biaya produksi sekaligus memulihkan ekosistem lahan.",
        "Tantangan utamanya terletak pada rantai pasok input organik yang terstandar dan edukasi berbasis bukti di lapangan agar petani melihat manfaat finansial yang nyata sejak musim tanam pertama."
      ]
    },
    enContent: {
      badge: "Sustainability",
      title: "Advancing Circular Economy at the Farm Level Through Organic Fertilizer Adoption",
      meta: "December 2026 • 4 min read",
      paragraphs: [
        "Heavy reliance on synthetic chemical inputs not only squeezes farmer margins during price fluctuations, but also degrades long-term soil fertility.",
        "Applying circular economy principles in agriculture—converting biomass waste and crop residues into locally produced organic fertilizers—offers a dual solution: lowering input costs while restoring soil health.",
        "The key challenge lies in building standardized local organic input supply chains and evidence-based field demonstrations so farmers experience tangible financial returns early on."
      ]
    }
  },
  {
    id: "memangkas-food-loss-b2b",
    category: "supply-chain",
    idContent: {
      badge: "Supply Chain",
      title: "Memangkas Food Loss di Tingkat Hulu Melalui Integrasi Permintaan B2B",
      meta: "November 2026 • 3 menit baca",
      paragraphs: [
        "Sebagian besar susut pangan (food loss) pada komoditas hortikultura terjadi bukan karena produknya buruk, melainkan akibat ketidaksesuaian informasi antara ketersediaan panen di hulu dan kebutuhan riil di hilir.",
        "Pengepul lokal sering kali menampung komoditas seperti cabai, tomat, dan kentang tanpa visibilitas permintaan dua hingga tiga hari ke depan. Ketika pasar induk mengalami kelebihan pasokan, komoditas tertahan dan mengalami penurunan mutu drastis.",
        "Membangun saluran distribusi B2B berbasis pra-pemesanan (pre-order) di tingkat regional menjadi langkah praktis untuk mengubah rantai pasok dari yang semula bersifat dorong-pasokan (supply-push) menjadi tarik-permintaan (demand-pull)."
      ]
    },
    enContent: {
      badge: "Supply Chain",
      title: "Reducing Upstream Food Loss Through B2B Demand Integration",
      meta: "November 2026 • 3 min read",
      paragraphs: [
        "A significant share of horticultural food loss occurs not because produce is defective, but due to information asymmetry between upstream harvest availability and downstream buyer demand.",
        "Local collectors often aggregate perishable crops like chili, tomatoes, and potatoes without visibility into demand two to three days ahead. When wholesale markets saturate, produce sits idle and rapidly loses quality.",
        "Establishing pre-order B2B distribution channels at the regional level shifts the supply chain from a reactive supply-push model to a coordinated demand-pull system."
      ]
    }
  },
  {
    id: "catatan-lintas-disiplin-manajemen",
    category: "lain-lain",
    idContent: {
      badge: "Lain-lain",
      title: "Mengapa Pemahaman Lintas Disiplin Menjadi Keunggulan Strategis di Era Kompleksitas",
      meta: "Desember 2026 • 3 menit baca",
      paragraphs: [
        "Persoalan nyata di dunia usaha dan kebijakan publik jarang sekali hadir dalam kotak-kotak disiplin ilmu yang terpisah rapi. Sebuah keputusan rantai pasok selalu bersinggungan dengan perilaku manusia, insentif ekonomi, regulasi, hingga batasan ekologi.",
        "Membiasakan diri menulis dan menghubungkan sudut pandang manajemen bisnis dengan ilmu terapan melatih ketajaman berpikir sistemik—melihat akar masalah, bukan sekadar gejala di permukaan.",
        "Ruang catatan ini hadir sebagai wadah untuk menguji gagasan-gagasan baru, merangkum bacaan penting, dan menjaga ketajaman analisis di luar batas satu bidang tunggal."
      ]
    },
    enContent: {
      badge: "Others",
      title: "Why Cross-Disciplinary Thinking Is a Strategic Advantage in an Era of Complexity",
      meta: "December 2026 • 3 min read",
      paragraphs: [
        "Real-world challenges in business and public policy rarely arrive in neatly separated academic boxes. A single supply chain decision intersects with human behavior, economic incentives, regulation, and ecological limits.",
        "Cultivating the habit of writing and connecting business management perspectives with applied sciences sharpens systemic thinking—addressing root causes rather than surface symptoms.",
        "This notes section serves as a space to test emerging ideas, synthesize key readings, and maintain analytical rigor beyond the boundaries of a single discipline."
      ]
    }
  }
];

let currentLang = localStorage.getItem("preferredLang") || "id";
let currentPage = "beranda";
let previousPageBeforeArticle = "beranda";
let activeArticleId = null;

// 4. SISTEM PERPINDAHAN HALAMAN PENUH (TANPA SCROLL)
function navigateTo(pageKey) {
  currentPage = pageKey;

  // Tutup menu mobile jika sedang terbuka
  const navLinks = document.getElementById("nav-links");
  if (navLinks) navLinks.classList.remove("open");

  // Sembunyikan semua halaman
  document.querySelectorAll(".page-view").forEach((section) => {
    section.classList.remove("active");
  });

  // Update status aktif pada menu navigasi atas
  document.querySelectorAll(".nav-item").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("data-page") === pageKey);
  });

  // Tampilkan halaman yang dipilih
  if (pageKey === "beranda") {
    document.getElementById("page-beranda").classList.add("active");
    renderHomeArticles();
  } else if (["bisnis", "sustainability", "supply-chain", "lain-lain"].includes(pageKey)) {
    document.getElementById("page-kategori").classList.add("active");
    renderCategoryPage(pageKey);
  } else if (pageKey === "profil") {
    document.getElementById("page-profil").classList.add("active");
  }

  // Perbarui hash URL dan gulir layar ke paling atas
  if (window.location.hash !== `#${pageKey}`) {
    history.pushState(null, "", `#${pageKey}`);
  }
  window.scrollTo({ top: 0, behavior: "instant" });
}

// 5. MERENDER DAFTAR ARTIKEL DI BERANDA
function renderHomeArticles() {
  const container = document.getElementById("home-article-list");
  const counterEl = document.getElementById("home-article-count");
  if (!container) return;

  container.innerHTML = "";
  const total = articlesDatabase.length;
  if (counterEl) {
    counterEl.textContent = currentLang === "id" ? `${total} Tulisan` : `${total} Essays`;
  }

  articlesDatabase.forEach((article) => {
    container.appendChild(createArticleCard(article));
  });
}

// 6. MERENDER HALAMAN KATEGORI SPESIFIK
function renderCategoryPage(categoryKey) {
  const meta = categoryMeta[categoryKey][currentLang];
  document.getElementById("category-page-title").textContent = meta.title;
  document.getElementById("category-page-desc").textContent = meta.desc;

  const container = document.getElementById("category-article-list");
  container.innerHTML = "";

  const filtered = articlesDatabase.filter((item) => item.category === categoryKey);

  if (filtered.length === 0) {
    container.innerHTML = `<p style="color: var(--text-muted);">${
      currentLang === "id" ? "Belum ada tulisan pada kategori ini." : "No essays published in this category yet."
    }</p>`;
    return;
  }

  filtered.forEach((article) => {
    container.appendChild(createArticleCard(article));
  });
}

// 7. MEMBUAT KARTU ARTIKEL
function createArticleCard(article) {
  const localized = currentLang === "id" ? article.idContent : article.enContent;
  const readLabel = translations[currentLang].read_article;

  const card = document.createElement("article");
  card.className = "article-card";
  card.onclick = () => openArticlePage(article.id);

  card.innerHTML = `
    <div class="article-card-top">
      <span class="article-tag">${localized.badge}</span>
      <span class="article-meta">${localized.meta}</span>
    </div>
    <h3>${localized.title}</h3>
    <p>${localized.paragraphs[0]}</p>
    <span class="read-more-label">${readLabel}</span>
  `;

  return card;
}

// 8. MEMBUKA HALAMAN BACA ARTIKEL PENUH
function openArticlePage(articleId) {
  const article = articlesDatabase.find((item) => item.id === articleId);
  if (!article) return;

  if (currentPage !== "artikel") {
    previousPageBeforeArticle = currentPage;
  }
  currentPage = "artikel";
  activeArticleId = articleId;

  const localized = currentLang === "id" ? article.idContent : article.enContent;

  document.getElementById("reader-badge").textContent = localized.badge;
  document.getElementById("reader-meta").textContent = localized.meta;
  document.getElementById("reader-title").textContent = localized.title;
  document.getElementById("reader-body").innerHTML = localized.paragraphs
    .map((paragraph) => `<p>${paragraph}</p>`)
    .join("");

  document.querySelectorAll(".page-view").forEach((section) => {
    section.classList.remove("active");
  });
  document.getElementById("page-artikel").classList.add("active");

  history.pushState(null, "", `#artikel/${articleId}`);
  window.scrollTo({ top: 0, behavior: "instant" });
}

function goBackFromArticle() {
  activeArticleId = null;
  navigateTo(previousPageBeforeArticle || "beranda");
}

// 9. TOGGLE MENU MOBILE & SAKELAR BAHASA
function toggleMobileMenu() {
  document.getElementById("nav-links").classList.toggle("open");
}

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("preferredLang", lang);
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  document.getElementById("btn-id").classList.toggle("active", lang === "id");
  document.getElementById("btn-en").classList.toggle("active", lang === "en");

  // Render ulang halaman yang sedang aktif dalam bahasa baru
  if (currentPage === "beranda") {
    renderHomeArticles();
  } else if (["bisnis", "sustainability", "supply-chain", "lain-lain"].includes(currentPage)) {
    renderCategoryPage(currentPage);
  } else if (currentPage === "artikel" && activeArticleId) {
    openArticlePage(activeArticleId);
  }
}

// 10. INISIALISASI & DUKUNGAN TOMBOL BACK BROWSER
function handleInitialRoute() {
  const hash = window.location.hash.replace("#", "");
  if (hash.startsWith("artikel/")) {
    const artId = hash.replace("artikel/", "");
    openArticlePage(artId);
  } else if (["bisnis", "sustainability", "supply-chain", "lain-lain", "profil"].includes(hash)) {
    navigateTo(hash);
  } else {
    navigateTo("beranda");
  }
}

window.addEventListener("popstate", handleInitialRoute);

document.addEventListener("DOMContentLoaded", () => {
  setLanguage(currentLang);
  handleInitialRoute();
});