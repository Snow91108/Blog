const express = require("express")
const path = require("path")
const router = require("./routes/blog")
const app=express()
const port=3000

app.use(express.static(path.join(__dirname,"static")))
app.use("/",require("router,blog"))


app.listen(port,()=>{
    console.log(`blog app listening at http://localhost:${port}`)
}) 

 
