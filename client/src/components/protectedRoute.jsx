import { Outlet, Navigate } from "react-router-dom";

import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const ProtectedRoute=()=>{
    const {isAuthenticated, loading}=useContext(AuthContext);
    //wait until authenticated ckeck completes
    if(loading){
        return <h3>Checking authentication...</h3>
    }
    //redirect unauthenticated users to login
    if(!isAuthenticated){
        return <Navigate to="/login" replace/>
    }
    //Allow authenticated users
    return<Outlet/>
}

export default ProtectedRoute;