/**
 * Study Space Finder — Logika Utama (Phase 1: Fundamental)
 * Bertanggung jawab merender daftar tempat belajar dari data.js ke halaman HTML.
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
    </article>
  `;
}

/**
 * Merender daftar tempat belajar ke dalam elemen #space-list
 * serta memperbarui badge jumlah lokasi pada #total-spaces.
 * @param {Array<Object>} spaces - Array berisi data tempat belajar.
 */
function renderSpaces(spaces) {
  const spaceListElement = document.getElementById("space-list");
  const totalSpacesElement = document.getElementById("total-spaces");

  if (!spaceListElement || !totalSpacesElement) {
    return;
  }

  // Bersihkan isi kontainer sebelum merender ulang
  spaceListElement.innerHTML = "";

  // Perbarui informasi jumlah lokasi yang ditampilkan
  totalSpacesElement.textContent = `Menampilkan ${spaces.length} tempat`;

  // Gabungkan seluruh kartu HTML dan masukkan ke DOM
  const cardsHtml = spaces.map((space) => createSpaceCard(space)).join("");
  spaceListElement.innerHTML = cardsHtml;
}

// Jalankan render pertama kali saat seluruh dokumen HTML selesai dimuat
document.addEventListener("DOMContentLoaded", () => {
  renderSpaces(studySpaces);
});
