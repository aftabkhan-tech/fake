import express from 'express'
import dotenv from 'dotenv'
dotenv.config();
const app= express();
import cors from 'cors'
import connectdb from './config/db.js';
import authRouter from './routes/user.routes.js';

app.use(express.json())
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use('/api/auth',authRouter)

app.listen(process.env.PORT,()=>{
    console.log("server started")
    connectdb()
})


