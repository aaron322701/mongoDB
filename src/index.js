import dotenv from 'dotenv';
dotenv.config({path: './.env'});
import connectDB from './config/database.js';
import app from './app.js';

const startserver = async () => {
  try {
    await connectDB();
app.on("error",(error)=>{console.log("Error ",error);
  throw error;});
app.listen(process.env.PORT||8000, () => {console.log(`Server is running on port ${process.env.PORT}`);});
}
catch(error){
  console.log("Failed to start server ",error); 
}}

startserver();