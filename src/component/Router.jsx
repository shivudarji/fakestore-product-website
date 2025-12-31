// src/router.tsx

// import ProtectedRoute from "./components/ProtectedRoute"
import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import ProtectedRoute from "./ProtectedRouter";
import Login from "./Login";
import Dashboard from "./Dashboard";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />, // ✅ valid here
    children: [
      { path: "", element: <Login /> },
      { path: "dashboard", element: <Dashboard /> },
        // { path: "logout", element: < /> },
    
      //   {
      //   path: "app",
      //   element: (
      //     <ProtectedRoute>
      //     </ProtectedRoute>
      //   ),
      //   children: [
      //     { path: "dashboard", element: <Dashboard /> },
      //     { path: "profile", element: <Profile /> },
      //     { path: "settings", element: <Settings /> },
      //   ],
      // },
    ],
  },
]);
