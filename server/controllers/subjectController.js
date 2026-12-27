

const pool=require("../config/db")

const getSubjects=async(req,res)=>{
    try{
        const user_id = req.user.user_id;
        const result=await pool.query(`select * from subjects where user_id=$1 order by subject_id desc`,[user_id]);
        res.status(200).json({
            success:true,
            message:"Subject fetch successfully",
            subjects:result.rows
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
const  createSubject=async(req,res)=>{
    try{
        const {subject_name, description}=req.body;
        if(!subject_name||!subject_name.trim()){
        return res.status(400).json({
            success:false,
            message:"subject name is required",
            
        })
    }
   const user_id = req.user.user_id;
    const result=await pool.query(
        `INSERT INTO subjects 
        (user_id,subject_name, description)
        values($1, $2, $3) returning *`, [user_id, subject_name.trim(), description||null]
    );
    res.status(201).json({
        success:true,
        message:"Subject created successfully",
        subject:result.rows[0],
    })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Failed to create subject",
            error:error.message
        });
    }
};

//update subject 
const updateSubject=async(req,res)=>{
    try{
        const {subject_name, description}=req.body;
        const {id}=req.params;
        const user_id = req.user.user_id;
        const result= await pool.query(`update subjects set subject_name=$1, description=$2 where subject_id=$3 and user_id=$4 returning *`, [subject_name, description, id, user_id])
        if(result.rows.length===0){
            return res.status(404).json({
                success:false,
                message:"Subject not found",
            });
        }
        res.status(200).json({
            success:true,
            message:"subject updated successfully",
            subject:result.rows[0]
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Failed to update subject",
        })
    }

}

const deleteSubject=async(req,res)=>{
    try{
        const {id}=req.params;
        const user_id = req.user.user_id;
        const result=await pool.query(`delete from subjects where user_id=$1 and subject_id=$2 returning *`, [user_id, id]);
        
        if(result.rows.length===0){
            return res.status(404).json({
                success:false,
                message:"Subject not found"
            });
        }
        res.status(200).json({
            success:true,
            message:"subject deleted successfully",
            subject:result.rows[0]
        })

    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"subject deletion failed"
        })
    }
}

module.exports ={createSubject, getSubjects, updateSubject, deleteSubject};