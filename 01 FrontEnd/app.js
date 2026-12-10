/**
 * Study Space Finder — Logika Utama
 * Bertanggung jawab merender daftar tempat belajar, pencarian real-time,
 * filter multi-kriteria, tampilan empty state, dan modal detail tempat.
 */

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
    tenang: "Suasana Tenang",
    sedang: "Suasana Sedang",
    ramai: "Suasana Ramai"
  };
  return noiseLabels[noise] || noise;
}

/**
 * Menentukan class CSS warna badge berdasarkan kategori tipe tempat.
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
 * Menyusun markup HTML kartu untuk satu objek tempat belajar.
 * @param {Object} space - Satu objek data dari array studySpaces.
 * @returns {string} String HTML kartu Bootstrap.
 */
function createSpaceCard(space) {
  const costText = formatCost(space.cost_idr);
  const costClass = space.cost_idr === 0 ? "cost-free" : "cost-paid";
  const typeClass = getTypeBadgeClass(space.type);
  const noiseText = formatNoise(space.noise);
  const studyModeText = space.group_friendly ? "Bisa Kelompok" : "Belajar Mandiri";
  const studyModeIcon = space.group_friendly ? "bi-people-fill" : "bi-person-fill";

  const wifiClass = space.wifi ? "facility-available" : "facility-unavailable";
  const wifiIcon = space.wifi ? "bi-wifi" : "bi-wifi-off";
  const wifiText = space.wifi ? "Wi-Fi Tersedia" : "Tanpa Wi-Fi";

  const outletClass = space.power_outlet ? "facility-available" : "facility-unavailable";
  const outletIcon = space.power_outlet ? "bi-plug-fill" : "bi-plug";
  const outletText = space.power_outlet ? "Ada Stopkontak" : "Tanpa Stopkontak";

  return `
    <article class="card space-card border-0">
      <div class="d-flex justify-content-between align-items-start gap-2">
        <div>
          <span class="type-badge ${typeClass} mb-2">${space.type}</span>
          <h2 class="space-name mb-0">${space.name}</h2>
        </div>
        <span class="cost-badge ${costClass}">${costText}</span>
      </div>

      <div class="space-meta">
        <span class="meta-item">
          <i class="bi bi-volume-down-fill" aria-hidden="true"></i>
          ${noiseText}
        </span>
        <span class="meta-item">
          <i class="bi bi-person-lines-fill" aria-hidden="true"></i>
          Kapasitas maks. ${space.capacity} orang
        </span>
        <span class="meta-item">
          <i class="bi ${studyModeIcon}" aria-hidden="true"></i>
          ${studyModeText}
        </span>
      </div>

      <div class="facility-list">
        <span class="facility-pill ${wifiClass}">
          <i class="bi ${wifiIcon}" aria-hidden="true"></i>
          ${wifiText}
        </span>
        <span class="facility-pill ${outletClass}">
          <i class="bi ${outletIcon}" aria-hidden="true"></i>
          ${outletText}
        </span>
      </div>

      <button type="button" class="btn btn-detail-card w-100" data-id="${space.id}">
        <i class="bi bi-info-circle" aria-hidden="true"></i>
        Lihat Detail
      </button>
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
      <button type="button" id="empty-reset-btn" class="btn btn-primary btn-sm rounded-pill px-3 py-2 fw-semibold">
        <i class="bi bi-arrow-counterclockwise me-1" aria-hidden="true"></i>Reset Pencarian & Filter
      </button>
    </div>
  `;
}

/**
 * Merender daftar tempat belajar ke dalam elemen #space-list,
 * memperbarui jumlah lokasi pada #total-spaces, serta menampilkan
 * Empty State jika hasil kosong.
 * @param {Array<Object>} spaces - Array berisi data tempat belajar yang akan ditampilkan.
 */
function renderSpaces(spaces) {
  const spaceListElement = document.getElementById("space-list");
  const totalSpacesElement = document.getElementById("total-spaces");

  if (!spaceListElement || !totalSpacesElement) {
    return;
  }

  // Bersihkan isi kontainer sebelum merender ulang
  spaceListElement.innerHTML = "";

  // Perbarui informasi jumlah lokasi secara dinamis
  totalSpacesElement.textContent = `Menampilkan ${spaces.length} dari ${studySpaces.length} tempat`;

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
 * informasi lengkap tempat tersebut dalam Bahasa Indonesia.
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
  const costClass = space.cost_idr === 0 ? "detail-status-yes" : "";
  const noiseText = formatNoise(space.noise);
  const wifiText = space.wifi ? "Tersedia" : "Tidak Tersedia";
  const wifiStatusClass = space.wifi ? "detail-status-yes" : "detail-status-no";
  const outletText = space.power_outlet ? "Tersedia" : "Tidak Tersedia";
  const outletStatusClass = space.power_outlet ? "detail-status-yes" : "detail-status-no";
  const studyModeText = space.group_friendly
    ? "Cocok untuk Kerja Kelompok"
    : "Lebih Cocok Belajar Mandiri";

  modalTypeElement.className = `type-badge ${typeClass} mb-2`;
  modalTypeElement.textContent = space.type;
  modalNameElement.textContent = space.name;

  modalBodyElement.innerHTML = `
    <div class="detail-info-list">
      <div class="detail-info-row">
        <span class="detail-info-label">
          <i class="bi bi-volume-down-fill" aria-hidden="true"></i>Suasana
        </span>
        <span class="detail-info-value">${noiseText}</span>
      </div>

      <div class="detail-info-row">
        <span class="detail-info-label">
          <i class="bi bi-person-lines-fill" aria-hidden="true"></i>Kapasitas
        </span>
        <span class="detail-info-value">${space.capacity} orang</span>
      </div>

      <div class="detail-info-row">
        <span class="detail-info-label">
          <i class="bi bi-wifi" aria-hidden="true"></i>Wi-Fi
        </span>
        <span class="detail-info-value ${wifiStatusClass}">${wifiText}</span>
      </div>

      <div class="detail-info-row">
        <span class="detail-info-label">
          <i class="bi bi-plug-fill" aria-hidden="true"></i>Stopkontak
        </span>
        <span class="detail-info-value ${outletStatusClass}">${outletText}</span>
      </div>

      <div class="detail-info-row">
        <span class="detail-info-label">
          <i class="bi bi-people-fill" aria-hidden="true"></i>Mode Belajar
        </span>
        <span class="detail-info-value">${studyModeText}</span>
      </div>

      <div class="detail-info-row">
        <span class="detail-info-label">
          <i class="bi bi-cash-coin" aria-hidden="true"></i>Biaya
        </span>
        <span class="detail-info-value ${costClass}">${costText}</span>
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
