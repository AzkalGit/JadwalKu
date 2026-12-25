const saveData = (jadwal) => {
    localStorage.setItem("kegiatan", JSON.stringify(jadwal));
}

const loadData = () => {
    try {
        const temp = localStorage.getItem("kegiatan")
        if (temp === null) {
            return [];
        }
        return JSON.parse(temp);
    } catch (error) {
        return [];
    }
}

const arr = ["kuliah", "olahraga", "Manifest", "belajar"];

const saveGrup = (grup) => {
    localStorage.setItem("grup", JSON.stringify(grup));
}

const loadGrup = () => {
    try {
        const temp = localStorage.getItem("grup")
        if (temp === null) {
            return [];
        }
        return JSON.parse(temp);
    } catch (error) {
        return [];
    }
}

saveGrup(arr);
const test = loadGrup();
console.log(test);