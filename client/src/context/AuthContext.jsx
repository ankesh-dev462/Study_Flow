
import {
  createContext,
  useState,
  useEffect
} from "react";

import authService from "../services/authService";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // Check whether user is already logged in
  useEffect(() => {

    const checkAuth = async () => {
      try {
        const response = await authService.getMe();

        if (response.success) {
          setUser(response.user);
          setIsAuthenticated(true);
        }

      } catch (error) {
        setUser(null);
        setIsAuthenticated(false);

      } finally {
        setLoading(false);
      }
    };

    checkAuth();

  }, []);


  // Register new user
  const register = async (userData) => {

    const response = await authService.registerUser(userData);

    if (response.success) {
      setUser(response.user);
      setIsAuthenticated(true);
    }

    return response;
  };


  // Login existing user
  const login = async (userData) => {

    const response = await authService.loginUser(userData);

    if (response.success) {
      setUser(response.user);
      setIsAuthenticated(true);
    }

    return response;
  };


  // Logout user
  const logout = async () => {

    const response = await authService.logoutUser();

    if (response.success) {
      setUser(null);
      setIsAuthenticated(false);
    }

    return response;
  };

  const googleLogin=async(credential)=>{
    const response=await  authService.googleLoginUser(credential);
    if(response.success){
      setUser(response.user);
      setIsAuthenticated(true);
    }
    return response;
  }


  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        loading,
        register,
        login,
        logout,
        googleLogin
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
