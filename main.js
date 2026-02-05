// Сравнения
console.log(40 === "40"); // false
console.log(40 !== 30); // true
console.log(20 === "20"); // false
console.log(20 == "20"); // true

// Переменная должна быть объявлена ДО использования
let num = 10;

if (num == "20") {
  console.log(true);
} else {
  console.log(false);
}

// Проверка имени
let userName = "Marles";

if (userName === "Marles") {
  console.log("Tuura chykty");
} else {
  console.log("tuura emes");
}

// || — или
// && — и
// ! — не

let age = 20;
let personName = "Eli";

if (age === 10 && personName === "Elina") {
  console.log(true);
} else if (age === 20 && personName === "Eli") {
  console.log("tuura");
} else {
  console.log(false);
}

// switch case
let i = "it";

switch (i) {
  case "it":
    console.log("it ura");
    break;
  case "itt":
    console.log("uraa chykty");
    break;
  default:
    console.log(false);
}
