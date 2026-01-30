let obj = {};

for (let i = 1; i <= 10; i++) {
  let name = prompt(`${i}-foydalanuvchining ismini kiriting:`,"name");

  let age = +prompt(`${i}-foydalanuvchining yoshini kiriting:`,"35" );

  obj[`Foydalanuvchi ${i}`] = {
    ismi: name,
    yoshi: +(age)
  };

  console.log(`Foydalanuvchi ${i}`);
  console.log(`Sizning ismingiz: ${name}`);
  console.log(`Sizning yosh: ${age}`);
}

console.log(obj);

function cartObj() {
  let rand = randomNumbers(1, 2);

  const priceList = {
    1: {
      'Lavash': {
        info: 'big cheese',
        price: 22000
      },
      'Hot-dog': {
        info: 'mini',
        price: 15000
      },
      'Cola': {
        info: '1.5 L',
        price: 9000
      },
    },
    2: {
      'Sushi': {
        info: 'max-roll',
        price: 32000
      },
      'Soya': {
        info: '200ml',
        price: 5000
      },
    }
  };

  return priceList[rand];
}



function randomNumbers(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

const object = cartObj();


let products = [];
let totalPrice = 0;

for (let key in object) {
  products.push(`${key} ${object[key].info}`);
  totalPrice += object[key].price;
}

let dastafka = 9000;

console.log(
  `Sizning buyurtmangiz: ${products.join(', ')}, ` +
  `| yetkazib berish xizmati bilan bo'lgan narx ${totalPrice + dastafka} ` +
  `yetkazish haqqi (${dastafka})`
);

