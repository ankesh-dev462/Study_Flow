const jwt=require("jsonwebtoken");
const authMiddleware=(req,res,next)=>{
    try{
        const token=req.cookies.studyflow_token;

        if(!token){
            return res.status(401).json({
                success:false,
                message:"Authentication required. please login."
            });
        }
        const decoded=jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user={
            user_id:decoded.user_id
        };
        next();
    }
    catch(error){
        console.log("JWT error", error.message);
        return res.status(401).json({
            success:false,
            message:"Invalid or expired token"
        });
    }
};

module.exports=authMiddleware;