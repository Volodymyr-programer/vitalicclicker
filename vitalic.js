
let homik = document.getElementById("homik")
let scoreText = document.getElementById("score")
let up = document.getElementById("up")
let up2 = document.getElementById("up2")
let secretbut = document.getElementById("secretbut")
let up3 = document.getElementById("up3")
let up4 = document.getElementById("up4")
let up5 = document.getElementById("up5")
let au = document.getElementById("au")
let au2 = document.getElementById("au2")
let au3 = document.getElementById("au3")
let au4 = document.getElementById("au4")
let au5 = document.getElementById("au5")
let puk = document.getElementById("puk")
let body = document.body

let autoIncome = 0
let score = 0

let isPukBuy = false
let is3UpdateBuy = false
let isAdmin = false
let is4UpdateBuy = false
let is5UpdateBuy = false
let isUpdateBuy = false
let is2UpdateBuy = false
let isMnBuy = false
let isAutoBuy = false
let is2AutoBuy = false
let is3AutoBuy = false
let is4AutoBuy = false
let is5AutoBuy = false



homik.addEventListener("click", function(){
   if(is5UpdateBuy){
      score += 300
   }
   else if(is4UpdateBuy){
      score += 100
   }
   else if(is3UpdateBuy){
      score += 30
   }
   else if(is2UpdateBuy){
        score += 10
    }
    else if(isUpdateBuy){
        score += 3
    }
    else{
        score += 1
    }

    scoreText.textContent = score

    homik.animate([
        { transform: 'scale(1)' },
        { transform: 'scale(1.1)' },
        { transform: 'scale(1)' }
    ], { duration: 200, easing: 'ease-out' })

})
up.addEventListener("click", function(){

    if(score >= 150 && !isUpdateBuy){
        score -= 150
        isUpdateBuy = true
        scoreText.textContent = score
    } else if(score < 150){
        alert("Недостатньо коштів")
    }

})
up2.addEventListener("click", function(){

    if(score >= 500 && !is2UpdateBuy){
        score -= 500
        is2UpdateBuy = true
        scoreText.textContent = score
    } else if(score < 500){
        alert("Недостатньо коштів")
    }

})
up3.addEventListener("click", function(){

    if(score >= 2000 && !is3UpdateBuy){
        score -= 2000
        is3UpdateBuy = true
        scoreText.textContent = score
    } else if(score < 2000){
        alert("Недостатньо коштів")
    }

})
up4.addEventListener("click", function(){

    if(score >= 10000 && !is4UpdateBuy){
        score -= 10000
        is4UpdateBuy = true
        scoreText.textContent = score
    } else if(score < 10000){
        alert("Недостатньо коштів")
    }

})
up5.addEventListener("click", function(){

    if(score >= 50000 && !is5UpdateBuy){
        score -= 50000
        is5UpdateBuy = true
        scoreText.textContent = score
    } else if(score < 50000){
        alert("Недостатньо коштів")
    }

})
setInterval(function(){

   score += autoIncome
   scoreText.textContent = score

},1000)
au.addEventListener("click",function(){
    if(score >= 300 && autoIncome < 1){
        score -= 300
        autoIncome = 1
        scoreText.textContent = score
    } 
    else if(score < 300){
        alert("Недостатньо коштів")
    }
})


au2.addEventListener("click",function(){
    if(score >= 1000 && autoIncome < 10){
        score -= 1000
        autoIncome = 10
        scoreText.textContent = score
    } 
    else if(score < 1000){
        alert("Недостатньо коштів")
    }
})


au3.addEventListener("click",function(){
    if(score >= 10000 && autoIncome < 50){
        score -= 10000
        autoIncome = 50
        scoreText.textContent = score
    } 
    else if(score < 10000){
        alert("Недостатньо коштів")
    }
})


au4.addEventListener("click",function(){
    if(score >= 30000 && autoIncome < 100){
        score -= 30000
        autoIncome = 100
        scoreText.textContent = score
    } 
    else if(score < 30000){
        alert("Недостатньо коштів")
    }
})


au5.addEventListener("click",function(){
    if(score >= 50000 && autoIncome < 200){
        score -= 50000
        autoIncome = 200
        scoreText.textContent = score
    } 
    else if(score < 50000){
        alert("Недостатньо коштів")
    }
})





let music = document.getElementById("bgMusic")
let btn = document.getElementById("musicBtn")

btn.onclick = function(){

    if(music.paused){
        music.play()
        btn.innerHTML = "⏸"
    } else {
        music.pause()
        btn.innerHTML = "▶"
    }

}
secretbut.onclick = function(){
   let password = prompt("Який пароль")
    if( password === "vit"){
     let bo = parseInt(prompt("скільки нарахувати"))
     score = score + bo 
     scoreText.textContent = score
     isAdmin = true
   }
   else{
      alert("ви велли не правельний пароль")
   }
}
puk.onclick = function(){

    if(score >= 250000 && !isPukBuy){
        score -= 250000
        isPukBuy = true
        setTimeout(() => {
            alert("Віталік сідає на туалет")
        }, 3000);
        setTimeout(() => {
            alert("він тужиться і......")
        }, 6000);
        setTimeout(() => {
            alert("💩💩💩💩💩")

            poopRain()
            function poopRain(){

let rain = setInterval(function(){

let poop = document.createElement("div")

poop.innerHTML = "💩"

poop.style.position = "fixed"
poop.style.left = Math.random() * window.innerWidth + "px"
poop.style.top = "-50px"
poop.style.fontSize = "40px"
poop.style.pointerEvents = "none"

document.body.appendChild(poop)

poop.animate(
[
{ transform: "translateY(0px)" },
{ transform: "translateY(110vh)" }
],
{ duration: 2000, easing: "linear" }
)

setTimeout(() => poop.remove(), 2000)

},150)



setTimeout(function(){

clearInterval(rain)

document.body.innerHTML = ""
document.body.style.backgroundColor = "brown"

},5000)

alert("він обкакався......")
}
        }, 10000);
        setTimeout(function(){

alert("він обкакався......")
},12000)
        scoreText.textContent = score
    } else if(score < 250000){
        alert("Недостатньо коштів")
    }

}
