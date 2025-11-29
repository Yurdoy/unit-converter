const meter = 3.281
const liter = 0.264
const kilogram = 2.204

const inputValue = document.querySelector("#unit-input")
const convertBtn = document.querySelector(".btn")
const convertedUnitsLength = document.querySelector(".converted-units-length")
const convertedUnitsVolume = document.querySelector(".converted-units-volume")
const convertedUnitsMass = document.querySelector(".converted-units-mass")
const themeToggle = document.querySelector("#theme-toggle")
const convertedUnitsContainer = document.querySelector(".converted-units-container")
const headerLength = document.querySelector("#header-length")
const headerVolume = document.querySelector("#header-volume")
const headerMass = document.querySelector("#header-mass")

convertBtn.addEventListener("click", function() {
    let mtrsToFt = inputValue.value * meter
    let metersToFeetResult = Number(mtrsToFt.toFixed(3))
    
    let feetToMeters = inputValue.value / meter
    let feetToMetersResult = Number(feetToMeters.toFixed(3))
    
    let ltrsToGallons = inputValue.value * liter
    let ltrsToGallonsResult = Number(ltrsToGallons.toFixed(3))
    
    let gallonsToLtrs = inputValue.value / liter
    let gallonsToLtrsResult = Number(gallonsToLtrs.toFixed(3))
    
    let kgToPounds = inputValue.value * kilogram
    let kgToPoundsResult = Number(kgToPounds.toFixed(3))
    
    let poundsToKg = inputValue.value / kilogram
    let poundsToKgResult = Number(poundsToKg.toFixed(3))
    
    let convertedLengthResult = document.createElement("p")
    convertedLengthResult.setAttribute("id", "length")
    
    let convertedVolumeResult = document.createElement("p")
    convertedVolumeResult.setAttribute("id", "volume")
    
    let convertedMassResult = document.createElement("p")
    convertedMassResult.setAttribute("id", "mass")
    
    convertedLengthResult.textContent = `${inputValue.value} meters = ${metersToFeetResult} feet | ${inputValue.value} feet = ${feetToMetersResult} meters`
    
    convertedVolumeResult.textContent = `${inputValue.value} liters = ${ltrsToGallonsResult} gallons | ${inputValue.value} liters = ${gallonsToLtrsResult} gallons`
    
    convertedMassResult.textContent = `${inputValue.value} kilos = ${kgToPoundsResult} pounds | ${inputValue.value} pounds = ${poundsToKgResult} kilos`
    
    convertedUnitsLength.append(convertedLengthResult)
    convertedUnitsVolume.append(convertedVolumeResult)
    convertedUnitsMass.append(convertedMassResult)
    
    inputValue.value = ""
})

themeToggle.addEventListener("click", function() {
    convertedUnitsContainer.classList.toggle("dark-mode")
    convertedUnitsLength.classList.toggle("dark-mode")
    convertedUnitsVolume.classList.toggle("dark-mode")
    convertedUnitsMass.classList.toggle("dark-mode")
    convertedLengthResult = document.querySelector("#length")
    convertedVolumeResult = document.querySelector("#volume")
    convertedMassResult = document.querySelector("#mass")
    convertedLengthResult.classList.toggle("dark-mode")
    convertedVolumeResult.classList.toggle("dark-mode")
    convertedMassResult.classList.toggle("dark-mode")
    headerLength.classList.toggle("dark-mode")
    headerVolume.classList.toggle("dark-mode")
    headerMass.classList.toggle("dark-mode")

    if (convertedUnitsContainer.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark")
    } else {
        localStorage.setItem("theme", "light")
    }
})

const savedTheme = localStorage.getItem("theme")
if (savedTheme === "dark") {
    convertedUnitsContainer.classList.add("dark-mode")
    convertedUnitsLength.classList.add("dark-mode")
    convertedUnitsVolume.classList.add("dark-mode")
    convertedUnitsMass.classList.add("dark-mode")
    headerLength.classList.add("dark-mode")
    headerVolume.classList.add("dark-mode")
    headerMass.classList.add("dark-mode")
}