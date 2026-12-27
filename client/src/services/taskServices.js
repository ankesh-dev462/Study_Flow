import  API from './api'

const getTasks=async()=>{
    try{
    let response=await API.get("/tasks");
    return response.data;
    }
    catch(error){
        console.error( "API Error:", error.message);
        throw error;
    }
}

const createTasks=async(data)=>{
    try{
    let response=await API.post("/tasks",data);
    return response.data;
    }
    catch(error){
        console.error( "API Error:", error.message);
        throw error;
    }
}

const updateTasks=async(id,data)=>{
    try{
    let response=await API.put(`/tasks/${id}`,data);
    return response.data;
    }
    catch(error){
        console.error( "API Error:", error.message);
        throw error;
    }
}

const deleteTasks=async(id)=>{
    try{
    let response=await API.delete(`/tasks/${id}`);
    return response.data;
    }
    catch(error){
        console.error( "API Error:", error.message);
        throw error;
    }
}

export {getTasks,createTasks, updateTasks, deleteTasks};