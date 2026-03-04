// 1 тапсырма
let names = ["Алия", "Нұрлан", "Жанар", "Асылбек"];
for (let i = 0; i < names.length; i++) {
    console.log(names[i]);
}

// 2 тапсырма
let cities = ["Алматы", "Нұр-Сұлтан", "Шымкент", "Ақтөбе"];
for (let city of cities) {
    console.log(city);
}

// 3 тапсырма
let numbers = [10, 20, 30, 40, 50];
numbers.forEach(function(num) {
    console.log(num);
    console.log(num * 10);
});

// 4 тапсырма
let ages = [12, 18, 24, 30];
let doubledages = ages.map(function(age) {
    return age * 2;
});
console.log(doubledages);

// 5 тапсырма
let temperatures = [21, 25, 18, 30, 15, 27, 33];
let hotdays = temperatures.filter(function(temp) {
    return temp >= 25;
});
console.log(hotdays);