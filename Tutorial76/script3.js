// example 2 :

console.log("statement : 1");

function api(n) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("weather data : ", n);
      resolve(200);
    }, 2000);
  });
}

console.log("statement : 2");

async function getWeatherData() {
  await api(1); //1st
  await api(2); //2nd
  await api(3); //3nd
  await api(4); //4nd
}
console.log("statement : 3");

getWeatherData();

console.log("statement : 4");
