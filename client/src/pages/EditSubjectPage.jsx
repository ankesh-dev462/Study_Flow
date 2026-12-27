import { useState } from "react";
import { updateSubject} from "../services/subjectService";
import { useLocation, useParams,useNavigate} from "react-router-dom";

function EditSubjectPage() {
  const {id}=useParams();
  const location=useLocation();
  const navigate=useNavigate();
  const subject=location.state?.subject;
  const [formData, setFormData]=useState({
    subject_name:subject?.subject_name||"",
    description:subject?.description||""
  })
  const [loading, setLoading]=useState(false);
  let handleFormSubmit= async(event)=>{
    event.preventDefault();
    if(!formData.subject_name.trim()){
        alert("Please enter subject name");
        return;
    }
    try{
        setLoading(true);
        const response=await updateSubject(id, formData);
        alert(response.message||"Subject updated successfully!");
        navigate("/subjects");
    }
    catch(error){
        console.error("Subject update error:", error);
        alert("Failed to update subject");

    }finally{
        setLoading(false);
    }
  };
  if(subject){
    return(
        <div className="container mt-5">
            <h3 className="mb-4">Edit Subject</h3>

            <form onSubmit={handleFormSubmit}>
                <div className="mb-3">
                    <label htmlFor="subjectName" className="form-label">Subject Name</label>
                    <input type="text" className="form-control" id="subjectName" value={formData.subject_name} onChange={(event)=>setFormData({...formData, subject_name:event.target.value})}/>
                    <label htmlFor="description" className="form-label mt-4">
                        Enter Subject Description
                    </label>
                    <textarea className="form-control mb-3" id="description" value={formData.description} onChange={(event)=> setFormData({...formData, description:event.target.value})}/>
                        <button type="submit" className="btn btn-primary" disabled={loading}>{loading? "Updating...":"Update subject"}</button>
                </div>
            </form>
        </div>
    )
}
}
export default EditSubjectPage;