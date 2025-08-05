const express = require("express")
const router = express.Router


router.get("/",(req,res)=>{
      res.sendFile("templets/index.html")
})


module.exports= router