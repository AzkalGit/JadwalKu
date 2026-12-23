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

console.log(loadData());