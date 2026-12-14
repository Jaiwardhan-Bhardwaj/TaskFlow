const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
require('dotenv').config()
const express = require('express')
const app = express()
const PORT = process.env.PORT
const cookieParser = require('cookie-parser');

const cors = require("cors");
app.use(cors({
    origin: "https://taskflow-frontend-48j0.onrender.com/",
    credentials: true
}));

const { ConnectToMongoDB } = require('./connection')
const userRoute = require('./routes/user')
const taskRoute = require('./routes/task')
const {checkAuth}=require('./middlewares/auth')

app.use(express.urlencoded({ extended: false }))
app.use(express.json())
app.use(cookieParser());

ConnectToMongoDB(process.env.MONGO_URI)

app.use('/', userRoute)
app.use('/task',checkAuth, taskRoute)


app.listen(PORT, () => {
    console.log(
        `Server started at PORT: ${PORT}`)
})
