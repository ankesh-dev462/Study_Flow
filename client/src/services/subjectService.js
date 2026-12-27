import API from "./api";

const getSubjects=async()=>{
try{
  let response=await API.get("/subjects");
  return response.data;
}
catch(error){
console.error("API Error:", error.message);
        throw error;
}
}

const createSubject=async(data)=>{
try{
  const response=await API.post("/subjects",data);
  return response.data;
}
catch(error){
  console.error("API Error:", error.message);
        throw error;

}

}
const updateSubject=async(id,data)=>{
  try{
    let response=await API.put(`/subjects/${id}`, data);
    return response.data;
  }
  catch(error){
    console.error("API Error:", error.message);
        throw error;
  }
}

const deleteSubject=async(id)=>{
  try{
    let response=await API.delete(`/subjects/${id}`);
    return response.data;
  }
  catch(error){
    console.error("API Error:", error.message);
        throw error;
  }
}

export {getSubjects, createSubject, updateSubject, deleteSubject}