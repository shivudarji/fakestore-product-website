import React, { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { Form, Button, Row, Col } from "react-bootstrap";
import "../styles/Login.scss";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { 
  FaUser, 
  FaLock, 
  FaSignInAlt, 
  FaEye, 
  FaEyeSlash 
} from "react-icons/fa";
import { AuthContext, useAuth } from "./AuthContext";

// Define form data interface
// interface LoginForm {
//   username: string;
//   password: string;
// }

function Login() {
    // const {  setIsLoggedIn } = useAuth();
      const { login } = useAuth(); 
    
//   const auth = useContext(AuthContext);
  
// const {  setIsLoggedIn } = auth;

  const navigate = useNavigate();
  
   
  // const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const validationSchema = Yup.object().shape({
    username: Yup.string()
      .required("Username is required")
      .min(3, "Username must be at least 3 characters"),
    password: Yup.string()
      .required("Password is required")
      .min(6, "Password must be at least 6 characters"),
  });

  const {
    register,
    handleSubmit,
    setValue,
    clearErrors,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    const { username, password } = data;

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (username === "user" && password === "password") {
      // setIsLoggedIn(true);
         login();
    
      toast.success("Login Successful 🎉");
       localStorage.setItem("userAuth", "true");
      navigate("/dashboard");
    } else {
      setValue("password", "");
      clearErrors("password");
      toast.error("Invalid credentials. Try user / password");
    }
    setIsLoading(false);
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="login-container">
      <div className="login-wrapper">
        <div className="login-card">
          {/* Header Section - Simplified */}
          <div className="login-header text-center mb-4">
            <h2 className="login-title">Welcome Back</h2>
            <p className="login-subtitle">Sign in to your account to continue</p>
          </div>

          <Form onSubmit={handleSubmit(onSubmit)} noValidate>
            {/* Username Field */}
            <Form.Group className="form-group mb-4">
              <Form.Label className="form-label">
                <FaUser className="input-icon" />
                Username
                <span className="text-danger">*</span>
              </Form.Label>
              <div className="input-wrapper">
                <Form.Control
                  type="text"
                  {...register("username")}
                  isInvalid={!!errors.username}
                  className="login-input"
                  placeholder="Enter your username"
                />
                <Form.Control.Feedback type="invalid" className="invalid-feedback">
                  {errors.username?.message}
                </Form.Control.Feedback>
              </div>
            </Form.Group>

            {/* Password Field */}
            <Form.Group className="form-group mb-4">
              <Form.Label className="form-label">
                <FaLock className="input-icon" />
                Password
                <span className="text-danger">*</span>
              </Form.Label>
              <div className="input-wrapper password-input-wrapper">
                <Form.Control
                  type={showPassword ? "text" : "password"}
                  {...register("password")}
                  isInvalid={!!errors.password}
                  className="login-input"
                  placeholder="Enter your password"
                />
                <Button
                  type="button"
                  variant="link"
                  className="password-toggle-btn"
                  onClick={togglePasswordVisibility}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </Button>
                <Form.Control.Feedback type="invalid" className="invalid-feedback">
                  {errors.password?.message}
                </Form.Control.Feedback>
              </div>
            </Form.Group>

            {/* Submit Button */}
            <Button 
              type="submit" 
              className={`w-100 login-btn ${isLoading ? 'login-btn-loading' : ''}`}
              disabled={isLoading}
            >
              {isLoading ? (
                <span>Signing In...</span>
              ) : (
                <>
                  <FaSignInAlt className="btn-icon" />
                  Sign In
                </>
              )}
            </Button>

            {/* Demo Credentials */}
            
          </Form>
        </div>
      </div>
    </div>
  );
}

export default Login;