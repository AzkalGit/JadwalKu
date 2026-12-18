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

// const jamKeMenit = (jam, menit) => {
//     const hasil = Number(jam) * 60 + Number(menit);
//     return hasil;
// }

// let jam = prompt("Jam berapa");
// let menit = prompt("Menit berapa");

// console.log(jamKeMenit(jam, menit));

const h1 = document.querySelector("#judul-halaman");
console.log(h1);

// h1 = h1.textContent("title");
// console.log(h1);

// "judul".textContent = "title"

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

const inputJudul = document.querySelector("#input-judul");

const inputMulai = document.querySelector("#input-mulai");

const inputSelesai = document.querySelector("#input-selesai");

const tombolTambah = document.querySelector("#tombol-tambah");

const daftarKegiatan = document.querySelector("#daftar-kegiatan");

tombolTambah.addEventListener("click", () => {
    const nilaiJudul = inputJudul.value;
    const nilaiMulai = inputMulai.value;
    const nilaiSelesai = inputSelesai.value;

    if (nilaiJudul === "" || nilaiMulai === "" || nilaiSelesai === "") {
        console.log("isian tidak valid");
        return;
    }

    const hasilDaftar = document.createElement("li");

    hasilDaftar.textContent = `${nilaiJudul}: ${nilaiMulai} - ${nilaiSelesai}`;

    daftarKegiatan.appendChild(hasilDaftar);

    inputJudul.value = "";
    inputMulai.value = "";
    inputSelesai.value = "";
});
