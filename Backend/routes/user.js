const express = require('express')
const route=express.Router()
const {checkAuth}=require('../middlewares/auth')
const {HandleUserLogin,HandleUserSignup,HandleGetUser,HandleUserLogout}=require('../controllers/user')
route.post('/Signup',HandleUserSignup)
route.post('/Login',HandleUserLogin)
route.post('/Logout',HandleUserLogout)


route.get('/user',checkAuth,HandleGetUser)



module.exports = route 

