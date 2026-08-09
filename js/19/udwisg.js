// 1-тапсырма
setTimeout(() => {
    console.log("оператця 1");
}, 1000);

setTimeout(() => {
    console.log("опираця 2");
}, 2000);

setTimeout(() => {
    console.log("аиақтау");
}, 3000);


// 2-тапсырма
let promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("опиратция сәті орындалды")
    }, 2000);
});

promise
  .then(result => {
    console.log(result);
  })
  .catch(error => {
    console.log("қате орын алды!", error);
  });

// 3-тапсырма
setTimeout(() => {
    console.log("бірінші опиратция аяқталды");
}, 2000);

setTimeout(() => {
    console.log("екінші опиратция аяқталды");
}, 1000);

// 4-тапсырма
function firstStep() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Деректер алынған");
        }, 2000);
    });
}

async function processTask() {
    try {
        const result = await firstStep();
        console.log(result);
        console.log("Жұмыс аяқталды!");
    } catch (error) {
        console.log("Қате орын алды:", error);
    }
}
processTask();

// 5-тапсырма
function fetchData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve('Деректер алынған');
        }, 3000);
    });
}

async function displayData() {
    console.log("Күту басталды...");
    const data = await fetchData();
    console.log(data);
}
displayData();

// 6-тапсырма
function firstOperation() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Бірінші операция орындалды");
        }, 3000);
    });
}

function secondOperation() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Екінші операция орындалды");
        }, 2000);
    });
}

async function runTasks() {
    console.log("Жұмыс басталды...");
    const result1 = await firstOperation();
    console.log(result1);
    const result2 = await secondOperation();
    console.log(result2);
    console.log("Барлық жұмыс аяқталды!");
}
runTasks();

// 7-тапсырма
