import { Provider } from "react-redux";
import { store } from "./store";
import { AuthProvider } from "../features/auth/AuthContext";

function AppProviders({ children }) {
  return (
    <Provider store={store}>
      <AuthProvider>{children}</AuthProvider>
    </Provider>
  );
}

export default AppProviders;
