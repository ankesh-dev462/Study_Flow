const pool=require("../config/db");
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");
const registerUser=async(req,res)=>{
    try{
    let {full_name, email, password}=req.body;
    //check required fields
    if(!full_name||!email||!password){
        return res.status(400).json({
            success:false,
            message:"All fields are required"
        });
    }
    const existingUser=await pool.query(
        "select *from  users where email=$1", [email]
    );

    //check whether email already exists
    if(existingUser.rows.length>0){
        return res.status(409).json({
            success:false,
            message:"Email already registered"
        });
    }
 //hash password
const hashedPassword=await bcrypt.hash(password, 10);
//insert user into database
 let result=await pool.query(`insert into users (full_name, email, password_hash) values($1, $2, $3) returning * `, [full_name, email, hashedPassword]);
   const user=result.rows[0];

   //Generate token 
   const token=jwt.sign(
    {user_id:user.user_id},
    process.env.JWT_SECRET,
    {expiresIn:"1d"}
   )
   //set httpCookie
res.cookie("studyflow_token", token,{
    httpOnly:true,
    secure:process.env.NODE_ENV==="production",
    sameSite:"lax",
    maxAge:24*60*60*1000,
    path:"/"
})

//send response
return res.status(201).json({
    success:true,
    message:"Registration successful",
    user:{
        user_id:user.user_id,
        full_name:user.full_name,
        email:user.email
    }
})
}


   catch(error){
    console.error("Registration Error:", error);
    return res.status(500).json({
        success:false,
        message:"Internal server error"
    });
}

}

const loginUser=async(req,res)=>{
    try{
    let {email, password}=req.body;
    //check required field
    if(!email||!password){
        return res.status(400).json({
            success:false,
            message:"Email and password are required"
        });
    }
    let result=await pool.query(`select* from users where email=$1`, [email]);
    if(result.rows.length===0){
        return res.status(401).json({
            success:false,
            message:"Invalid email or password"
        });
    }
   const user=result.rows[0];

   //compare entered password with stored bcrypt.hash
   if(!user.password_hash){
    return res.status(401).json({
        success:false,
        message:"Please sign in using Google"
    });
   }
   const isMatch=await bcrypt.compare(
    password,
    user.password_hash
   );
   if(!isMatch){
    return res.status(401).json({
        success:false,
        message:"Invalid email or password"
    });
   }
   //Generate JWT token
   const token=jwt.sign(
    {user_id:user.user_id},
    process.env.JWT_SECRET,
    {expiresIn:"1d"}
   );

   res.cookie("studyflow_token", token, {
    httpOnly:true,
    secure:process.env.NODE_ENV==="production",
    sameSite:"lax",
    maxAge:24*60*60*1000
   })
   return res.status(200).json({
    success:true,
    message:"Login successfully",
    phase:process.env.NODE_ENV,
    user:{
        user_id:user.user_id,
        full_name:user.full_name,
        email:user.email
    }
   })

}
    
catch(error){
    console.error("Login Error:", error);
    return res.status(500).json({
        success:false,
        message:"Internal server error",
        error:error
    });
}
}

const getMe = async (req, res) => {
    try {
        const user_id = req.user.user_id;

        const result = await pool.query(
            `SELECT user_id, full_name, email
             FROM users
             WHERE user_id = $1`,
            [user_id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            user: result.rows[0]
        });

    } catch (error) {
        console.log("GetMe Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};
const logoutUser = async (req, res) => {
    try {

        res.clearCookie("studyflow_token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/"
        });

        return res.status(200).json({
            success: true,
            message: "Logout successful"
        });

    } catch (error) {

        console.log("Logout Error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};

module.exports={registerUser,loginUser,getMe, logoutUser};