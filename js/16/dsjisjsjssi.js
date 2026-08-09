let myNumber = "sija"; 

try {
    if (isNaN(myNumber)) {
        throw new Error("Енгізілген мән сан емес");
    }
    console.log(myNumber);
} catch (error) {
    console.log("Қате:", error.message);
}




let age = -10; 

try {
    if (isNaN(age) || age < 0) {
        throw new Error("Жас теріс немесе сан емес мән болмау керек");
    }
    console.log("Жасы:", age);
} catch (error) {
    console.log("Қате:", error.message);
}