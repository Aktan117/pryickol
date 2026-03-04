function checkAge(age) {
    if (age === "") throw new Error("Жас енгізілген жоқ!");
    if (age < 18) {
        throw new Error("Жас тым кіші! Саған кіруге болмайды. 🖕🏿"); 
    }
    return "Құттықтаймыз! сен геисің ✅"; 
}

function checkAccess() {
    const ageInput = document.getElementById("ageInput").value;
    const message = document.getElementById("message");
    const successSound = document.getElementById("successSound");
    const errorSound = document.getElementById("errorSound");

    try {
        let result = checkAge(ageInput);

        message.innerText = result;
        message.style.color = "#2ecc71";
        successSound.play();
        
    } catch (error) {
        message.innerText = error.message;
        message.style.color = "#e74c3c";
        errorSound.play();
        console.error("Қате шықты: ", error.message);
    }
}