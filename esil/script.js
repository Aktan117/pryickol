function checkAge(age) {
    if (age === "") throw new Error("Жас енгізілген жоқ!");
    if (age < 18) {
        // Осы жерге 18-ден кіші болса шығатын қателік жазуы
        throw new Error("Жас тым кіші! Сізге кіруге болмайды."); 
    }
    // Осы жерге 18-ден асқанда шығатын сәтті жазу
    return "Құттықтаймыз! Рұқсат бар ✅"; 
}

function checkAccess() {
    const ageInput = document.getElementById("ageInput").value;
    const message = document.getElementById("message");
    const successSound = document.getElementById("successSound");
    const errorSound = document.getElementById("errorSound");

    try {
        let result = checkAge(ageInput);
        
        // Сәтті болған жағдай
        message.innerText = result;
        message.style.color = "#2ecc71"; // Жасыл түс
        successSound.play(); // Сәтті дыбыс шығады
        
    } catch (error) {
        // Қате болған жағдай (18-ден кіші немесе бос)
        message.innerText = error.message;
        message.style.color = "#e74c3c"; // Қызыл түс
        errorSound.play(); // Қателік дыбысы шығады
        console.error("Қате шықты: ", error.message);
    }
}