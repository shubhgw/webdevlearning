import express from "express";

const app = express();
const port = 3000;

app.use(express.static("public"));

app.get("/", (req, res) => {
  res.send("Hello world !");
});

app.get("/ddg", (req, res) => {
  res.sendFile("public/index.html", { root: "./" });
});

app.listen(port, () => {
  console.log(`App is listening on port ${port}`);
});
