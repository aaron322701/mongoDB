import express from 'express';
const app=express()//creat express app
app.use(express.json())
//routes import
import userRouter from  "./routes/user.routes.js"
//route declaration
app.use("/api/v1/users",userRouter);
//example route: http://localhost:4000/api/v1/users/register

export default app