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

// function formatJadwal(matkul) {
//     return `${matkul.title}: ${matkul.start} - ${matkul.end}`;
// };

const formatJadwal = (matkul) => `${matkul.title}: ${matkul.start} - ${matkul.end}`;

for (const matkul of jadwal) {
    console.log(formatJadwal(matkul));
}

const jamKeMenit = (jam, menit) => Number(jam *  60 + Number(menit));

let jam = prompt("Jam berapa");
let menit = prompt("Menit berapa");

console.log(jamKeMenit(jam, menit));
