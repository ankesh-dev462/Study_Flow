const pool=require("../config/db")
const getTasks=async(req,res)=>{
    try{
        const user_id = req.user.user_id;
        console.log(req.user);
        const result=await pool.query(`select t.*, s.subject_name from  tasks t left join subjects s on t.subject_id=s.subject_id where t.user_id=$1`,[user_id,]);
            res.status(200).json({
            success:true,
            message:"Task get successfully",
            tasks:result.rows
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Internal server error",
            error:error.message
        })
    }

}
const createTask=async(req,res)=>{
    try{
        const {subject_id, description, due_date, priority, task_name, status}=req.body;
        if(!subject_id || !task_name?.trim() || !description){
            return res.status(400).json({
                success:false,
                message:"Fill all required data",
            })
        }
        const user_id = req.user.user_id;
        const result=await pool.query(`insert into tasks  (user_id, subject_id, status, description, due_date, priority, task_name) values($1, $2, $3, $4, $5, $6, $7) returning*`,[user_id, subject_id, status, description, due_date, priority, task_name]);
        res.status(201).json({
            success:true,
            message:"Task add successfully",
            task:result.rows[0]
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Internal server error",
            error:error.message
        })

    }
}

const updateTask=async(req,res)=>{
    const {task_name,subject_id, description, due_date, priority, status}=req.body;
    const {id}=req.params;
    const user_id = req.user.user_id;
    try{
        let result=await pool.query(`update tasks set subject_id=$1, task_name=$2, description=$3, due_date=$4, priority=$5, status=$6, completed_at=case when $6::varchar='completed' and status!='completed' then current_timestamp when $6::varchar !='completed' then null else completed_at end where task_id=$7 and user_id=$8  returning *`,[subject_id, task_name, description, due_date, priority, status, id, user_id]);
        if (result.rows.length===0){
            return res.status(404).json({
                success:false,
                message:"Task not found"
            })
        }
        res.status(200).json({
            success:true,
            message:"Task updated successfully",
            task:result.rows[0]
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Internal server error",
            error:error.message
        })
    }
}

const deleteTask=async(req,res)=>{
    try{
        let {id}=req.params;
        const user_id = req.user.user_id;
        let result=await pool.query(`delete from tasks where task_id=$1 and user_id=$2 returning *`,[id, user_id]);
        if(result.rows.length===0){
            return res.status(404).json({
                success:false,
                message:"Data not exist",
            })
        }
        res.status(200).json({
            success:true,
            message:"task deleted successfully",
            task:result.rows[0]
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Internal server error",
            error:error.message
        })
    }
}

module.exports={getTasks, createTask, updateTask, deleteTask};