function sum (...ewwew) {
    let sum = 1;
    for (let num of ewwew) {
        sum *= num;
    }
    return sum;
}
let multiply = sum(2, 3, 4);
console.log(multiply);


let multiply1 = sum(1, 5, 10);
console.log(multiply1);





let array1 = ["алма", "банан", "шабдалы"];

let array2 = ["сәбіз", "қызанақ", "қияр"];

let array3 = [...array1, ...array2];

console.log(array3);





let originalArray = [10, 20, 30, 40, 50];
console.log(originalArray);

let newArray = [...originalArray, 60];
console.log(newArray);





let personInfo = { 
    name: "Әлия", 
    age: 28 
}

let contactInfo = { 
    email: "aliya@example.com", 
    phone: "123-456-7890" 
}

let contactInfocontactInfo = {...personInfo, ...contactInfo};

console.log(contactInfocontactInfo);





function introduce(name, ...hobbies) {
    return `${name}ның қызығушылықтары: ${hobbies.join(", ")}`;
}

console.log(introduce("Алия", "би", "саяхат", "кітап оқу"));