// Async Await :

// async function always returns a promise.

// syntax : async function myFunc(){}

// await pauses the execution of its surrounding async function until the promise is settled.

function foodDelivery() {
  return new Promise((resolve, reject) => {
    console.log("Ordering the food.....");
    setTimeout(() => {
      resolve("Placed the order.");
    }, 3000);
  });
}

async function haveDinner() {
  const food = await foodDelivery();
  console.log("eating food ........");
}

haveDinner();
console.log("Watching netflix while waiting ......");

// example 2 :

function api() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("weather data");
      resolve(200);
    }, 2000);
  });
}

async function getWeatherData() {
  await api(); //1st
  await api(); //2nd
}
