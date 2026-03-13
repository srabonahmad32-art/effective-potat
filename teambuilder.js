let p1team=[]
let p2team=[]

function addPokemon(player){

let picker = document.getElementById(player==1?"p1picker":"p2picker")
let id = picker.value

if(player==1 && p1team.length<6){
p1team.push(id)
renderTeam(1)
}

if(player==2 && p2team.length<6){
p2team.push(id)
renderTeam(2)
}

}

function renderTeam(player){

let div=document.getElementById(player==1?"p1team":"p2team")
let team=player==1?p1team:p2team

div.innerHTML=""

team.forEach(p=>{
let d=document.createElement("div")
d.innerText="Pokemon #"+p
div.appendChild(d)
})

}