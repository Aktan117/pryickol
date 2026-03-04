/* 1. Функцияны анықтау және шақыру */
function sayHello() {
    console.log("Сәлем, Достар!");
  }
  
  sayHello(); // Бірінші шақыру
  sayHello(); // Екінші шақыру
  
  /* 2. Параметрлері бар функция */
  function multiply(a, b) {
    return a * b;
  }
  
  console.log("3 * 4 =", multiply(3, 4));
  console.log("7 * 8 =", multiply(7, 8));
  console.log("10 * 5 =", multiply(10, 5));
  
  /* 3. Қайтару мәні бар функция */
  function fullName(firstName, lastName) {
    return firstName + " " + lastName;
  }
  
  let name1 = fullName("Асет", "Актан");
  console.log("Толық аты:", name1);
  
  /* 4. Тапсырманы орындау функциясы */
  function calculateGrade(score) {
    if (score >= 90 && score <= 100) {
      return "A";
    } else if (score >= 80) {
      return "B";
    } else if (score >= 70) {
      return "C";
    } else if (score >= 60) {
      return "D";
    } else if (score >= 0) {
      return "F";
    } else {
      return "Қате ұпай!";
    }
  }
  
  console.log("95 ұпай →", calculateGrade(95));
  console.log("82 ұпай →", calculateGrade(82));
  console.log("75 ұпай →", calculateGrade(75));
  console.log("63 ұпай →", calculateGrade(63));
  console.log("40 ұпай →", calculateGrade(40));
  
  /* 5. Күрделі есептеулер */
  function rectangleArea(length, width) {
    if (length < 0 || width < 0) {
      return "Қате!";
    }
    return length * width;
  }
  
  console.log("Тік төртбұрыш (5, 10) →", rectangleArea(5, 10));
  console.log("Тік төртбұрыш (7, -3) →", rectangleArea(7, -3));
  