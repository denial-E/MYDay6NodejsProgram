import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./Database/DbConfig.js";
import userrouter from "./Routers/user.router.js";
import bodyParser from "body-parser";
import ticketrouter from "./Routers/ticket.router.js";
dotenv.config();
const port = process.env.PORT;
const app = express();
app.use(cors());
app.use(express.json());
app.use(bodyParser.json());
app.get("/", (req, res) => {
  res.status(200).send("App is Working fine");
});
connectDB();
app.use("/api/user", userrouter);
app.use("/api/Ticket", ticketrouter);

app.listen(port, () => {
  console.log("//http:localhost:", port);
});
