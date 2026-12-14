const User = require('../models/user')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
async function HandleUserSignup(req, res) {
    const body = req.body;
    if (!body || !body.fullname || !body.email || !body.password) {
        return res.status(400).json({ err: "All fields are required" });
    }
    try {
        const hashedPassword = await bcrypt.hash(body.password, 10)
        const result = await User.create({
            fullname: body.fullname,
            password: hashedPassword,
            email: body.email
        })
        return res.status(201).redirect('https://taskflow-frontend-48j0.onrender.com/Login');
    }
    catch (err) {
        return res.status(500).json({
            err: "Internal Server Error"
        });
    }
}

async function HandleUserLogin(req, res) {
    const body = req.body;

    if (!body || !body.email || !body.password) {
        return res.status(400).json({ err: "All fields are required" });
    }

    const user = await User.findOne({ email: body.email });
  
    if (!user)
        return res.status(400).json({ err: "Invalid credentials!" });

    const isMatch = await bcrypt.compare(body.password, user.password)

    if (isMatch) {
        const token = jwt.sign({ email: body.email }, process.env.JWT_SECRET)
            res.cookie("token", token, {
              httpOnly: true,
              secure: true,        
              sameSite: "none"})
            
        return res.status(200).json({
            success: true,
            message: "Login successful"
        });

    }
    else {
        return res.status(400).json({ err: "Invalid credentials!" });
    }
}
async function HandleGetUser(req, res) {

    const user =await User.findOne({ email: req.user.email })

    return res.status(200).json(user) 
  
}async function HandleUserLogout(req, res) {
            res.clearCookie("token", { httpOnly: true, secure: true, sameSite: "none" });
 

    return res.status(200).json({MSG:"SUCCESS"}) 
  
}
module.exports = { HandleUserSignup, HandleUserLogin, HandleGetUser,HandleUserLogout }
