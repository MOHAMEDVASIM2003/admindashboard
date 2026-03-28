const express = require('express');
const router = express.Router();
const productdetail=require('../Model/productdetail')

router.get('/all',async(req,res)=>{
    const data=await productdetail.find({favorites:true})
    if(data){
        res.status(200).json(data)
    }
    else{
       res.status(400).send("data not found")
    }
})

module.exports=router;