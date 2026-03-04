/* 1. Күндер мені */
let day = parseInt(prompt("1-ден 7-ге дейін сан енгізіңіз:"));
switch (day) {
  case 1:
    console.log("Дүйсенбі");
    break;
  case 2:
    console.log("Сейсенбі");
    break;
  case 3:
    console.log("Сәрсенбі");
    break;
  case 4:
    console.log("Бейсенбі");
    break;
  case 5:
    console.log("Жұма");
    break;
  case 6:
    console.log("Сенбі");
    break;
  case 7:
    console.log("Жексенбі");
    break;
  default:
    console.log("Қате! 1-ден 7-ге дейін сан енгізіңіз.");
}

/* 2. Жеміс таңдау */
let fruit = prompt("Жеміс енгізіңіз (apple, banana, cherry):");
switch (fruit) {
  case "apple":
    console.log("Сіз алма таңдадыңыз.");
    break;
  case "banana":
    console.log("Сіз банан таңдадыңыз.");
    break;
  case "cherry":
    console.log("Сіз шие таңдадыңыз.");
    break;
  default:
    console.log("Бұл жеміс емес.");
}

/* 3. Санның диапазоны */
let number = parseInt(prompt("0-ден 100-ге дейін сан енгізіңіз:"));
switch (true) {
  case (number >= 0 && number <= 20):
    console.log("Төмен");
    break;
  case (number >= 21 && number <= 60):
    console.log("Орташа");
    break;
  case (number >= 61 && number <= 100):
    console.log("Жоғары");
    break;
  default:
    console.log("Белгісіз сан");
}

/* 4. Түстер мені */
let color = prompt("Түс енгізіңіз (red, green, blue):");
switch (color) {
  case "red":
    console.log("Red – құмарлықтың түсі.");
    break;
  case "green":
    console.log("Green – табиғаттың түсі.");
    break;
  case "blue":
    console.log("Blue – тыныштықтың түсі.");
    break;
  default:
    console.log("Түс белгісіз.");
}

/* 5. Жыл мезгілдері */
let month = parseInt(prompt("1-ден 12-ге дейін ай санын енгізіңіз:"));
switch (month) {
  case 12:
  case 1:
  case 2:
    console.log("Қыс");
    break;
  case 3:
  case 4:
  case 5:
    console.log("Көктем");
    break;
  case 6:
  case 7:
  case 8:
    console.log("Жаз");
    break;
  case 9:
  case 10:
  case 11:
    console.log("Күз");
    break;
  default:
    console.log("Қате! 1-ден 12-ге дейін сан енгізіңіз.");
}
