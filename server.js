import "dotenv/config";
import cors from "cors";
import express from "express";
import transactions from "./routes/transactions.js";


const port = process.env.PORT || 8080;
const app = express();

app.use(cors());
app.use(express.json());

app.use("/transactions", transactions);

app.listen(port, () => console.log(`Listening on ${port}`));