import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { login as loginApi, getCurrentUser } from "../services/authApi";
import { toast } from "react-toastify";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const login = async (credentials) => {
    try {
      const response = await loginApi(credentials);

      const { token, user } = response.data.data;

      localStorage.setItem("token", token);

      setUser(user);

      toast.success("Login Successful");

      return true;
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Invalid Email or Password"
      );
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);

    toast.info("Logged Out");
  };

  const loadUser = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const response = await getCurrentUser();
      setUser(response.data.data);
    } catch (error) {
      localStorage.removeItem("token");
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
        loadUser,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// ✅ Export the hook
export const useAuth = () => useContext(AuthContext);