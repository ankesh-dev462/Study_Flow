import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createSubject } from "../services/subjectService";
function AddSubjectPage() {
    const navigate=useNavigate();
     let [subject, setSubject]=useState({subject_name:"", description:""});
     let [loading, setLoading]=useState(false);
     let onAddSubject=async()=>{
        try{
            setLoading(true);
            const response=await createSubject(subject);
            alert(response.message || "Subject created successfully");
            setSubject(
                {
                    subject_name:"",
                    description:""
                })
                navigate("/subjects");
        }
        catch(error){
            console.log("subject creation error:",error);
        }
        finally{
            setLoading(false);
        }
     };
        let handleFormSubmit=async(event)=>{
            event.preventDefault();
            if(!subject.subject_name.trim()){
                alert("Please enter subject name");
                return;
            }
            await onAddSubject(subject);
        };
   
        return (
            <>
            <div className="container mt-5">
                <h3 className="mb-4">Add New Subject</h3>
            <form onSubmit={handleFormSubmit}>
      <div className="mb-3 ">
        <label htmlFor="subjectName" className="form-label mt-5" >Subject Name</label>
        <input type="text" className="form-control" id="subjectName" value={subject.subject_name} onChange={(event)=>setSubject({...subject, subject_name:event.target.value})}/>
        <label htmlFor="description" className="form-label mt-4" >Enter Subject Description here</label>
        <textarea className="form-control mb-3"
        value={subject.description} onChange={(event)=>setSubject({...subject, description:event.target.value})}/>
      </div>
      <button type="submit" className="btn btn-primary ">{loading? "Adding...": "Add Subject"}</button>
    </form>
    </div>
            </>
        )
}
export default AddSubjectPage;