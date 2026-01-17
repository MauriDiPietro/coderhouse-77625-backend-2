import express from "express";
import smsRouter from "./routes/sms.router.js";

const app = express();

app.use(express.json());

app.use("/api", smsRouter);

app.listen(8080, () => console.log("server ok"));
