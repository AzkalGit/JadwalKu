// ===== DATA (diambil dari localStorage) =====
let grupAktif = null;
const daftarKegiatan = loadData();   // array kegiatan
const daftarGrup = loadGrup();       // array grup

// ===== FORM KEGIATAN =====
const form = document.querySelector("#form");
const inputJudul = document.querySelector("#input-judul");
const inputMulai = document.querySelector("#input-mulai");
const inputSelesai = document.querySelector("#input-selesai");
const tombolTambah = document.querySelector("#tombol-tambah");
const pesanError = document.querySelector("#pesan-eror");

// ===== DAFTAR KEGIATAN =====
const ulKegiatan = document.querySelector("#daftar-kegiatan");
const centangSemua = document.querySelector("#centang-semua");
const batalSemua = document.querySelector("#no-centang-semua");

// ===== FORM GRUP =====
const formGrup = document.querySelector("#form-grup");
const inputNamaGrup = document.querySelector("#input-nama-grup");
const inputWarnaGrup = document.querySelector("#input-warna-grup");
const pesanErrorGrup = document.querySelector("#pesan-eror-grup");
const teksGrupAktif = document.querySelector("#grup-aktif");

// ===== DAFTAR GRUP =====
const ulGrup = document.querySelector("#daftar-grup");

const jamKeMenit = (waktu) => {
    const belah = waktu.split(":");
    const hasil = Number(belah[0]) * 60 + Number(belah[1]);
    return hasil;
};

const blokWaktu = (mulai, selesai) => {
    const blokMulai = jamKeMenit(mulai);
    const blokSelesai = jamKeMenit(selesai);
    console.log(blokMulai, blokSelesai);
    
}

blokWaktu("08:00", "09:30");

const tanggalHariIni = () => {
    const sekarang = new Date();
    const tahun = sekarang.getFullYear();
    const bulan = sekarang.getMonth();
    const hari = sekarang.getDate();
    const teksBulan = String(bulan + 1).padStart(2, "0");
    const teksHari = String(hari).padStart(2, "0");
    return `${tahun}-${teksBulan}-${teksHari}`;
};

const render = () => {
    ulKegiatan.textContent = "";

    const grupDibuka = daftarGrup.find((grup) => grup.id === grupAktif);
    if (grupDibuka) {
        teksGrupAktif.textContent = grupDibuka.name;
    } else {
        teksGrupAktif.textContent = "Grup belum di pilih";
    }

    daftarKegiatan.forEach((kegiatan) => {
        if (kegiatan.deleted === true || kegiatan.groupId !== grupAktif) {
            return;
        }

        const liKegiatan = document.createElement("li");
        const tombolHapus = document.createElement("button");
        const tombolCentang = document.createElement("button");

        tombolHapus.textContent = "🗑️";
        tombolCentang.textContent = "✅";

        liKegiatan.textContent = `${kegiatan.title}: ${kegiatan.start} - ${kegiatan.end} - ${kegiatan.color} ${kegiatan.note}`;

        ulKegiatan.appendChild(liKegiatan);
        liKegiatan.appendChild(tombolHapus);
        liKegiatan.appendChild(tombolCentang);

        tombolHapus.addEventListener("click", () => {
            kegiatan.deleted = true;
            kegiatan.updatedAt = Date.now();
            saveData(daftarKegiatan);
            render();
        });

        if (kegiatan.done) {
            tombolCentang.textContent = "↩️";
            liKegiatan.classList.add("garis");
        } else {
            tombolCentang.textContent = "✅";
        }

        tombolCentang.addEventListener("click", () => {
            kegiatan.done = !kegiatan.done;
            kegiatan.updatedAt = Date.now();
            saveData(daftarKegiatan);
            render();
        });
    });

    ulGrup.textContent = "";
    daftarGrup.forEach((grup) => {
        if (grup.deleted === true) {
            return;
        }

        const liGrup = document.createElement("li");
        const tombolHapusGrup = document.createElement("button");
        const tombolBukaGrup = document.createElement("button");

        tombolHapusGrup.textContent = "🗑️";

        tombolBukaGrup.textContent = `Nama grup: ${grup.name}`;  // isi tulisannya
        tombolBukaGrup.style.color = grup.color;                 // warna tulisannya
        ulGrup.appendChild(liGrup);
        liGrup.appendChild(tombolBukaGrup);
        liGrup.appendChild(tombolHapusGrup);

        tombolBukaGrup.addEventListener("click", () => {
            grupAktif = grup.id;
            render();
        });

        tombolHapusGrup.addEventListener("click", () => {
            if (!confirm("Hapus grup ini beserta isinya?")) {
                return;
            }
            if (grup.id === grupAktif) {
                grupAktif = null;
            }
            grup.deleted = true;
            grup.updatedAt = Date.now();
            saveGrup(daftarGrup);
            daftarKegiatan.forEach((kegiatan) => {
                if (kegiatan.groupId === grup.id) {
                    kegiatan.deleted = true;
                    kegiatan.updatedAt = Date.now();
                }
            });
            saveData(daftarKegiatan);
            render();
        });
    });
};

render();

form.addEventListener("submit", (event) => {
    event.preventDefault();
    pesanError.textContent = "";

    const nilaiJudul = inputJudul.value;
    const nilaiMulai = inputMulai.value;
    const nilaiSelesai = inputSelesai.value;

    if (nilaiJudul === "" || nilaiMulai === "" || nilaiSelesai === "") {
        pesanError.textContent = "eror: form tidak boleh kosong";
        return;
    }

    const menitMulai = jamKeMenit(nilaiMulai);
    const menitSelesai = jamKeMenit(nilaiSelesai);

    if (menitMulai >= menitSelesai) {
        pesanError.textContent = "eror: jam mulai harus lebih kecil dari jam selesai";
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
        pesanError.textContent = "eror: grup belum dipilih!";
        return;
    }

    daftarKegiatan.push(kegiatan);
    saveData(daftarKegiatan);

    render();

    // kosongkan input
    inputJudul.value = "";
    inputMulai.value = "";
    inputSelesai.value = "";
});

form.addEventListener("input", () => {
    pesanError.textContent = "";
});

centangSemua.addEventListener("click", () => {
    daftarKegiatan.forEach((kegiatan) => {
        if (kegiatan.deleted === true || kegiatan.groupId !== grupAktif) {
            return;
        }
        kegiatan.done = true;
        kegiatan.updatedAt = Date.now();
    });
    saveData(daftarKegiatan);
    render();
});

batalSemua.addEventListener("click", () => {
    daftarKegiatan.forEach((kegiatan) => {
        if (kegiatan.deleted === true || kegiatan.groupId !== grupAktif) {
            return;
        }
        kegiatan.done = false;
        kegiatan.updatedAt = Date.now();
    });
    saveData(daftarKegiatan);
    render();
});

formGrup.addEventListener("submit", (event) => {
    event.preventDefault();
    pesanErrorGrup.textContent = "";

    const nilaiNamaGrup = inputNamaGrup.value;
    const nilaiWarnaGrup = inputWarnaGrup.value;

    if (nilaiNamaGrup === "" || nilaiWarnaGrup === "") {
        pesanErrorGrup.textContent = "eror: form tidak boleh kosong";
        return;
    }

    const grup = {
        id: crypto.randomUUID(),
        name: nilaiNamaGrup,
        color: nilaiWarnaGrup,
        updatedAt: Date.now(),
        deleted: false,
    };

    daftarGrup.push(grup);
    saveGrup(daftarGrup);

    grupAktif = grup.id;
    render();

    inputNamaGrup.value = "";
    inputWarnaGrup.value = "";
});