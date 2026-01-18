import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
// import rateLimit from "express-rate-limit"; Use??
//import cors from "cors";
//import helmet from "helmet"; Use??

dotenv.config();
import apiRouter from "./src/routes/index.js";  //index.tsがindex.jsに変換されるらしい


// MongoDB connection
const mongoDB = process.env.MONGODB_URI; //check later



const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//app.use(mediaTypeValidator); later

// routes
app.use("/api", apiRouter); 

app.get("/", (_req, res) => {
    res.status(200).send("OK");
  });
  
  const port = Number(process.env.PORT ?? 4001);
  app.listen(port, () => {
    console.log(`Server listening: http://localhost:${port}`);
  });