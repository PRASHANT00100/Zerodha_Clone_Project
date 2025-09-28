require('dotenv').config();
const express = require("express");
const mongoose=require('mongoose');
const app = express();
const port = process.env.PORT || 3002 ;
const url = process.env.MONGO_URL ;



app.listen(port , ()=>{
    console.log("App is started");
    mongoose.connect(url);
    console.log("db is connected");  
})