const pool=require("../config/db");
const jwt=require("jsonwebtoken");
const {OAuth2Client}=require("google-auth-library");

const googleLogin=async(req,res)=>{
    const googleClient=new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
    try{
        //1. Get google credential from frontend
        const {credential}=req.body;
        if(!credential){
            return res.status(400).json({
                success:false,
                message:"Google credential is required"
            });
        }
        if(!process.env.GOOGLE_CLIENT_ID||!process.env.JWT_SECRET){
            console.error("Missing GOOGLE_CLIENT_ID or JWT_SECTET in enviranment");
            return res.status(500).json({
                success:false,
                message:"Authentication configuration error"
            });
        }
        //2. Verify Google ID token
        const ticket=await googleClient.verifyIdToken({
            idToken:credential,
            audience:process.env.GOOGLE_CLIENT_ID
        });

        const payload=ticket.getPayload();
        const google_id=payload.sub;
        const email=payload.email;
        const full_name=payload.name||"Google User";
        const email_verified=payload.email_verified;

        if(!google_id||!email||!email_verified){
            return res.status(401).json({
                success:false,
                message:"Google account email is not verified"
            });
        }
        //3. Check whether this Google account already exists
        let result=await pool.query(
            `select user_id, full_name, email, google_id from users where google_id=$1`, [google_id]
        );

        let user;
        if(result.rows.length>0){
            //Existing Google user
            user=result.rows[0];
        }else{
            //4 Check whether this email already belong to another account
            const existingEmail=await pool.query(
                `select user_id, email from users where email=$1`, [email]
            );
            if(existingEmail.rows.length>0){
                //Dont automatically link accounts just because emails match
                return res.status(409).json({
                    success:false,
                    message:"An account with this email already exists. Please log in using your existing method first."
                })
            }
            //5. create a new google user
            const newUser=await pool.query(
                `insert into users(full_name, email, google_id) values($1, $2, $3) returning user_id, full_name, email, google_id`,[full_name, email, google_id]
            )
            user=newUser.rows[0];
        }
        //6. Generate Study Flow JWT
        const token=jwt.sign(
            {user_id:user.user_id},
            process.env.JWT_SECRET,
            {expiresIn:"1d"}
        )
        //7. Store JWT in HTTPOnly cookie
        res.cookie("studyflow_token", token,{
            httpOnly:true,
            secure:process.env.NODE_ENV==="production",
            sameSite:"lax",
            maxAge:24*60*60*1000
        })
        //8. send response to frontend
        return res.status(200).json({
            success:true,
            message:"Google login successfull",
            user:{
                user_id:user.user_id,
                full_name:user.full_name,
                email:user.email
            }
        });
    }
    catch(error){
        console.log("Google login error:", error); 
        if (
            error.message?.includes("Token used too early") ||
            error.message?.includes("Invalid token") ||
            error.message?.includes("Wrong recipient") ||
            error.message?.includes("No pem found")
        ) {
            return res.status(401).json({
                success: false,
                message: "Invalid or expired Google token"
            });
        }
        return res.status(500).json({
            success:false,
            message:"Google authentication failed"
        });
       }
}

module.exports={googleLogin};