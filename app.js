//Array of object

const jadwal = [
    { 
        title: "Database", 
        start: "08:00", 
        end: "08:50" 
    },

    { 
        title: "Komdat", 
        start: "09:00", 
        end: "09:50" 
    },

    { 
        title: "kewirausahaan", 
        start: "10:00", 
        end: "10:50" 
    },

    { 
        title: "pemrograman 2", 
        start: "11:00", 
        end: "11:50" 
    },

];

const tanggalHariIni = () => {
    const sekarang = new Date();
    const tahun = sekarang.getFullYear();
    const bulan = sekarang.getMonth();
    const hari = sekarang.getDate();
    const teksBulan = String(bulan + 1).padStart(2, "0");
    const teksHari = String(hari).padStart(2, "0");
    return `${tahun}-${teksBulan}-${teksHari}`
}

console.log(tanggalHariIni());

const formatJadwal = (matkul) => `${matkul.title}: ${matkul.start} - ${matkul.end}`;

// for (const matkul of jadwal) {
//     console.log(formatJadwal(matkul));
// }

jadwal.forEach((matkul) => console.log(formatJadwal(matkul)));

const judul = jadwal.map((matkul) => matkul.title);
console.log(judul)

const siang = jadwal.filter((matkul) => matkul.start >= "10:00");
const saring = siang.map((saring) => saring.title);
console.log(saring);

const jamKeMenit = (waktu) => {
    const belah = waktu.split(":");
    const hasil = Number(belah[0]) * 60 + Number(belah[1]);
    return hasil;
};

console.log(jamKeMenit("08:00"));
console.log(jamKeMenit("00:00"));
console.log(jamKeMenit("08:30"));
console.log(jamKeMenit("23:59"));

const h1 = document.querySelector("#judul-halaman");
console.log(h1);

h1.textContent = "title";
console.log(h1);

const tombol = document.querySelector(".klik");

tombol.addEventListener("click", () => {
    if (h1.textContent === "judul") {
        h1.textContent = "title"
    } else if (h1.textContent === "title") {
        h1.textContent = "judul"
    }
    console.log(h1);
});

// ===== DATA (diambil dari localStorage) =====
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

// ===== DAFTAR GRUP =====
const daftarGrup = document.querySelector("#daftar-grup"); // ul grup (beda dengan daftarDataGrup)

let grupAktif = null;

const render = () => {
    daftarKegiatan.textContent = "";

    daftarData.forEach((data) => {
        if (data.deleted === true) {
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

        hasilDaftarGrup.addEventListener("click", () => {
            grupAktif = data.id;
            render();
        });

        tombolHapusGrup.addEventListener("click", () => {
            event.stopPropagation()
            data.deleted = true;
            data.updatedAt = Date.now();
            saveGrup(daftarDataGrup);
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
            if (data.deleted === true) {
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