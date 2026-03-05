const express = require("express");
const app = express();  

const gamRoutes = require("./routes/gameRoutes");

//tell express about our game 
app.use("/games", gameRoutes);

app.lisen(300, ()=>{
    console.log(`server is listneing on port 3000 http://localhost:3000`)
})