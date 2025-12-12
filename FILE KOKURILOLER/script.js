document.addEventListener('DOMContentLoaded', () => {
    // --- 1. DUMMY DATA WARISAN TAKBENDA ---
    const heritageData = [
        { id: 1, nama: "Rambu Solo", tipe: "Ritual Adat", provinsi: "Sulawesi Selatan", kabupaten: "Tana Toraja", filosofi: "Upacara pemakaman adat yang mewah sebagai bentuk penghormatan terakhir.", waktu: "Musim Kemarau", status: "Aktif Terjaga" },
        { id: 2, nama: "Nasi Tumpeng", tipe: "Kuliner Filosofis", provinsi: "D.I. Yogyakarta", kabupaten: "Yogyakarta", filosofi: "Nasi kerucut kuning yang melambangkan gunung, sebagai persembahan syukur.", waktu: "Syukuran", status: "Aktif Terjaga" },
        { id: 3, nama: "Tari Piring", tipe: "Seni Pertunjukan", provinsi: "Sumatera Barat", kabupaten: "Tanah Datar", filosofi: "Tarian yang menggambarkan kegembiraan saat panen, piring diletakkan di telapak tangan.", waktu: "Panen Raya", status: "Aktif Terjaga" },
        { id: 4, nama: "Upacara Bakar Batu", tipe: "Ritual Adat", provinsi: "Papua", kabupaten: "Pegunungan Bintang", filosofi: "Ritual memasak bersama menggunakan batu yang dipanaskan sebagai lambang perdamaian.", waktu: "Perayaan/Perdamaian", status: "Aktif Terjaga" },
        { id: 5, nama: "Gandrung Banyuwangi", tipe: "Seni Pertunjukan", provinsi: "Jawa Timur", kabupaten: "Banyuwangi", filosofi: "Tarian selamat datang yang diiringi musik tradisional khas Osing.", waktu: "Acara Resmi/Festival", status: "Aktif Terjaga" },
        { id: 6, nama: "Tenun Ikat Sumba", tipe: "Kerajinan", provinsi: "Nusa Tenggara Timur", kabupaten: "Sumba Timur", filosofi: "Kain tenun yang sarat motif alam dan spiritual, penting dalam upacara adat.", waktu: "Musim Kemarau", status: "Terancam Punah" },
        { id: 7, nama: "Sisingaan", tipe: "Seni Pertunjukan", provinsi: "Jawa Barat", kabupaten: "Subang", filosofi: "Kesenian rakyat di mana anak diarak menggunakan boneka singa raksasa.", waktu: "Khitanan/Perayaan", status: "Aktif Terjaga" },
        { id: 8, nama: "Gudeg", tipe: "Kuliner Filosofis", provinsi: "D.I. Yogyakarta", kabupaten: "Yogyakarta", filosofi: "Nangka muda yang dimasak lama hingga manis. Melambangkan kesabaran dan ketekunan.", waktu: "Harian/Perjamuan", status: "Aktif Terjaga" },
        { id: 9, nama: "Ma'nene", tipe: "Ritual Adat", provinsi: "Sulawesi Selatan", kabupaten: "Tana Toraja", filosofi: "Ritual mengganti pakaian jenazah leluhur sebagai wujud kecintaan keluarga.", waktu: "Agustus", status: "Aktif Terjaga" }
    ];

    // --- 2. SETUP ELEMEN DOM ---
    const filterProvinsiSelect = document.getElementById('filterProvinsi');
    const filterKabupatenSelect = document.getElementById('filterKabupaten');
    const cultureListDiv = document.getElementById('culture-list');
    const noResultsMessage = document.getElementById('no-results');
    const loadingMessage = document.getElementById('loading-message');

    // --- 3. INJEKSI PROVINSI KE FILTER ---
    const provinces = [...new Set(heritageData.map(item => item.provinsi))].sort();
    provinces.forEach(province => {
        const option = document.createElement('option');
        option.value = province;
        option.textContent = province;
        filterProvinsiSelect.appendChild(option);
    });

    // --- 4. FUNGSI HIRARKIS: PERBARUI KABUPATEN/KOTA ---
    window.updateKabupatenFilter = function() {
        const selectedProvinsi = filterProvinsiSelect.value;
        
        // Reset filter Kabupaten
        filterKabupatenSelect.innerHTML = '<option value="Semua">Semua Kab/Kota</option>';
        filterKabupatenSelect.disabled = true; // Non-aktifkan default

        if (selectedProvinsi !== 'Semua') {
            const kabupatenOptions = [...new Set(heritageData
                .filter(item => item.provinsi === selectedProvinsi)
                .map(item => item.kabupaten)
            )].sort();

            kabupatenOptions.forEach(kab => {
                const option = document.createElement('option');
                option.value = kab;
                option.textContent = kab;
                filterKabupatenSelect.appendChild(option);
            });
            filterKabupatenSelect.disabled = false; // Aktifkan jika provinsi dipilih
        }

        // Jalankan pencarian setelah filter diperbarui
        filterAndSearch();
    };


    // --- 5. FUNGSI UTAMA FILTER DAN PENCARIAN ---
    window.filterAndSearch = function() {
        loadingMessage.style.display = 'block';
        cultureListDiv.innerHTML = '';
        noResultsMessage.style.display = 'none';

        const selectedTipe = document.getElementById('filterTipe').value;
        const selectedProvinsi = filterProvinsiSelect.value;
        const selectedKabupaten = filterKabupatenSelect.value;
        const searchTerm = document.getElementById('searchInput').value.toLowerCase();
        
        setTimeout(() => {
            let filteredData = heritageData.filter(item => {
                const matchTipe = selectedTipe === "Semua" || item.tipe === selectedTipe;
                const matchProvinsi = selectedProvinsi === "Semua" || item.provinsi === selectedProvinsi;
                const matchKabupaten = selectedKabupaten === "Semua" || item.kabupaten === selectedKabupaten;
                
                const matchSearch = item.nama.toLowerCase().includes(searchTerm) || 
                                    item.filosofi.toLowerCase().includes(searchTerm) ||
                                    item.provinsi.toLowerCase().includes(searchTerm) ||
                                    item.kabupaten.toLowerCase().includes(searchTerm);
                
                return matchTipe && matchProvinsi && matchKabupaten && matchSearch;
            });

            // 6. Menampilkan Hasil ke DOM
            if (filteredData.length === 0) {
                noResultsMessage.style.display = 'block';
            } else {
                filteredData.forEach(item => {
                    const card = document.createElement('div');
                    card.classList.add('culture-card');
                    
                    const statusClass = item.status === "Terancam Punah" ? 'status-tag status-endangered' : 'status-tag';
                    const statusText = item.status === "Terancam Punah" ? `⚠️ ${item.status}` : `🟢 ${item.status}`;
                    
                    card.innerHTML = `
                        <div class="card-header">
                            <h3>${item.nama}</h3>
                            <p class="${statusClass}">${statusText}</p>
                        </div>
                        <div class="card-info">
                            <p><strong>Daerah:</strong> ${item.kabupaten}, ${item.provinsi}</p>
                            <p><strong>Tipe:</strong> ${item.tipe}</p>
                            <p><strong>Waktu:</strong> ${item.waktu}</p>
                            <p>${item.filosofi.substring(0, 70)}...</p> 
                            <a href="#" class="card-link" onclick="showDetail('${item.id}')">Dokumentasi &raquo;</a>
                        </div>
                    `;
                    cultureListDiv.appendChild(card);
                });
            }
            loadingMessage.style.display = 'none';
        }, 400); 
    };

    // --- 7. FUNGSI MENAMPILKAN DETAIL (Contoh) ---
    window.showDetail = function(id) {
        const item = heritageData.find(d => d.id == id);
        if (item) {
            alert(`DETAIL: ${item.nama}\n\nDaerah: ${item.kabupaten}, ${item.provinsi}\nStatus: ${item.status}\nWaktu Pelaksanaan: ${item.waktu}\n\nFILOSOFI:\n${item.filosofi}`);
        }
    };

    // Panggil fungsi pencarian awal
    loadingMessage.style.display = 'none';
    updateKabupatenFilter(); 
});