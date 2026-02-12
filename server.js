import express from "express";
import dotenv from "dotenv";
import { selectPizzas } from "./db.js";
import cors from "cors";

dotenv.config();

const port = process.env.PORT;

const app = express();

app.use(cors());

app.get("/pizzaria", async (req, res) => {
  const pizzas = await selectPizzas();
  res.json(pizzas);
});

app.listen(port);

console.log("backend rodando");
