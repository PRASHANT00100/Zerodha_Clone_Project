require('dotenv').config();

const express = require("express");
const mongoose=require('mongoose');
const bodyParser =require('body-parser');
const cors =require('cors');


const app = express();

const port = process.env.PORT || 3002 ;
const url = process.env.MONGO_URL ;

const {HoldingModel} =require('./models/HoldingModel');
const {PositionModel} =require('./models/PositionModel');
const {OrderModel} = require('./models/OrderModel');

// app.get('/addPositions' ,async (req , res)=>{
//     let temppositions =[
//   {
//     product: "CNC",
//     name: "EVEREADY",
//     qty: 2,
//     avg: 316.27,
//     price: 312.35,
//     net: "+0.58%",
//     day: "-1.24%",
//     isLoss: true,
//   },
//   {
//     product: "CNC",
//     name: "JUBLFOOD",
//     qty: 1,
//     avg: 3124.75,
//     price: 3082.65,
//     net: "+10.04%",
//     day: "-1.35%",
//     isLoss: true,
//   },
// ];
   
//     temppositions.forEach((item)=>{
//     let newposition = new PositionModel ({
//     product: item.product,
//     name: item.name,
//     qty: item.qty,
//     avg: item.avg,
//     price: item.price,
//     net: item.net,
//     day: item.day,
//     isLoss: item.isLoss,
//         });

//         newposition.save();
        
//        });
//       res.send("data was save");
// })

app.use(cors());
app.use(bodyParser.json());

app.get('/allHoldings' , async(req , res)=>{
    let allHoldings = await HoldingModel.find({});
    res.json(allHoldings);
});

app.get('/allPositions' , async(req , res)=>{
    let allPositions = await PositionModel.find({});
    res.json(allPositions);
});

app.post('/newOrder' , async(req , res)=>{
    let newOrder = new OrderModel({
    name: req.query.name,
    price: req.query.price,
    qty: req.query.qty,
    mode: req.query.mode,
    });
     await newOrder.save();
    res.send('order placed succesfully !');
})

app.listen(port , ()=>{
    console.log("App is started");
    mongoose.connect(url);
    console.log("db is connected");  
})