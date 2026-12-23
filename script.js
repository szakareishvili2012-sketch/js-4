// დავალება 5.1
let sqrt = Math.sqrt(127);
console.log(Math.round(sqrt));


// დავალება 5.2
for (let i = 1; i <= 50; i++) {
    console.log(i);
}


// დავალება 5.3
let power = Math.pow(56.23, 2);
let result = Math.trunc(power);
console.log(result);


// დავალება 5.4
let BigNum = 98;
let isBig;

if (BigNum > 100) {
    isBig = true;
} else {
    isBig = false;
}
console.log(isBig);


// დავალება 5.5
let num = 25;
let notBetween;

if (num < 10 || num > 50) {
    notBetween = true;
} else {
    notBetween = false;
}
console.log(notBetween);


// დავალება 5.6
let gender = 'female';

if (gender === 'female') {
    console.log('მდედრობითი სქესი');
} else if (gender === 'male') {
    console.log('მამრობითი სქესი');
} else {
    console.log('გაურკვეველი სქესი');
}


// დავალება 5.7
let animal = 'სპილო';

if (animal !== 'სპილო') {
    console.log('ეს ცხოველი სპილო არაა');
} else {
    console.log('ეს ცხოველი სპილოა');
}


// დავალება 5.8
let num1 = 99;
let num2 = 19;

if (num1 > num2) {
    console.log('num1 მეტია num2-ზე');
} else if (num1 < num2) {
    console.log('num1 ნაკლებია num2-ზე');
} else {
    console.log('num1 ტოლია num2-ის');
}


// დავალება 5.9
let month = 5;

if ((month > 0 && month < 3) || month === 12) {
    console.log('ზამთარი');
} else if (month >= 3 && month < 6) {
    console.log('გაზაფხული');
} else if (month >= 6 && month < 9) {
    console.log('ზაფხული');
} else if (month >= 9 && month < 12) {
    console.log('შემოდგომა');
} else {
    console.log('არასწორი თვე');
}


// დავალება 5.10
let season = 'winter';

switch (season) {
    case 'winter':
        console.log('ზამთარია');
        break;

    case 'spring':
        console.log('გაზაფხულია');
        break;

    case 'summer':
        console.log('ზაფხულია');
        break;

    case 'autumn':
        console.log('შემოდგომაა');
        break;

    default:
        console.log('წლის პერიოდი არაა განსაზღვრული');
}


// დავალება 5.11
let clock = 23;

if (clock >= 0 && clock < 12) {
    let dayPeriod = 'AM - დღე-ღამის პირველი პერიოდია';
    console.log(dayPeriod);
} else {
    let dayPeriod = 'PM - დღე-ღამის მეორე პერიოდია';
    console.log(dayPeriod);
}


// დავალება 5.12
let clock2 = 23;
let dayPeriod;

dayPeriod = (clock2 >= 0 && clock2 < 12)
    ? 'AM - დღე-ღამის პირველი პერიოდია'
    : 'PM - დღე-ღამის მეორე პერიოდია';

console.log(dayPeriod);


// დავალება 5.13
let string = 'JavaScript is a programming language';

if (string.length > 100) {
    console.log('ტექსტის სიგრძე აჭარბებს დაშვებულ ნორმას');
} else {
    console.log('ტექსტის სიგრძე დაშვებული ნორმის ფარგლებშია');
}


// დავალება 5.14
let arr = [-7, 55.4, 33, 102];

if (arr.length > 10) {
    console.log('ეს მასივი ვერ დამუშავდება, მისი სიგრძე აჭარბებს დაშვებულ ნორმას');
} else {
    console.log(arr);
}


// დავალება 5.15
let phone = '+995 551 169 534';

if (phone.startsWith('+995')) {
    console.log('ეს ქართული ტელეფონის ნომერია');
} else {
    console.log('ეს არ არის ქართული ტელეფონის ნომერი');
}


// დავალება 5.16
let myPhone = '551 169 534';

let myPhoneIndex = myPhone.substr(0, 3);

let indexOfBeeline = ['568', '571', '574', '579', '592', '597'];

if (indexOfBeeline.includes(myPhoneIndex)) {
    console.log(myPhone + ' - ბილაინის ნომერია');
} else {
    console.log(myPhone + ' - გაურკვეველი ოპერატორის ნომერია');
}

// დავალება 5.17
let indexOfMagti = ['599', '511', '551', '591', '595', '596', '598'];

let indexOfSilknet = ['577', '593', '555', '557', '558', '514', '570'];

let indexOfBeeline2 = ['568', '571', '574', '579', '592', '597'];

let myPhone2 = prompt('შეიყვანეთ ტელეფონის ნომერი:');

let myPhoneIndex2 = myPhone2.replace(/\D/g, '').slice(-9, -6);

if (indexOfMagti.includes(myPhoneIndex2)) {
    console.log('მაგთის ნომერია');
} else if (indexOfSilknet.includes(myPhoneIndex2)) {
    console.log('სილქნეტის ნომერია');
} else if (indexOfBeeline2.includes(myPhoneIndex2)) {
    console.log('ბილაინის ნომერია');
} else {
    console.log('უცნობი ოპერატორია');
}


// დავალება 5.18
const delayedNotification = () => {
    setTimeout(() => {
        console.log('თქვენი შეკვეთა შესრულებულია');
    }, 2000);
};

delayedNotification();


// დავალება 5.19
let timerId = setInterval(() => {
    console.log('პროცესი ჯერ არ დასრულებულა');
}, 1000);

setTimeout(() => {
    clearInterval(timerId);
    console.log('პროცესი დასრულებულია');
}, 10000);


// დავალება 5.20
function myTimer() {
    const date = new Date();

    document.getElementById('clock').innerHTML =
        date.toLocaleTimeString();
}

myTimer();

setInterval(myTimer, 1000);