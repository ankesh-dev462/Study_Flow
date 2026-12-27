const pool=require("../config/db");

const getProgress=async(req,res)=>{
    const user_id = req.user.user_id;
    try{
        //Get overall task statistics
        const statsResult=await pool.query(
            `select count(*) as total_tasks, count(*) filter (where status='completed') as completed_tasks,
            count(*) filter (where status='pending') as pending_tasks,
            count(*) filter (where status='in_progress') as in_progress_tasks
            from tasks where user_id=$1`, [user_id]
        );

        //2. Get subect-wise progress
        const subjectResult=await pool.query(
            `select s.subject_name, count(t.task_id) as total, count(t.task_id) filter(where t.status='completed') as completed from subjects s left join tasks t on t.subject_id =s.subject_id and t.user_id=$1 where s.user_id=$1 group by s.subject_id, s.subject_name order by s.subject_name`, [user_id] 
        )

        //get last 7 days completed tasks
        const weeklyResult=await pool.query(
            `select to_char(days.day, 'Dy') as day, count(t.task_id) as completed from generate_series(current_date-interval '6 days', current_date, interval '1 day') as days(day) left join tasks t on t.completed_at::date=days.day::date and t.user_id=$1 and t.status='completed' group by days.day order by days.day`, [user_id]
        );

        //send all progress data
        res.status(200).json({
            success:true,
            message:"Progress data fetched successfully",
            progress:statsResult.rows[0],
            subjectProgress:subjectResult.rows,
            weeklyProgress:weeklyResult.rows
        })
    }

    catch(error){
        console.error("Progress Error:", error);
        res.status(500).json({
            success:false,
            message:"Internal server error",
            error:error.message
        })
    }
}

module.exports={getProgress};