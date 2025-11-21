const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send(`
    <h1>Briones, Dexter Jonas M.</h1>
    <p>Class Section: BSIT-BA-4102</p>
    <p><i>"The future belongs to those who believe in the beauty of their dreams."</i></p>
  `);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
