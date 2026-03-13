function playAttackAnimation(player){

let sprite = document.getElementById(player==1?"p1sprite":"p2sprite")

sprite.style.transform="scale(1.2)"

setTimeout(()=>{
sprite.style.transform="scale(1)"
},200)

}