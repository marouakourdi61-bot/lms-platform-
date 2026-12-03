import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import {
  loginUser,
  restoreSession,
  logout,
} from "../authSlice";

const useAuth = () => {
  const dispatch = useDispatch();

  const { user, token, loading, error } = useSelector(
    (state) => state.auth
  );

  useEffect(() => {
    dispatch(restoreSession());
  }, [dispatch]);

  
  const handleLogin = (data) => {
    return dispatch(loginUser(data)).unwrap();
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    dispatch(logout());
  };

  return {
    user,
    token,
    loading,
    error,
    handleLogin,
    logout: handleLogout,
  };
};

export default useAuth;
export { useAuth };
