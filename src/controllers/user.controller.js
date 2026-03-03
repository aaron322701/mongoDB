import {User} from "../models/user.model.js";
  
const registerUser = async (req, res) => {
  try{const { username, email, password } = req.body;

  //basisc validation
  if(!username || !email || !password){
    return res.status(400).json({ message: "All fields are required." });
  }
  // check if user alraedy exist
    const existing=await User.findOne({email:email.toLowerCase()})
  if (existing ){return res.status(400).json({message:"email already existing"})}

  const user =await User.create({
    username,
    email:email.toLowerCase(),
   password,
   //find 
   loggedIn:false
                    })
res.status(201).json({
  message:"User created successfully",
  user:{id:user._id,username:user.username,email:user.email}//find
})}

catch(error)
{res.status(500).json({message:"Internal server error",error:error.message});}//find

}


//login
const loginUser = async (req, res) =>{
try{
  const{email,password}=req.body;
  const existing=await User.findOne({email:email.toLowerCase()})
  if(!existing){return res.status(400).json({message:"Invalid email or password"})}

  //compare password
  const isMatch=await existing.comparePassword(password);
  if(!isMatch){return res.status(400).json({message:"Invalid email or password"})}
  res.status(200).json({
    message:"Login successful",
    user:{
      id:existing._id,username:existing.username,email:existing.email}})

}


catch(error){res.status(500).json({message:"Internal server error"})}

}

//logout user 
const logoutuser=async(req,res)=>{
  try{ const {email}=req.body;
  const user=await User.findOne({email})
  if(!user){return res.status(404).json({message:"User not found"})}
  res.status(200).json({message:"Logout successful"})


  }
  catch(error){res.status(500).json({message:"Internal server error",error})}  

}



//before saving a password we need to hash it
 
export {registerUser,loginUser,logoutuser} ;
