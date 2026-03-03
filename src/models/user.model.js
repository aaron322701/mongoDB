import mongoose, { Schema } from "mongoose"
import bcrypt from "bcryptjs"
 
const UserSchema = new Schema({
 username:{
    type: String,
    required: true,
    lowercase: true,
    unique: true,
    trim: true,
    minLength: 3,
    maxLength: 30,
 },
 password:{
    type: String,
    required: true,
    minLength: 6,
   maxLength: 128,

 },
 email:{
    type: String,
    required: true,
    lowercase: true,
    unique: true,
    trim: true,   
    minLength: 5,
    maxLength: 255,
 },


},
{
   timestamps: true

}
)

//hash password before saving (leanr more on this) 
UserSchema.pre(
   "save",
   async function () {
      try{
         if (!this.isModified("password")) return;
         this.password = await bcrypt.hash(this.password, 10);
        
      } catch (error) {
         throw new Error("Error hashing password");
      }
   }
)

// compare password method
UserSchema.methods.comparePassword = async function (password) {
   return await bcrypt.compare(password, this.password);
}
export const User=mongoose.model("User",UserSchema)   