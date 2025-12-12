console.log("#3. JavaScript homework example file");

/*
 * #1
 *
 * Створіть об'єкт userObj, що описує людину.
 */

var userObj = {
  firstName: "John",
  lastName: "Smith",
  age: 20,
};

// console.log(userObj)

/*
 * #2
 *
 * Створіть метод fullName(), що повертає повне ім'я.
 */

userObj.fullName = function () {
  return this.firstName + " " + this.lastName;
};

// console.log(userObj.fullName()) // John Smith

/*
 * #3
 *
 * Функція defUpperStr
 * Використовувати тільки логічний оператор ||
 */

function defUpperStr(str) {
  return (str || "DEFAULT TEXT").toUpperCase();
}

// console.log(defUpperStr('My text')) // MY TEXT
// console.log(defUpperStr())          // DEFAULT TEXT

/*
 * #4
 *
 * Функція evenFn(n)
 * тільки for
 */

function evenFn(n) {
  var result = [];

  for (var i = 1; i <= n; i++) {
    if (i % 2 === 0) {
      result.push(i);
    }
  }

  return result;
}

// console.log(evenFn(10))
// console.log(evenFn(15))
// console.log(evenFn(20))

/*
 * #5
 *
 * Функція weekFn(n)
 * тільки switch / case / default
 */

function weekFn(n) {
  if (typeof n !== "number" || n % 1 !== 0) {
    return null;
  }

  switch (n) {
    case 1:
      return "Понеділок";
    case 2:
      return "Вівторок";
    case 3:
      return "Середа";
    case 4:
      return "Четвер";
    case 5:
      return "Пʼятниця";
    case 6:
      return "Субота";
    case 7:
      return "Неділя";
    default:
      return null;
  }
}

// console.log(weekFn(1))
// console.log(weekFn(3))
// console.log(weekFn(7))
// console.log(weekFn(9))
// console.log(weekFn(1.5))
// console.log(weekFn('2'))

/*
 * #6
 *
 * Функція ageClassification
 * ТІЛЬКИ тернарний оператор
 */

function ageClassification(n) {
  return n < 0
    ? null
    : n <= 0
    ? null
    : n <= 24
    ? "Дитинство"
    : n <= 44
    ? "Молодість"
    : n <= 65
    ? "Зрілість"
    : n <= 75
    ? "Старість"
    : n <= 90
    ? "Довголіття"
    : n <= 122
    ? "Рекорд"
    : null;
}

/*
 * #7
 *
 * Функція oddFn(n)
 * тільки while
 */

function oddFn(n) {
  var result = [];
  var i = 1;

  while (i <= n) {
    if (i % 2 !== 0) {
      result.push(i);
    }
    i++;
  }

  return result;
}

// console.log(oddFn(10))
// console.log(oddFn(15))
// console.log(oddFn(20))

/*
 * #8
 *
 * mainFunc + callback
 */

function mainFunc(a, b, callback) {
  if (typeof callback !== "function") {
    return false;
  }
  return callback(a, b);
}

function cbRandom(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function cbPow(num, pow) {
  return Math.pow(num, pow);
}

function cbAdd(a, b) {
  return a + b;
}

// console.log(mainFunc(2, 5, cbRandom))
// console.log(mainFunc(2, 5, cbPow))
// console.log(mainFunc(2, 5, cbAdd))
// console.log(mainFunc(2, 5, 'not a func'))
