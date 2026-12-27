import { updateTasks, getTasks} from "../services/taskServices";
import { getSubjects } from "../services/subjectService";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
function EditTaskPage() {
    const navigate=useNavigate();
    const {id}=useParams();
    const [subjects, setSubjects]=useState([]);
    const [loading, setLoading]=useState(true);
    const [saving, setSaving]=useState(false);
    const [error, setError]=useState("");

    const [formData, setFormData]=useState({
        task_name:"",
        description:"",
        subject_id:"",
        due_date:"", 
        priority:"Medium",
        status:"pending"
    });

    //Fetch task and subject details
    useEffect(()=>{
        const fetchData=async()=>{
            try{
                const [taskResponse, subjectResponse]=await Promise.all([
                    getTasks(),
                    getSubjects()
                ])

                const selectedTask=taskResponse.tasks.find(
                    (task)=> Number(task.task_id)===Number(id)
                );

                if (!selectedTask){
                    setError("Task not found");
                    return;
                }
                setSubjects(subjectResponse.subjects||[]);

                setFormData({
                    task_name:selectedTask.task_name||"",
                    description:selectedTask.description||"",
                    subject_id:String(selectedTask.subject_id||""),
                        due_date:selectedTask.due_date ? String(selectedTask.due_date).slice(0,10):"",
                        priority:selectedTask.priority,
                        status:selectedTask.status||"pending"
                    
                })
            }
            catch(error){
                console.error("Fetch Task Error:", error);
                setError("Unable to load task details.");

            } finally{
                setLoading(false);
            }
        }
        fetchData();
    },[id]);
    //Handle input changes
    const handleChange=(e)=>{
        const {name, value}=e.target;

        setFormData((previousData)=>({
            ...previousData,
            [name]:value
        }))
    };
    //Update task
    const handleSubmit=async(e)=>{
        e.preventDefault();
        try{
            setSaving(true);
            setError("");

            await updateTasks(id, {
                ...formData,
                subject_id:Number(formData.subject_id)
            });

            alert("Task updated successfully!")
            navigate("/tasks");
        }
        catch(error){
            console.error("Update Task Error:", error);
            setError(
                error.response?.data?.message||"Unable to update task."
            );
        } finally{
            setSaving(false);
        }
    };

    if(loading){
        return <p className="text-center mt-4">Loading task details...</p>
    }
    return (
        <div className="container-fluid">
            <div className="mb-4">
                <h3 className="fw-bold">Edit Task</h3>
                <p className="text-muted">
                    Update your task information.
                </p>
            </div>
            <div className="card border-0 shadow-sm">
                <div className="card-body p-4">
                    {error && (
                        <div className="alert alert-danger">
                            {error}
                        </div>
                    )}
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label fw-semibold">Task Name</label>
                            <input type="text" name="task_name" className="form-control" value={formData.task_name} onChange={handleChange} required/>
                        </div>

                        <div className="mb-3">
                            <label className="form-label fw-semibold">
                                Description
                            </label>
                            <textarea name="description" className="form-control" rows="3" value={formData.description} onChange={handleChange}/>
                        </div>

                        <div className="mb-3">
                            <label className="form-label fw-semibold">
                                Select Subject
                            </label>
                            <select name="subject_id" className="form-select" value={formData.subject_id} onChange={handleChange} required>
                                <option value="">Choose Subject</option>

                                {subjects.map((subject)=>(
                                    <option key={subject.subject_id} value={subject.subject_id}>
                                        {subject.subject_name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="row">
                            <div className="col-md-6 mb-3">
                                <label className="form-label fw-semibold">Due Date</label>
                                <input type="date" name="due_date" className="form-control" value={formData.due_date} onChange={handleChange} required/>
                            </div>
                        <div className="col-md-6 mb-3">
                            <label className="form-label fw-semibold">
                                Priority
                            </label>

                            <select name="priority" className="form-select" value={formData.priority} onChange={handleChange}>
                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>
                            </select>
                        </div>
                        </div>

                        <div className="mb-4">
                            <label className="form-label fw-semibold">
                                Task Status
                            </label>

                            <select name="status" className="form-select" value={formData.status} onChange={handleChange}>
                                <option value="pending">Pending</option>
                                <option value="in_progress">In Progress</option>
                                <option value="completed">Completed</option>
                            </select>
                        </div>
                        <div className="d-flex justify-content-end gap-2">
                            <button type="button" className="btn btn-outline-secondary" onClick={()=>navigate("/tasks")}>Cancel</button>

                            <button type="submit" className="btn btn-primary" disabled={saving}>{saving?"Updating...":"Update Task"}</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default EditTaskPage;