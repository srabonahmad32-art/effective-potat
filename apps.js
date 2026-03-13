let p1={}
let p2={}

async function loadPokemon(id,player){

let data = await fetch("https://pokeapi.co/api/v2/pokemon/"+id).then(r=>r.json())

let pokemon={
name:data.name,
sprite:data.sprites.front_default,
hp:150
}

if(player==1) p1=pokemon
else p2=pokemon

render()

}

function startBattle(){

if(p1team.length==0 || p2team.length==0){
log("Both players need Pokémon")
return
}

loadPokemon(p1team[0],1)
loadPokemon(p2team[0],2)

log("Battle started!")

}

function render(){

document.getElementById("p1name").innerText=p1.name
document.getElementById("p2name").innerText=p2.name

document.getElementById("p1sprite").src=p1.sprite
document.getElementById("p2sprite").src=p2.sprite

document.getElementById("p1hp").innerText=p1.hp
document.getElementById("p2hp").innerText=p2.hp

}

function damage(base){
return Math.floor(Math.random()*base)+base
}

function useMove(player,move){

playAttackAnimation(player)

let atk = player==1 ? p1 : p2
let def = player==1 ? p2 : p1

let dmg = damage(MOVES[move].power)

def.hp -= dmg

log(atk.name+" used "+move+" for "+dmg)

render()

check()

}

function mega(player){

let p = player==1?p1:p2

p.hp+=50

log(p.name+" Mega Evolved!")

render()

}

function zmove(player){

let atk=player==1?p1:p2
let def=player==1?p2:p1

def.hp-=60

log(atk.name+" used Z Move!")

render()
check()

}

function dynamax(player){

let p=player==1?p1:p2

p.hp+=80

log(p.name+" Dynamaxed!")

render()

}

function gigantamax(player){

let atk=player==1?p1:p2
let def=player==1?p2:p1

def.hp-=80

log(atk.name+" used Gigantamax Attack!")

render()
check()

}

function check(){

if(p1.hp<=0) log("Player 2 Wins!")
if(p2.hp<=0) log("Player 1 Wins!")

}

function log(t){

let l=document.getElementById("log")

l.innerHTML+=t+"<br>"

l.scrollTop=l.scrollHeight

}