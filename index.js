const express = require ("express");
const app = express();//app configuration
//cors -cross orgin resource sharing 
//console.log("Hello Backed server");
//app.use(express.json()); 
const cors = require("cors");
const { connectDb } = require("./db");
const { Stock } = require("./models/Stock");
const jwt = require("jsonwebtoken");
app.use(express.json());
app.use(cors());
connectDb();
//mongodb://localhost:27017/stock-db
app.get("/stocks",async (req,res) => {//http://localhost:8686/stocks
    //console.log("stock api is called");
  const stocks = await Stock.find();
  res.json(stocks);
});
app.post("/stocks-create", async (req, res) => {
  try {
    console.log(req.body);

    const stockData = new Stock(req.body); // corrected
    await stockData.save();

    res.send({ success: "Stock is created" });
  } catch (error) {
    console.error(error);
    res.send({ error: "Error in database" });
  }
});

app.delete("/stocks/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await Stock.findByIdAndDelete(id);

    res.send({ success: "Stock deleted" });
  } catch (error) {
    res.status(500).send({ error: "Error deleting stock" });
  }
});
const { User } = require("./models/User");

app.post("/signup", async (req,res)=>{

   try{

      const {name,email,password} = req.body;

      const existingUser = await User.findOne({email});

      if(existingUser){
         return res.status(409).json({
            message:"Account already exists"
         });
      }

      const userData = new User({name,email,password});
      await userData.save();

      res.status(201).json({
         message:"User created"
      });

   }catch(error){
      res.status(500).json({message:"Database error"});
   }

});
app.post("/login", async (req,res)=>{

   try{

      const {email,password} = req.body;

      const storedUser = await User.findOne({email});

      if(!storedUser){
         return res.status(404).json({
            message:"User not found"
         });
      }

      if(storedUser.password !== password){
         return res.status(400).json({
            message:"Invalid password"
         });
      }

      const token = jwt.sign(
         {userId:storedUser._id,email:storedUser.email},
         "SECRET_KEY",
         {expiresIn:"1h"}
      );

      res.json({token});

   }catch(error){
      res.status(500).json({message:"Server error"});
   }

});
app.listen(8686, () => {
  console.log("Server listening on port 8686");
});
