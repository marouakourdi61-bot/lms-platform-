import { AuthProvider } from "../features/auth/AuthContext";

function AppProviders({ children }) {
  return <AuthProvider>{children}</AuthProvider>;
}

export default AppProviders;
