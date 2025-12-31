import { Outlet } from "react-router-dom";
import { AuthProvider } from "./component/AuthContext";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";
function App() {
  return (
    <AuthProvider>
      <ToastContainer position="top-right" autoClose={2000} />

      <Outlet />
    </AuthProvider>
  );
}

export default App;
