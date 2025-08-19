const cardName = document.querySelector("#card-name");
const cardNumber = document.querySelector("#card-number");
const expDateMM = document.querySelector("#exp-date-mm");
const expDateYY = document.querySelector("#exp-date-yy");
const cvc = document.querySelector("#cvc");
const submitButton = document.querySelector("#submitButton");

document.getElementById("card-form").addEventListener("change", function(event) {
    const nameDisplay = document.querySelector("#nameDisplay");
    // Update the display with the cardholder's name
    nameDisplay.textContent = `${cardName.value}`;
    
    // Additional logic can be added here to handle other form changes
    const numberDisplay = document.querySelector("#numberDisplay");
    numberDisplay.textContent = `${cardNumber.value}`;

    const expDisplayMM = document.querySelector("#expDisplayMM");
    expDisplayMM.textContent = `${expDateMM.value}`;

    const expDisplayYY = document.querySelector("#expDisplayYY");
    expDisplayYY.textContent = `${expDateYY.value}`;

    const cvcDisplay = document.querySelector("#cvcDisplay");
    cvcDisplay.textContent = `${cvc.value}`;
});

document.getElementById("submitButton").addEventListener("click", function(event) {
    const cardForm = document.querySelector("#card-form");
    const submitButton = document.querySelector("#submitButton");
    if (cardForm.style.display === "none") {
        cardForm.style.display = "block";
        submitButton.style.display = "block";
    } else {
        cardForm.style.display = "none";
        submitButton.style.display = "none";
    }   
});