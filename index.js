import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(express.static("public"));

app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", async (req, res) => {
  res.render("index.ejs");
})

app.post("/bootstrap", async (req, res) => {
  res.render("bootstrap.ejs");
})

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});