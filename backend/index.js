const express =require('express')
const cors = require('cors')
// const cookieParser = require('cookie-parser')
require('dotenv').config()
const connectDB = require('./config/DB')
const router = require('./router/index')

const app = express()



app.use(cors({
  origin: process.env.FRONTEND_URL,    
  methods: ['GET', 'POST', "DELETE" , "PUT"], 
  allowedHeaders: ['Content-Type', 'Authorization'], 
  credentials: true,
}));


  
// // SHU YERDA LIMIT QO‘SHILDI
 app.use(express.json({ limit: '50mb' }))
 app.use(express.urlencoded({ extended: true, limit: '50mb' }))

// app.use(cookieParser())
app.use("/api", router)

const PORT = 8080 || process.env.PORT

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log('connectDB')
        console.log('Server is Running')
    })
})
