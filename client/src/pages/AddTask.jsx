import { createTasks } from "../services/taskServices";
import { getSubjects } from "../services/subjectService";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
function AddTask() {
    const navigate=useNavigate();
    const [subjects, setSubjects]=useState([]);
    const [loading, setLoading]=useState(false);
    const [error, setError]=useState("");
    const [formData, setFormData]=useState({
        task_name:"",
        description:"",
        subject_id:"", 
        due_date:"",
        priority:"Medium",
        status:"pending",
    });

    //Fetch subjects
    useEffect(()=>{
        const fetchSubjects=async()=>{
            try{
                const response=await getSubjects();
                await setSubjects(response.subjects||[]);
            }
            catch(error){
                console.error("Fetch Subjects Error", Error);
                setError("Unable to load subjects.");
            }
        }
        fetchSubjects();
    }, []);
    //Handle input changes
    const handleChange=(e)=>{
        const {name, value}=e.target;

        setFormData((previousData)=>({
            ...previousData,
            [name]:value,
        }));
    };

    //Submit task 
    const handleSubmit=async(e)=>{
        e.preventDefault();

        try{
            setLoading(true);
            setError("");

            await createTasks({
                ...formData,
                subject_id:Number(formData.subject_id), 
                })
                alert("Task created successfully!");
                navigate("/tasks");
        }catch(error){
            console.error("Create Task Error:",error);
            setError(
                error.response?.data?.message||"Unable to create task."
            )
        } finally{
            setLoading(false);
        }
    }

    return (
        <>
        <div className="container-fluid">
            {/* page heading */}
            <div className="mb-4">
                <h3 className="fw-bold">Add New Task</h3>
                <p className="text-muted">
                    Create and organize your study tasks.
                </p>
            </div>
            {/* Form Card  */}
            <div className="card border-0 shadow-sm">
                <div className="card-body p-4">
                    {error && (
                        <div className="alert alert-danger">
                            {error}
                        </div>
                    )}
                    <form onSubmit={handleSubmit}>
                        {/* Task Name */}
                        <div className="mb-3">
                            <label className="form-label fw-semibold">
                                Task Name
                            </label>
                            <input type="text" name="task_name" className="form-control" placeholder="Enter task name" value={formData.task_name} onChange={handleChange} required maxLength={150}/>
                        </div>

                        {/* Description */}
                        <div className="mb-3">
                            <label className="form-label fw-semibold">
                                Description
                            </label>

                            <textarea name="description" className="form-control" rows="3" placeholder="Enter task description" value={formData.description} onChange={handleChange}/>
                        </div>
                        {/* Subject */}
                        <div className="mb-3">
                            <label className="form-label fw-semibold">
                                Select Subject
                            </label>

                            <select name="subject_id" className="form-select" value={formData.subject_id} onChange={handleChange} required>
                                <option value="">Choose Subject</option>
                                {subjects.map((subject)=>(
                                    <option key={subject.subject_id}
                                    value={subject.subject_id}>
                                        {subject.subject_name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="row">
                            <div className="col-md-6 mb-3">
                                <label className="form-label fw-semibold">
                                    Due Date
                                </label>
                                <input type="date" name="due_date" className="form-control" value={formData.due_date} onChange={handleChange} required/>
                            </div>
                            {/* Priority */}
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
                        {/* Status */}
                        <div className="mb-4">
                            <label className="form-label fw-semibold me-3">
                                Task Status
                            </label>
                            <select name="status" className="from-select" value={formData.status} onChange={handleChange}>
                                <option value="pending">Pending</option>
                                <option value="in_progress">In Progress</option>
                                <option value="completed">Completed</option>
                            </select>
                        </div>
                        {/* Buttons */}
                        <div className="d-flex gap-2 justify-content-end">
                            <button type="button" className="btn btn-outline-secondary" onClick={()=>navigate("/tasks")}>Cancel</button>
                            <button type="submit" className="btn btn-primary" disabled={loading}>{loading? "Creating...":"create Task"}</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
        </>
    );
}
export default AddTask;