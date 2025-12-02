let p = document.querySelector("p")
let text = p.innerHTML


let character = "ABCDEFGHIJKLMONPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

p.addEventListener("mouseenter",()=>{
  let i = 0
  setInterval(()=>{
  const str = text.split("").map((char,indx)=>{
    if (i>indx) {
      return char
    }
    return character.split("")[Math.floor(Math.random()*52)]
    }).join("")

    i = i + 0.25
    p.innerHTML = str
},100)
})
