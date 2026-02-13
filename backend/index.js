import express from 'express';
import dotenv from 'dotenv';
import bookRoute from './route/book.route.js';
import cors from "cors";
import userRoute from './route/user.route.js';





dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

/*const express = require('express')
const app = express()
const dotenv = require('dotenv').config();
//const port = 3000*/
const MONGODBURL=process.env.MONGODBURL;

//Database connection code mongodb
import mongoose from 'mongoose';
try{
  if(!MONGODBURL){
    throw new Error("MONGODBURL environment variable is not set");
  }
  mongoose.connect(`mongodb+srv://${MONGODBURL}`);
  console.log("Connected to mongoDb");
}
catch(error){
  console.log("Error:",error.message);
  process.exit(1);
}



// Define routes
app.use("/book",bookRoute);
app.use("/user",userRoute);



const PORT =process.env.PORT || 4000;

app.get('/', (req, res) => {
  res.send('MERN PROJECT')
})

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`)
})