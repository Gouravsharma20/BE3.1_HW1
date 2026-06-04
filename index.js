const express = require("express")

const app = express()

require("dotenv").config()

app.get("/",(req,res)=>{
    
    res.send("its my home page")
})

console.log("product is before get products")
app.get("/products",(req,res)=>{
    console.log("products area caled")
    res.send("Browse our products here.")
    console.log("response resolved")
})

app.get("/services",(req,res)=>{
    res.send("Explore our services.")
})



app.get("/faq",(req,res)=>{
    res.send("Frequently Asked Questions.")
})

app.get("/gallery",(req,res)=>{
    res.send("View our gallery.")
})


const port = process.env.PORT || 3000

app.listen(port,()=>{
    console.log("server is running on port",port)
})