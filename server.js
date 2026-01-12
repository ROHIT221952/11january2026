//console.log("rohit");

import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.post("/home", (req, res) => {
  res.json({ message: "hello good morning" });
});

app.post("/home2", (req, res) => {
  res.status(201).json({
    message: "hello good morning",
    status: 201,
  });
});

app.listen(4000, () => {
  console.log("Server is running on http://localhost:4000");
});
