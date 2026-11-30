// Promises : A Promise in JavaScript is an object that represents the eventual completion (or failure) of an asynchronous operation and its resulting value

// Three stages of promise : Pending - fulfilled - rejected

// let promise = new Promise((resolve, reject) => {
//   console.log("hello, I'm a promise");
//   resolve("Message after resolving the promise"); // it is a function automatically created by js
//   // juss like resolve we have reject('Message after rejecting the promise)
// });

// function getData(dataID, genNextData) {
//   return new Promise((resolve, reject) => {
//     console.log("Inside teh promise");
//     setTimeout(() => {
//       console.log("data", dataID);
//       resolve ("success");
//       if (genNextData) {
//         genNextData();
//       }
//     }, 5000);
//   });
// }

const getPromise = () => {
  return new Promise((resolve, reject) => {
    console.log("Inside the promise");
    // resolve("success");
    reject("error ..... couldn't fetch data");
  });
};

let promise = getPromise();
promise.then((res) => {
  // if promise gets fullfilled then
  console.log("fullfilled", res);
});

// res &  rej are parameters provided

promise.catch((err) => {
  // if promise gets rejected then
  console.log("promies rejected :", err);
});

// promise chaining :

