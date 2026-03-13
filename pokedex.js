const TOTAL_POKEMON = 1025

function populatePokemonSelectors(){

let p1 = document.getElementById("p1picker")
let p2 = document.getElementById("p2picker")

for(let i=1;i<=TOTAL_POKEMON;i++){

let opt=document.createElement("option")
opt.value=i
opt.text="Pokemon #"+i

p1.appendChild(opt.cloneNode(true))
p2.appendChild(opt)

}

}

populatePokemonSelectors()