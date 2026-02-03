/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

let inputEl = document.getElementById("input-el")
const inputBtn = document.getElementById("button-el")

let lengthEl = document.getElementById("length-el")
let volumeEl = document.getElementById("volume-el")
let massEl = document.getElementById("mass-el")


inputBtn.addEventListener("click", function(){
    let baseValue = inputEl.value

    //Length
    let meterToFeet = Number(baseValue) * 3.281
    meterToFeet = Math.round(meterToFeet * 1000) / 1000
    let feetToMeter = Number(baseValue) / 3.281
    feetToMeter = Math.round(feetToMeter * 1000) / 1000

    //Volume
    let literToGallon = Number(baseValue) * 0.264
    literToGallon = Math.round(literToGallon * 1000) / 1000
    let gallonToLiter = Number(baseValue) / 0.264
    gallonToLiter = Math.round(gallonToLiter * 1000) / 1000

    //Mass
    let kilostoPounds = Number(baseValue) * 2.204
    kilostoPounds = Math.round(kilostoPounds * 1000) / 1000
    let poundsToKilos = Number(baseValue) / 2.204
    poundsToKilos = Math.round(poundsToKilos * 1000) / 1000

    lengthEl.innerHTML = `${baseValue} meters = ${meterToFeet} feet | ${baseValue} feet = ${feetToMeter} meters`
    volumeEl.innerHTML = `${baseValue} liters = ${literToGallon} gallons | ${baseValue} gallons = ${gallonToLiter} liters`
    massEl.innerHTML = `${baseValue} kilos = ${kilostoPounds} pounds | ${baseValue} pounds = ${poundsToKilos} kilos`

    inputEl.value = "0"
})

