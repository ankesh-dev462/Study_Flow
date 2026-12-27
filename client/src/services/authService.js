
import API from "./api";

const registerUser=async(userData)=>{
    try{
        const response=await API.post("/auth/register", userData);
    return response.data;
    }
        catch(error){
        console.error("API Error:", error.message);
        throw error;
    }
}

const loginUser=async(userData)=>{
    try{
        const response=await API.post("/auth/login", userData);
        return response.data;
    }
        catch(error){
        console.error("API Error:", error.message);
        throw error;
    }
}

const logoutUser=async()=>{
    try{
        const response=await API.post("/auth/logout");
    return response.data;
    }
          catch(error){
        console.error("API Error:", error.message);
        throw error;
    }
};

const getMe = async () => {
  const response = await API.get("/auth/me");
  return response.data;
};

const googleLoginUser=async(credential)=>{
    const response=await API.post("/auth/google", {credential})
    return response.data;
}
const authService={
    registerUser, loginUser,getMe, logoutUser, googleLoginUser
};

export default authService;
