/* Тапсырма 1: Ғаламдық және Жергілікті Scope */
let message = "Hello from global!"; // ғаламдық айнымалы

function displayMessage() {
    let message = "Hello from local!"; // жергілікті айнымалы
    console.log(message); // "Hello from local!"
}

displayMessage();
console.log(message); // "Hello from global!"


/* Тапсырма 2: Функция Scope */
function countdown() {
    let count = 5;
    for (let i = count; i >= 0; i--) {
        console.log(i); // 5, 4, 3, 2, 1, 0
    }
}

countdown();

try {
    console.log(count); // Қате: count is not defined
} catch (error) {
    console.log("Қате шықты, себебі count ғаламдық scope-та жоқ");
}


/* Тапсырма 3: Жай Closure */
function outerFunction() {
    let name = "John";
    function displayName() {
        console.log(name);
    }
    return displayName;
}

let closureFunction = outerFunction();
closureFunction(); // "John"
