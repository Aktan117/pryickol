/* 1. Функциялы өрнек құру */
const multiply = function(a, b) {
    return a * b;
};
console.log(multiply(4, 5)); // 20
console.log(multiply(7, 2)); // 14

/* 2. Жебе функция құру */
const subtract = (a, b) => a - b;
console.log(subtract(10, 3)); // 7
console.log(subtract(20, 15)); // 5

/* 3. Параметрсіз жебе функция */
const sayMessage = () => {
    console.log("JavaScript-та жебе функциялар тамаша!");
};
sayMessage(); // "JavaScript-та жебе функциялар тамаша!"

/* 4. Жебе функцияның қайтару мәні */
const square = (num) => num * num;
console.log(square(5));  // 25
console.log(square(9));  // 81
