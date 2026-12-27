const pool =require("../config/db");

const getDashBoardStats=async(req,res)=>{
    try{
    const user_id = req.user.user_id;
    const result=await pool.query(
        `select (select count(*) from subjects where user_id=$1) as total_subjects, (select count(*) from tasks where user_id=$1) as total_tasks, (select count(*) from tasks where user_id=$1 and due_date >=current_date and status!='completed') as upcoming_tasks, (select count(*) from tasks where user_id=$1 and status='completed') as completed_tasks, (select count(*) from tasks where user_id=$1 and status='pending') as pending_tasks , (SELECT COUNT(*)
 FROM tasks
 WHERE user_id = $1
 AND status = 'in_progress') AS in_progress_tasks`, [user_id]
    );
    res.status(200).json({
        success:true,
        message:"Dashbord statistics fetched successfully",
        stats:result.rows[0]
    })
    }
  catch(error){
    console.error("Dashboard Error:", error);
    res.status(500).json({
        success:false,
        message:"Internal server error",
        error:error.message
    })
  }
}

module.exports={getDashBoardStats};