const pool=require("../config/db");
const checkHealth=async(req,res)=>{
    try{
        //check database connection
        const result=await pool.query("SELECT NOW()");
        res.status(200).json({
            success:true,
            message:"Study flow API is running",
            database:"Connected", 
            serverTime:result.rows[0].now
        })
    }
    catch(error){
        console.error("Helth Check failed:",error.message);
        res.status(500).json({
            success:false,
            message:"Study Flow API is running",
            database:"Disconnected"
        });
    }
}

module.exports={checkHealth};