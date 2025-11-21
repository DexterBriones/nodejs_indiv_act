const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send(`
    <h1>Briones, Dexter Jonas M.</h1>
    <p>Class Section: BSIT-BA-4102</p>
    <p><i>"You are never too old to set another goal or to dream a new dream."</i></p>
  `);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
