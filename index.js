const express = require('express');
const app = express();
require('dotenv').config();


const port = process.env.PORT;

app.get("/", (req,res) => {
    res.send("Hello World"); 
})

app.get("/twitter", (req,res) => { 
    res.send(`<h1>this is twitter route</h1>`);
})

app.listen(port, () => {
    console.log("Server is running on the port: " +  port); 
});
