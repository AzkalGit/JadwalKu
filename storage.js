let arr = ["a", "b", "c"]

const saveData = (jadwal) => {
    localStorage.setItem("title", JSON.stringify(jadwal));
}

const loadData = () => {
    return JSON.parse(localStorage.getItem("title"))
}

console.log(loadData(arr));

typeof JSON.stringify(["a", "b"])
typeof JSON.parse('["a","b"]')