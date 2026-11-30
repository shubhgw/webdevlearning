import mongoose from "mongoose";
import { dummyData } from "./models/dummydata.js";

let connection = mongoose.connect("mongodb://localhost:27017/dummydata");

let names = ["Shubh", "Harry", "Vaiju", "Saii"];
let salaries = [30, 50, 30, 40];
let languages = ["Python", "JavaScript", "Java", "Rust"];
let cities = ["Poor", "UP", "Hingoli", "Futana"];
let isManager = [true, false, true, false];

function randomNumber() {
  return Math.floor(Math.random() * 4);
}

function generateDummyData() {
  console.log(names[randomNumber()]);
  console.log(salaries[randomNumber()]);
  console.log(languages[randomNumber()]);
  console.log(cities[randomNumber()]);
  console.log(isManager[randomNumber()]);

  let ddata = new dummyData({
    name: names[randomNumber()],
    salary: salaries[randomNumber()],
    language: languages[randomNumber()],
    city: cities[randomNumber()],
    isManager: isManager[randomNumber()],
  });
  ddata.save();
}

document
  .getElementById("generator")
  .addEventListener("click", generateDummyData);
