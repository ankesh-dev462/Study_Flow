import API from "./api";

const progressData=async()=>{
    try{
        const response=await API.get("/progress");
        return response.data;
    }
    catch(error){
console.error("API Error:", error.message);
        throw error;
}
}

export default progressData;