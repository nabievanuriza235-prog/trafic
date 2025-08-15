
let number = document.querySelector(".number")
let red = document.querySelector(".red")
let yellow = document.querySelector(".yellow")
let green = document.querySelector(".green")

let timer = 15

function getTimer() {
    timer--
    if (timer == 0) {
        red.style.backgroundColor = red.style.backgroundColor == "red" ? "crimson" : "red"
        
        green.style.backgroundColor = green.style.backgroundColor == "green" ? "rgb(17, 255, 17)" : "green"
        timer = 15
    }
    number.innerHTML = timer
}
setInterval(getTimer, 1000)

// ------------------------ 2 - TRAFFIC -------------------------
let number1 = document.querySelector(".number1")
let red1 = document.querySelector(".red1")
let yellow1 = document.querySelector(".yellow1")
let green1 = document.querySelector(".green1")


let timer1 = 15

function getTime() {
    timer1--
    if (timer1 == 0) {
        red1.style.backgroundColor = red1.style.backgroundColor == "gray" ? "red" : "gray"
        
        green1.style.backgroundColor = green1.style.backgroundColor == "green" ? "gray" : "green"

        timer1 = 15
    }
    number1.innerHTML = timer1
}
setInterval(getTime, 1000)