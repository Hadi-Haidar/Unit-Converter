let input = document.getElementById("input-el")
const convertBtn = document.getElementById("convert-btn")
const convertResults = document.getElementById("convert-results")

const feet = 3.281   // meter
const gallon = 0.264  // liter
const pound = 2.204   // kilogram

function convert() {
    let inputValue = Number(input.value)

    // Length
    const toFeet = inputValue * feet
    const toMeter = inputValue / feet

    // Volume
    const toGallons = inputValue * gallon
    const toLiters = inputValue / gallon

    // Mass
    const toPounds = inputValue * pound
    const toKilos = inputValue / pound

    let resultHTML = `
        <div class="div">
            <h3>Length (Meter / Feet)</h3>
            ${inputValue} meters = ${toFeet.toFixed(3)} feet |
            ${inputValue} feet = ${toMeter.toFixed(3)} meters
        </div>

        <div class="div">
            <h3>Volume (Liters / Gallons)</h3>
            ${inputValue} liters = ${toGallons.toFixed(3)} gallons |
            ${inputValue} gallons = ${toLiters.toFixed(3)} liters
        </div>

        <div class="div">
            <h3>Mass (Kilos / Pounds)</h3>
            ${inputValue} kilos = ${toPounds.toFixed(3)} pounds |
            ${inputValue} pounds = ${toKilos.toFixed(3)} kilos
        </div>
    `

    convertResults.innerHTML = resultHTML
}

convertBtn.addEventListener("click", function(){
    convert()
})
