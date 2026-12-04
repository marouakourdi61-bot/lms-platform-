import { useSelector, useDispatch } from "react-redux";
import {
    selectUser,
    selectToken,
    selectAuthLoading,
    selectAuthError,
} from "../authSelectors";

import {
    loginUser,
    logout,
} from "../authSlice";

const useAuth = () => {
    const dispatch = useDispatch();

    const user = useSelector(selectUser);
    const token = useSelector(selectToken);
    const loading = useSelector(selectAuthLoading);
    const error = useSelector(selectAuthError);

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