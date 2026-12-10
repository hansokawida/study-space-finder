/**
 * Study Space Finder — Logika Utama
 * Bertanggung jawab merender daftar tempat belajar, pencarian real-time,
 * filter multi-kriteria, ringkasan hero, empty state, dan modal detail tempat.
 */

const HERO_RING_CIRCUMFERENCE = 2 * Math.PI * 26;

/**
 * Memformat biaya (cost_idr) menjadi teks Rupiah atau "Gratis".
 * @param {number} costIdr - Biaya dalam satuan Rupiah.
 * @returns {string} Contoh: "Gratis" atau "Rp 25.000"
 */
function formatCost(costIdr) {
  if (costIdr === 0) {
    return "Gratis";
  }
  return "Rp " + costIdr.toLocaleString("id-ID");
}

/**
 * Mengubah nilai tingkat kebisingan (noise) menjadi label Bahasa Indonesia.
 * @param {string} noise - Nilai "tenang", "sedang", atau "ramai".
 * @returns {string} Label suasana tempat belajar.
 */
function formatNoise(noise) {
  const noiseLabels = {
    tenang: "Tenang",
    sedang: "Sedang",
    ramai: "Ramai"
  };
  return noiseLabels[noise] || noise;
}

/**
 * Menentukan class CSS warna badge pastel berdasarkan kategori tipe tempat.
 * @param {string} type - Tipe tempat belajar.
 * @returns {string} Nama class CSS untuk badge kategori.
 */
function getTypeBadgeClass(type) {
  const badgeClasses = {
    Perpustakaan: "type-perpustakaan",
    Kafe: "type-kafe",
    "Ruang terbuka": "type-ruang-terbuka",
    Coworking: "type-coworking",
    "Ruang kampus": "type-ruang-kampus"
  };
  return badgeClasses[type] || "type-coworking";
}

/**
 * Menyusun markup HTML kartu minimalis untuk satu objek tempat belajar.
 * @param {Object} space - Satu objek data dari array studySpaces.
 * @returns {string} String HTML kartu tempat belajar.
 */
function createSpaceCard(space) {
  const costText = formatCost(space.cost_idr);
  const priceClass = space.cost_idr === 0 ? "price-value-free" : "";
  const typeClass = getTypeBadgeClass(space.type);
  const noiseText = formatNoise(space.noise);

  const studyModeText = space.group_friendly ? "Bisa Kelompok" : "Belajar Mandiri";
  const studyModeIcon = space.group_friendly ? "bi-people-fill" : "bi-person-fill";

  const wifiIcon = space.wifi ? "bi-wifi" : "bi-wifi-off";
  const wifiText = space.wifi ? "Tersedia" : "Tidak Ada";
  const wifiIconClass = space.wifi ? "" : "metric-icon-muted";
  const wifiValueClass = space.wifi ? "" : "metric-value-muted";

  const outletIcon = space.power_outlet ? "bi-plug-fill" : "bi-plug";
  const outletText = space.power_outlet ? "Tersedia" : "Tidak Ada";
  const outletIconClass = space.power_outlet ? "" : "metric-icon-muted";
  const outletValueClass = space.power_outlet ? "" : "metric-value-muted";

  return `
    <article class="card space-card">
      <!-- Baris Atas: Nama Tempat & Badge Kategori Pastel -->
      <div class="space-card-top">
        <h2 class="space-name mb-0">${space.name}</h2>
        <span class="type-badge ${typeClass}">${space.type}</span>
      </div>

      <!-- Baris Tengah: Mini-Metric 2x2 dengan Ikon Bulat Pastel -->
      <div class="metric-grid">
        <div class="metric-tile">
          <span class="metric-icon-circle" aria-hidden="true">
            <i class="bi bi-volume-down-fill"></i>
          </span>
          <div class="metric-text">
            <span class="metric-label">Suasana</span>
            <span class="metric-value">${noiseText}</span>
          </div>
        </div>

        <div class="metric-tile">
          <span class="metric-icon-circle" aria-hidden="true">
            <i class="bi bi-person-lines-fill"></i>
          </span>
          <div class="metric-text">
            <span class="metric-label">Kapasitas</span>
            <span class="metric-value">Maks. ${space.capacity} org</span>
          </div>
        </div>

        <div class="metric-tile">
          <span class="metric-icon-circle ${wifiIconClass}" aria-hidden="true">
            <i class="bi ${wifiIcon}"></i>
          </span>
          <div class="metric-text">
            <span class="metric-label">Wi-Fi</span>
            <span class="metric-value ${wifiValueClass}">${wifiText}</span>
          </div>
        </div>

        <div class="metric-tile">
          <span class="metric-icon-circle ${outletIconClass}" aria-hidden="true">
            <i class="bi ${outletIcon}"></i>
          </span>
          <div class="metric-text">
            <span class="metric-label">Stopkontak</span>
            <span class="metric-value ${outletValueClass}">${outletText}</span>
          </div>
        </div>
      </div>

      <!-- Mode Belajar -->
      <div class="mode-tag-row">
        <span class="mode-pill">
          <i class="bi ${studyModeIcon}" aria-hidden="true"></i>
          ${studyModeText}
        </span>
      </div>

      <!-- Baris Bawah: Biaya & Tombol Pill Lihat Detail -->
      <div class="space-card-footer">
        <div class="price-block">
          <span class="price-caption">Estimasi Biaya</span>
          <span class="price-value ${priceClass}">${costText}</span>
        </div>
        <button type="button" class="btn btn-detail-card" data-id="${space.id}">
          Lihat Detail
          <i class="bi bi-arrow-right-short fs-6" aria-hidden="true"></i>
        </button>
      </div>
    </article>
  `;
}

/**
 * Menyusun markup HTML tampilan Empty State saat hasil pencarian/filter kosong.
 * @returns {string} String HTML empty state.
 */
function createEmptyState() {
  return `
    <div class="empty-state text-center">
      <div class="empty-state-icon mx-auto mb-3">
        <i class="bi bi-search" aria-hidden="true"></i>
      </div>
      <h2 class="empty-state-title mb-1">Tempat belajar tidak ditemukan</h2>
      <p class="empty-state-desc mb-3">
        Belum ada lokasi yang cocok dengan kata kunci atau kombinasi filter yang kamu pilih.
      </p>
      <button type="button" id="empty-reset-btn" class="btn btn-empty-reset">
        <i class="bi bi-arrow-counterclockwise me-1" aria-hidden="true"></i>Reset Pencarian & Filter
      </button>
    </div>
  `;
}

/**
 * Memperbarui ringkasan jumlah lokasi dan indikator lingkaran progres di hero card.
 * @param {number} matchedCount - Jumlah tempat belajar yang cocok.
 * @param {number} totalCount - Total seluruh tempat belajar.
 */
function updateHeroSummary(matchedCount, totalCount) {
  const totalSpacesElement = document.getElementById("total-spaces");
  const countNumberElement = document.getElementById("hero-count-number");
  const countTotalElement = document.getElementById("hero-count-total");
  const progressArcElement = document.getElementById("hero-progress-arc");

  if (totalSpacesElement) {
    totalSpacesElement.textContent = `Menampilkan ${matchedCount} dari ${totalCount} tempat`;
  }

  if (countNumberElement) {
    countNumberElement.textContent = String(matchedCount);
  }

  if (countTotalElement) {
    countTotalElement.textContent = `/${totalCount}`;
  }

  if (progressArcElement && totalCount > 0) {
    const ratio = matchedCount / totalCount;
    const dashOffset = HERO_RING_CIRCUMFERENCE * (1 - ratio);
    progressArcElement.style.strokeDasharray = `${HERO_RING_CIRCUMFERENCE}`;
    progressArcElement.style.strokeDashoffset = `${dashOffset}`;
  }
}

/**
 * Merender daftar tempat belajar ke dalam elemen #space-list,
 * memperbarui ringkasan hero (#total-spaces), serta menampilkan
 * Empty State jika hasil kosong.
 * @param {Array<Object>} spaces - Array berisi data tempat belajar yang akan ditampilkan.
 */
function renderSpaces(spaces) {
  const spaceListElement = document.getElementById("space-list");

  if (!spaceListElement) {
    return;
  }

  // Bersihkan isi kontainer sebelum merender ulang
  spaceListElement.innerHTML = "";

  // Perbarui ringkasan lokasi dan indikator lingkaran pada hero card
  updateHeroSummary(spaces.length, studySpaces.length);

  // Tampilkan Empty State jika tidak ada tempat yang cocok
  if (spaces.length === 0) {
    spaceListElement.innerHTML = createEmptyState();
    const emptyResetBtn = document.getElementById("empty-reset-btn");
    if (emptyResetBtn) {
      emptyResetBtn.addEventListener("click", resetFilters);
    }
    return;
  }

  // Gabungkan seluruh kartu HTML dan masukkan ke DOM
  const cardsHtml = spaces.map((space) => createSpaceCard(space)).join("");
  spaceListElement.innerHTML = cardsHtml;
}

/**
 * Menampilkan atau menyembunyikan tombol hapus cepat pada kolom pencarian.
 */
function updateClearSearchVisibility() {
  const searchInput = document.getElementById("search-input");
  const clearSearchBtn = document.getElementById("clear-search");

  if (!searchInput || !clearSearchBtn) {
    return;
  }

  const hasText = searchInput.value.length > 0;
  clearSearchBtn.classList.toggle("d-none", !hasText);
}

/**
 * Menyaring daftar studySpaces secara real-time berdasarkan input pencarian,
 * dropdown kategori/suasana, serta checkbox fasilitas dan biaya.
 */
function applyFilters() {
  const searchInput = document.getElementById("search-input");
  const typeSelect = document.getElementById("filter-type");
  const noiseSelect = document.getElementById("filter-noise");
  const wifiCheckbox = document.getElementById("filter-wifi");
  const outletCheckbox = document.getElementById("filter-outlet");
  const freeCheckbox = document.getElementById("filter-free");

  const keyword = searchInput ? searchInput.value.trim().toLowerCase() : "";
  const selectedType = typeSelect ? typeSelect.value : "";
  const selectedNoise = noiseSelect ? noiseSelect.value : "";
  const requireWifi = wifiCheckbox ? wifiCheckbox.checked : false;
  const requireOutlet = outletCheckbox ? outletCheckbox.checked : false;
  const onlyFree = freeCheckbox ? freeCheckbox.checked : false;

  updateClearSearchVisibility();

  const filteredSpaces = studySpaces.filter((space) => {
    const matchesSearch =
      keyword === "" || space.name.toLowerCase().includes(keyword);
    const matchesType =
      selectedType === "" || space.type === selectedType;
    const matchesNoise =
      selectedNoise === "" || space.noise === selectedNoise;
    const matchesWifi = !requireWifi || space.wifi === true;
    const matchesOutlet = !requireOutlet || space.power_outlet === true;
    const matchesFree = !onlyFree || space.cost_idr === 0;

    return (
      matchesSearch &&
      matchesType &&
      matchesNoise &&
      matchesWifi &&
      matchesOutlet &&
      matchesFree
    );
  });

  renderSpaces(filteredSpaces);
}

/**
 * Mengembalikan seluruh input pencarian dan filter ke kondisi awal,
 * lalu menampilkan kembali seluruh 10 tempat belajar.
 */
function resetFilters() {
  const searchInput = document.getElementById("search-input");
  const typeSelect = document.getElementById("filter-type");
  const noiseSelect = document.getElementById("filter-noise");
  const wifiCheckbox = document.getElementById("filter-wifi");
  const outletCheckbox = document.getElementById("filter-outlet");
  const freeCheckbox = document.getElementById("filter-free");

  if (searchInput) searchInput.value = "";
  if (typeSelect) typeSelect.value = "";
  if (noiseSelect) noiseSelect.value = "";
  if (wifiCheckbox) wifiCheckbox.checked = false;
  if (outletCheckbox) outletCheckbox.checked = false;
  if (freeCheckbox) freeCheckbox.checked = false;

  updateClearSearchVisibility();
  renderSpaces(studySpaces);
}

/**
 * Membuka modal detail tempat belajar berdasarkan ID dan mengisi seluruh
 * informasi lengkap dalam tile statistik bernuansa biru pastel.
 * @param {number|string} spaceId - ID unik tempat belajar.
 */
function openSpaceDetail(spaceId) {
  const space = studySpaces.find((item) => item.id === Number(spaceId));
  const modalElement = document.getElementById("spaceDetailModal");
  const modalTypeElement = document.getElementById("modal-space-type");
  const modalNameElement = document.getElementById("modal-space-name");
  const modalBodyElement = document.getElementById("modal-space-body");

  if (!space || !modalElement || !modalTypeElement || !modalNameElement || !modalBodyElement) {
    return;
  }

  const typeClass = getTypeBadgeClass(space.type);
  const costText = formatCost(space.cost_idr);
  const costValueClass = space.cost_idr === 0 ? "modal-stat-value-accent" : "";
  const noiseText = `Suasana ${formatNoise(space.noise)}`;

  const wifiText = space.wifi ? "Tersedia" : "Tidak Tersedia";
  const wifiIconClass = space.wifi ? "" : "modal-stat-icon-muted";
  const wifiValueClass = space.wifi ? "modal-stat-value-accent" : "modal-stat-value-muted";

  const outletText = space.power_outlet ? "Tersedia" : "Tidak Tersedia";
  const outletIconClass = space.power_outlet ? "" : "modal-stat-icon-muted";
  const outletValueClass = space.power_outlet ? "modal-stat-value-accent" : "modal-stat-value-muted";

  const studyModeText = space.group_friendly
    ? "Cocok untuk Kerja Kelompok"
    : "Lebih Cocok Belajar Mandiri";
  const studyModeIcon = space.group_friendly ? "bi-people-fill" : "bi-person-fill";

  modalTypeElement.className = `type-badge ${typeClass} mb-2`;
  modalTypeElement.textContent = space.type;
  modalNameElement.textContent = space.name;

  modalBodyElement.innerHTML = `
    <div class="modal-stat-grid">
      <div class="modal-stat-tile">
        <div class="modal-stat-head">
          <span class="modal-stat-icon" aria-hidden="true">
            <i class="bi bi-volume-down-fill"></i>
          </span>
          <span class="modal-stat-label">Suasana</span>
        </div>
        <span class="modal-stat-value">${noiseText}</span>
      </div>

      <div class="modal-stat-tile">
        <div class="modal-stat-head">
          <span class="modal-stat-icon" aria-hidden="true">
            <i class="bi bi-person-lines-fill"></i>
          </span>
          <span class="modal-stat-label">Kapasitas</span>
        </div>
        <span class="modal-stat-value">${space.capacity} orang</span>
      </div>

      <div class="modal-stat-tile">
        <div class="modal-stat-head">
          <span class="modal-stat-icon ${wifiIconClass}" aria-hidden="true">
            <i class="bi ${space.wifi ? "bi-wifi" : "bi-wifi-off"}"></i>
          </span>
          <span class="modal-stat-label">Wi-Fi</span>
        </div>
        <span class="modal-stat-value ${wifiValueClass}">${wifiText}</span>
      </div>

      <div class="modal-stat-tile">
        <div class="modal-stat-head">
          <span class="modal-stat-icon ${outletIconClass}" aria-hidden="true">
            <i class="bi ${space.power_outlet ? "bi-plug-fill" : "bi-plug"}"></i>
          </span>
          <span class="modal-stat-label">Stopkontak</span>
        </div>
        <span class="modal-stat-value ${outletValueClass}">${outletText}</span>
      </div>

      <div class="modal-stat-tile modal-stat-tile-wide">
        <div class="modal-stat-head">
          <span class="modal-stat-icon" aria-hidden="true">
            <i class="bi ${studyModeIcon}"></i>
          </span>
          <div>
            <span class="modal-stat-label d-block">Mode Belajar</span>
            <span class="modal-stat-value">${studyModeText}</span>
          </div>
        </div>
      </div>

      <div class="modal-stat-tile modal-stat-tile-wide modal-stat-tile-highlight">
        <div class="modal-stat-head">
          <span class="modal-stat-icon" aria-hidden="true">
            <i class="bi bi-cash-coin"></i>
          </span>
          <span class="modal-stat-label">Estimasi Biaya</span>
        </div>
        <span class="modal-stat-value ${costValueClass}">${costText}</span>
      </div>
    </div>
  `;

  if (typeof bootstrap !== "undefined" && bootstrap.Modal) {
    const modalInstance = bootstrap.Modal.getOrCreateInstance(modalElement);
    modalInstance.show();
  }
}

/**
 * Menghubungkan seluruh elemen kontrol pencarian, filter, dan tombol detail dengan event listener.
 */
function setupEventListeners() {
  const searchInput = document.getElementById("search-input");
  const clearSearchBtn = document.getElementById("clear-search");
  const typeSelect = document.getElementById("filter-type");
  const noiseSelect = document.getElementById("filter-noise");
  const wifiCheckbox = document.getElementById("filter-wifi");
  const outletCheckbox = document.getElementById("filter-outlet");
  const freeCheckbox = document.getElementById("filter-free");
  const resetBtn = document.getElementById("reset-filters");
  const spaceListElement = document.getElementById("space-list");

  if (searchInput) {
    searchInput.addEventListener("input", applyFilters);
  }

  if (clearSearchBtn && searchInput) {
    clearSearchBtn.addEventListener("click", () => {
      searchInput.value = "";
      searchInput.focus();
      applyFilters();
    });
  }

  if (typeSelect) typeSelect.addEventListener("change", applyFilters);
  if (noiseSelect) noiseSelect.addEventListener("change", applyFilters);
  if (wifiCheckbox) wifiCheckbox.addEventListener("change", applyFilters);
  if (outletCheckbox) outletCheckbox.addEventListener("change", applyFilters);
  if (freeCheckbox) freeCheckbox.addEventListener("change", applyFilters);

  if (resetBtn) {
    resetBtn.addEventListener("click", resetFilters);
  }

  // Event delegation untuk tombol "Lihat Detail" pada setiap kartu
  if (spaceListElement) {
    spaceListElement.addEventListener("click", (event) => {
      const detailButton = event.target.closest(".btn-detail-card");
      if (detailButton) {
        openSpaceDetail(detailButton.dataset.id);
      }
    });
  }
}

// Inisialisasi aplikasi saat seluruh dokumen HTML selesai dimuat
document.addEventListener("DOMContentLoaded", () => {
  setupEventListeners();
  updateClearSearchVisibility();
  renderSpaces(studySpaces);
});
