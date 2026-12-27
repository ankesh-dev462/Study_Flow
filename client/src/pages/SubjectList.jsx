import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { getSubjects, deleteSubject} from "../services/subjectService";

 function SubjectList() {
    const navigate=useNavigate();
const [subjects,setSubjects]=useState([]);
const [loading,setLoading]=useState(true);
const [error, setError]=useState("");
//fetch subjects from backend
const fetchSubject=async()=>{
    try{
        setLoading(true);
        const response=await getSubjects();
        setSubjects(response.subjects||[]);
        setError("");
    }catch(error){
        console.error("Fetch subjects error:", error);
        setError("Failed to fetch subjects.");
    }
    finally{
        setLoading(false);
    }
}
useEffect(()=>{
    fetchSubject();
},[]);

//Delete subject
const onDeleteSubject=async(id)=>{
    const confirmDelete=window.confirm(
        "Are you sure you want to delete this subject?"
    );
    if(!confirmDelete) return;

    try{
        await deleteSubject(id);
        setSubjects((preSubjects)=> preSubjects.filter(
                (subject)=>subject.subject_id!==id
            )
        );
}
catch(errer){
    console.log('Delete subject error:', error);
    alert("Failed to delete subject.");
}
}

if(loading){
    return(
        <div className="container mt-4">
            <p>Loading subjects...</p>
        </div>
    )
}
    return (
        <>
        <div className="container mt-4">
            <h3 className="mb-3"> My Subjects</h3>

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}
            {subjects.length===0?(
                <div className="alert alert-info">
                    No subjects added yed. Add your first subject!
                </div>
            ):(
                <div className="row g-3">
                    {subjects.map((subject)=>(
                        <div className="col-md-6 col-lg-4" key={subject.subject_id}>
                            <div className="card h-100 shadow-sm">
                                <div className="card-body">
                                    <h5 className="card-title">
                                        {subject.subject_name}
                                    </h5>
                                    <p className="card-text">{subject.description}</p>
                                    <button className="btn btn-primary  m-2" onClick={()=>onDeleteSubject(subject.subject_id)}>Delete</button>
                                     <button className="btn btn-primary m-2" onClick={()=>navigate(`/subject/edit/${subject.subject_id}`,{state:{subject}})}>Edit</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
        </>
    );
}

export default SubjectList;