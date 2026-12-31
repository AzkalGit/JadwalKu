// ===== DATA (diambil dari localStorage) =====
let grupAktif = null;
const daftarData = loadData();       // array kegiatan
const daftarDataGrup = loadGrup();   // array grup

// ===== FORM KEGIATAN =====
const form = document.querySelector("#form");
const inputJudul = document.querySelector("#input-judul");
const inputMulai = document.querySelector("#input-mulai");
const inputSelesai = document.querySelector("#input-selesai");
const tombolTambah = document.querySelector("#tombol-tambah");
const pesanEror = document.querySelector("#pesan-eror");

// ===== DAFTAR KEGIATAN =====
const daftarKegiatan = document.querySelector("#daftar-kegiatan"); // ul kegiatan
const centangSemua = document.querySelector("#centang-semua");
const noCentangSemua = document.querySelector("#no-centang-semua");

// ===== FORM GRUP =====
const formGrup = document.querySelector("#form-grup");
const inputNamaGrup = document.querySelector("#input-nama-grup");
const inputWarnaGrup = document.querySelector("#input-warna-grup");
const pesanErorGrup = document.querySelector("#pesan-eror-grup");
const grupSaatIni = document.querySelector("#grup-aktif")

// ===== DAFTAR GRUP =====
const daftarGrup = document.querySelector("#daftar-grup"); // ul grup (beda dengan daftarDataGrup)

const jamKeMenit = (waktu) => {
    const belah = waktu.split(":");
    const hasil = Number(belah[0]) * 60 + Number(belah[1]);
    return hasil;
};

const tanggalHariIni = () => {
    const sekarang = new Date();
    const tahun = sekarang.getFullYear();
    const bulan = sekarang.getMonth();
    const hari = sekarang.getDate();
    const teksBulan = String(bulan + 1).padStart(2, "0");
    const teksHari = String(hari).padStart(2, "0");
    return `${tahun}-${teksBulan}-${teksHari}`
}

const render = () => {
    daftarKegiatan.textContent = "";

    const grupDibuka = daftarDataGrup.find((grup) => grup.id === grupAktif);
    if (grupDibuka) {
    grupSaatIni.textContent = grupDibuka.name
    } else {
        grupSaatIni.textContent = "Grup belum di pilih"
    }
    daftarData.forEach((data) => {
        if (data.deleted === true || data.groupId !== grupAktif) {
            return;
        }

        const hasilDaftar = document.createElement("li");
        const tombolHapus = document.createElement("button");
        const tombolCentang = document.createElement("button");

        tombolHapus.textContent = "🗑️";
        tombolCentang.textContent = "✅";

        hasilDaftar.textContent = `${data.title}: ${data.start} - ${data.end} - ${data.color} ${data.note}`;

        daftarKegiatan.appendChild(hasilDaftar);
        hasilDaftar.appendChild(tombolHapus);
        hasilDaftar.appendChild(tombolCentang);

        tombolHapus.addEventListener("click", () => {
            data.deleted = true;
            data.updatedAt = Date.now(data);
            saveData(daftarData);
            render();
        });

        if (data.done) {
            tombolCentang.textContent = "↩️";
            hasilDaftar.classList.add("garis");
        } else {
            tombolCentang.textContent = "✅";
        }

        tombolCentang.addEventListener("click", () => {
            data.done = !data.done;
            data.updatedAt = Date.now();
            saveData(daftarData);
            render();
        });
    });

    daftarGrup.textContent = ""
    daftarDataGrup.forEach((data) => {
        if (data.deleted === true) {
            return;
        }

        const hasilDaftarGrup = document.createElement("li");
        const tombolHapusGrup = document.createElement("button");
        const tombolHasilDaftarGrup = document.createElement("button")

        tombolHapusGrup.textContent = "🗑️";

        tombolHasilDaftarGrup.textContent = `Nama grup: ${data.name}`;  // isi tulisannya
        tombolHasilDaftarGrup.style.color = data.color;                 // warna tulisannya
        daftarGrup.appendChild(hasilDaftarGrup);
        hasilDaftarGrup.appendChild(tombolHasilDaftarGrup);
        hasilDaftarGrup.appendChild(tombolHapusGrup);

        tombolHasilDaftarGrup.addEventListener("click", () => {
            grupAktif = data.id;
            render();
        });

        tombolHapusGrup.addEventListener("click", () => {
            if (!confirm("Hapus grup ini beserta isinya?")) {
                return;
            }
            if (data.id === grupAktif) {
                grupAktif = null;
            } 
            event.stopPropagation()
            data.deleted = true;
            data.updatedAt = Date.now();
            saveGrup(daftarDataGrup);
            daftarData.forEach((kegiatan) => {
                if (kegiatan.groupId === data.id) {
                        kegiatan.deleted = true;
                        kegiatan.updatedAt = Date.now();
                    }
                });
            saveData(daftarData);
            render();
        });
    });
};

render();

form.addEventListener("submit", (event) => {
    event.preventDefault();
    pesanEror.textContent = "";

    const nilaiJudul = inputJudul.value;
    const nilaiMulai = inputMulai.value;
    const nilaiSelesai = inputSelesai.value;

    if (nilaiJudul === "" || nilaiMulai === "" || nilaiSelesai === "") {
        pesanEror.textContent = "eror: form tidak boleh kosong"
        return;
    }

    const menitMulai = jamKeMenit(nilaiMulai);
    const menitSelesai = jamKeMenit(nilaiSelesai);

    if (menitMulai >= menitSelesai) {
        pesanEror.textContent = "eror: jam mulai harus lebih kecil dari jam selesai"
        return;
    }

    const kegiatan = {
        // otomatis
        id: crypto.randomUUID(),
        done: false,
        deleted: false,
        updatedAt: Date.now(),
        groupId: grupAktif,

        // sementara
        type: "event",
        repeat: "none",

        // dari form (masih contoh, perlu kamu ganti)
        title: nilaiJudul,
        start: nilaiMulai,
        end: nilaiSelesai,
        date: tanggalHariIni(),
        color: "yellow",
        note: "kelas 03.02",
    };

    if (grupAktif === null) {
        pesanEror.textContent = "eror: grup belum dipilih!"
        return;
    }

    daftarData.push(kegiatan);
    saveData(daftarData);

    render();

    // buat elemen, isi, pasang
    inputJudul.value = "";
    inputMulai.value = "";
    inputSelesai.value = "";
    });

    form.addEventListener("input", () => {
        pesanEror.textContent = "";
    });

    centangSemua.addEventListener("click", () => {
        daftarData.forEach((data) => {
            if (data.deleted === true || grupAktif !== data.groupId) {
                return;
            }
            data.done = true;
            data.updatedAt = Date.now();
        });
        saveData(daftarData);
        render();
    });

    noCentangSemua.addEventListener("click", () => {
        daftarData.forEach((data) => {
            if (data.deleted === true) {
                return;
            }
            data.done = false;
            data.updatedAt = Date.now();
        });

    saveData(daftarData);
    render();
});

formGrup.addEventListener("submit", (event) => {
    event.preventDefault();
    pesanErorGrup.textContent = "";

    const nilaiNamaGrup = inputNamaGrup.value;
    const nilaiWarnaGrup = inputWarnaGrup.value;

    if (nilaiNamaGrup === "" || nilaiWarnaGrup === "" ) {
        pesanErorGrup.textContent = "eror: form tidak boleh kosong"
        return;
    }

    const grup = {
        id: crypto.randomUUID(),
        name: nilaiNamaGrup,
        color: nilaiWarnaGrup,
        updatedAt: Date.now(),
        deleted: false,
    }

    daftarDataGrup.push(grup);
    saveGrup(daftarDataGrup);

    grupAktif = grup.id
    render();

    inputNamaGrup.value = "";
    inputWarnaGrup.value = "";
});