import { pokemons } from "./pokemons.js";

let row = document.querySelector("#row")
let search = document.querySelector("#search")
let sort = document.querySelector("#sort")
let all = document.querySelector("#all")

let org = [...pokemons]





function renderData(filterData = pokemons) {
    row.innerHTML = ""
    filterData.map((item, index) => {
        let card = document.createElement("div")
        card.className = "w-[250px] bg-[#FFFF00] rounded-[10px]"
        card.innerHTML = `
                    <h1 class="text-[#212529] text-[20px] font-bold pt-[30px] text-center">${item.name}</h1>
                    <img class="m-auto" src="${item.img}" alt="pokemon">
                    <p
                        class="text-[#212529] text-[20px] bg-[#C4E4FF] rounded-[20px] mt-[30px] mb-[26px] py-[2px] px-[2px] text-center ">
                        ${item.type}</p>
                    <p class="text-center text-[#212529] font-bold">${item.candy_count}</p>
                    <p class="text-center text-[#212529] font-bold">${item.weight}</p>
                    <p class="text-center text-[14px] text-[#80007C] font-bold pb-[46px]">${item.weaknesses}</p>
      `
        row.append(card)
    })
}
renderData()


window.searchPokemons = function () {
    let inputValue = search.value.toLowerCase()

    let filterData = pokemons?.filter((item, index) => item.name.toLowerCase().includes(inputValue))
    renderData(filterData)
}

sort.addEventListener("change", () => {
    if (sort.value === "az") {
        pokemons.sort((a, z) => a.name.localeCompare(z.name))
    }
    else if (sort.value === "za") {
        pokemons.sort((a, z) => z.name.localeCompare(a.name))
    } else if (sort.value === "def") {
        pokemons.splice(0, pokemons.length, ...org)
    }
    console.log('ishladi karoche');
    renderData()

})

all.addEventListener('click', () => {
    renderData()
    search.value = ""
    sort.value = ""
})