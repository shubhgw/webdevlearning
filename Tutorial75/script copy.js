// Callback : Callback is a function which is passed to another function as an argument .

function sum(a, b) {
  console.log(a + b);
}

function mul(a, b) {
  console.log(a * b);
}

function calculator(a, b, callbackFn) {
  callbackFn(a, b);
  // we can even give a whole function in-place of fn name ; this is also an valid syntax .
}

calculator(5, 2, sum);
calculator(5, 2, mul);

// Callback hell : Nested callbacks stacked below one another forming a pyramid structure.  ( Pyramid of dome ) ..... code gets hard to manage !

function getData(dataID, genNextData) {
  setTimeout(() => {
    console.log("data", dataID);
    if (genNextData) {
      genNextData();
    }
  }, 2000);
}

getData(1, () => {
  getData(2, () => {
    getData(3);
    // and so on it is called hell of callbacks
  });
});

// to solve the hell issue we have promises in js

// ------------------------------------------------------------------------

let promise = new Promise(function (resolve, reject) {
  const x = "geeksforgeeks";
  const y = "geeksforgeeks";
  if (x == y) {
    console.log("matches");
    resolve();
  } else {
    console.log("not  matches");
    reject();
  }
});
