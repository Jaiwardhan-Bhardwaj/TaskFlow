const express = require('express')
const route=express.Router()

route.get('/Signup',async(req,res)=>{
    res.render('/Signup')
})


route.get('/login',async(req,res)=>{
    res.render('/login')
})