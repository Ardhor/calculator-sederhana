
let resultDisplay = document.getElementById("resultDisplay")

//input button row 1
const buttonAC = document.getElementById("ac")
const buttonDel = document.getElementById("del")
const buttonPoint = document.getElementById("point")
const buttonSlice = document.getElementById("slice")

buttonAC.addEventListener("click", () => {
    resultDisplay.value = ''
})

buttonDel.addEventListener("click", () => {
    resultDisplay.value = resultDisplay.value.toString().slice(0, -1)
})

buttonSlice.addEventListener("click", () => {
    calculateDisplayPlus('/')
})

buttonPoint.addEventListener("click", () => {
    calculateDisplayPlus('.')
})

// INPUT button row 2
const buttonNumberOne = document.getElementById("numberOne")
const buttonNumberTwo = document.getElementById("numberTwo")
const buttonNumberThree = document.getElementById("numberThree")
const buttonNumberMultiPly = document.getElementById("multiPly")

buttonNumberOne.addEventListener("click", () => {
    calculateDisplayPlus(1)
})
buttonNumberTwo.addEventListener("click", () => {
    calculateDisplayPlus(2)
})
buttonNumberThree.addEventListener("click", () => {
    calculateDisplayPlus(3)
})
buttonNumberMultiPly.addEventListener("click", () => {
    calculateDisplayPlus('*')
})

// input button row 3
const buttonNumberFour = document.getElementById("numberFour")
const buttonNumberFive = document.getElementById("numberFive")
const buttonNumberSix = document.getElementById("numberSix")
const buttonMinus = document.getElementById("minus")

buttonNumberFour.addEventListener("click", () => {
    calculateDisplayPlus(4)
})

buttonNumberFive.addEventListener("click", () => {
    calculateDisplayPlus(5)
})

buttonNumberSix.addEventListener("click", () => {
    calculateDisplayPlus(6)
})

buttonMinus.addEventListener("click", () => {
    calculateDisplayPlus('-')
})

// input button row 4
const buttonNumberSeven = document.getElementById("numberSeven")
const buttonNumberEight = document.getElementById("numberEight")
const buttonNumberNine = document.getElementById("numberNine")
const buttonPlus = document.getElementById("plus")

buttonNumberSeven.addEventListener("click", () => {
    calculateDisplayPlus(7)
})

buttonNumberEight.addEventListener("click", () => {
    calculateDisplayPlus(8)
})

buttonNumberNine.addEventListener("click", () => {
    calculateDisplayPlus(9)
})

buttonPlus.addEventListener("click", () => {
    calculateDisplayPlus("+")
})

// input button row 5
const buttonNumberDoubleZero = document.getElementById("doubleZero")
const buttonNumberZero = document.getElementById("zero")
const buttonEqual = document.getElementById("equal")

buttonNumberDoubleZero.addEventListener("click", () => {
    calculateDisplayPlus("00")
})

buttonNumberZero.addEventListener("click", () => {
    calculateDisplayPlus(0)
})

buttonEqual.addEventListener("click", () => {
    resultDisplay.value = eval(resultDisplay.value)
})
function calculateDisplayPlus(value) {
    resultDisplay.value += value
}