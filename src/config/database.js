import mongoose from 'mongoose';
const connectDB = async () => {
  try {
    const connectioninstance = await mongoose.connect(`${process.env.MONGODB}`);
    console.log(`\n MongoDB connected: ${connectioninstance.connection.host}`);
  } 
  catch (error) {
    console.error(`Error: ${error.message}`,error);
    process.exit(1);}}

    export default connectDB;