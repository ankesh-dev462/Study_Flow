import API from "./api";

const checkBackend=async()=>{
    try{
        const response=await API.get(`/health`);
        
    return response.data;
    }
    catch(error){
        console.error("API Error:", error.message);
        throw error;
    }
}
export default checkBackend;