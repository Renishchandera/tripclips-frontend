import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router";
import Logo from "../Logo";
import { useAppSelector, useAppDispatch } from "../hooks/redux";
import { loginUser, clearError } from "../../store/slices/authSlice";
import api from '../utils/axiosInstance';

export default function SignUp() {
  const [username, setName] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [localError, setLocalError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({
    username: "",
    displayName: "",
    email: "",
    password: ""
  });
  
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  
  const { isLoading, error, isAuthenticated, isLoggingIn } = useAppSelector((state) => state.auth);
  
  const from = location.state?.from?.pathname || "/";

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  // Clear errors when component unmounts
  useEffect(() => {
    return () => {
      dispatch(clearError());
    };
  }, [dispatch]);

  // Validation functions
  const validateUsername = (value) => {
    if (value.length < 3) return "Username must be at least 3 characters";
    if (value.length > 20) return "Username cannot exceed 20 characters";
    if (!/^[a-zA-Z0-9]([a-zA-Z0-9_-]{1,18}[a-zA-Z0-9])?$/.test(value)) {
      return "Username can only contain letters, numbers, underscores and hyphens, and must start and end with alphanumeric characters";
    }
    return "";
  };

  const validateDisplayName = (value) => {
    if (value.length < 2) return "Display name must be at least 2 characters";
    if (value.length > 30) return "Display name cannot exceed 30 characters";
    if (!/^[a-zA-Z0-9]([a-zA-Z0-9 _-]{0,28}[a-zA-Z0-9])?$/.test(value)) {
      return "Display name can only contain letters, numbers, spaces, underscores and hyphens, and must start and end with alphanumeric characters";
    }
    return "";
  };

  const validateEmail = (value) => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return "Please enter a valid email address";
    }
    return "";
  };

  const validatePassword = (value) => {
    if (value.length < 6) return "Password must be at least 6 characters";
    return "";
  };

  // Real-time validation
  const handleUsernameChange = (value) => {
    setName(value);
    setFieldErrors(prev => ({
      ...prev,
      username: validateUsername(value)
    }));
  };

  const handleDisplayNameChange = (value) => {
    setDisplayName(value);
    setFieldErrors(prev => ({
      ...prev,
      displayName: validateDisplayName(value)
    }));
  };

  const handleEmailChange = (value) => {
    setEmail(value);
    setFieldErrors(prev => ({
      ...prev,
      email: validateEmail(value)
    }));
  };

  const handlePasswordChange = (value) => {
    setPassword(value);
    setFieldErrors(prev => ({
      ...prev,
      password: validatePassword(value)
    }));
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setLocalError(null);

    // Validate all fields
    const usernameError = validateUsername(username);
    const displayNameError = validateDisplayName(displayName);
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);

    if (usernameError || displayNameError || emailError || passwordError) {
      setFieldErrors({
        username: usernameError,
        displayName: displayNameError,
        email: emailError,
        password: passwordError
      });
      return;
    }

    if (password !== confirmPassword) {
      return setLocalError("Passwords do not match ❌");
    }

    try {
      const res = await api.post("/auth/register", {
        username, 
        email, 
        password, 
        displayName
      });

      const data = await res.data;
      
      // Set token in localStorage
      localStorage.setItem("token", data.token);
      
      // Dispatch login action
      dispatch(loginUser({ email, password }));

    } catch (err) {
      setLocalError(err.response?.data?.error || err.message);
    }
  };

  const displayError = localError || error;
  const hasFieldErrors = Object.values(fieldErrors).some(error => error !== "");
  const isFormValid = username && displayName && email && password && confirmPassword && !hasFieldErrors;

  return (
    <div className="flex min-h-screen bg-background">
      {/* Left Side (Image / Storytelling) */}
      <div className="hidden lg:flex w-1/2 relative items-center justify-center overflow-hidden">
        <img
          src="src/assets/images/Background/women-solo-travel.jpg"
          alt="Travel Signup Background"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 dark:bg-black/50"></div>
        <div className="relative z-10 text-center text-white px-8">
          <h1 className="text-4xl font-extrabold drop-shadow-lg">
            Start Your Journey 🌍
          </h1>
          <p className="mt-4 text-lg opacity-90">
            Create an account and begin sharing your travel stories with the world.
          </p>
        </div>
        <span className="text-white opacity-50 absolute bottom-0 z-10 px-8">
          <a href="https://www.pexels.com/photo/woman-wearing-blue-dress-with-umbrella-during-sunset-2070485/" target="_blank">
            Photo by Atlantic Ambience
          </a>
        </span>
      </div>

      {/* Right Side (Form) */}
      <div className="flex w-full lg:w-1/2 items-center justify-center p-8 bg-card dark:bg-card/95">
        <div className="w-full max-w-md animate-fadeIn">
          {/* Logo */}
          <div className="text-center mb-8">
            <Logo size="lg" className="justify-center" />
          </div>

          <h2 className="text-3xl font-bold text-center text-primary mb-2">
            Create Your Account
          </h2>
          <p className="text-center text-muted-foreground mb-6">
            Join TripClips and be part of a community of explorers
          </p>

          {displayError && (
            <p className="text-red-500 text-sm text-center mb-4 animate-shake">
              {displayError}
            </p>
          )}

          <form onSubmit={handleSignUp} className="space-y-5">
            {/* Username */}
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-1">
                Username *
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => handleUsernameChange(e.target.value)}
                required
                placeholder="john_doe_1207"
                name="username"
                className={`w-full px-4 py-2 rounded-lg border bg-background/70 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition ${
                  fieldErrors.username ? 'border-red-500' : 'border-input'
                }`}
              />
              {fieldErrors.username && (
                <p className="text-red-500 text-xs mt-1">{fieldErrors.username}</p>
              )}
              <p className="text-xs text-muted-foreground mt-1">
                3-20 characters, letters, numbers, _ and - only
              </p>
            </div>

            {/* Display Name */}
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-1">
                Display Name (Channel Name) *
              </label>
              <input
                type="text"
                value={displayName}
                onChange={(e) => handleDisplayNameChange(e.target.value)}
                required
                placeholder="John Doe"
                name="displayName"
                className={`w-full px-4 py-2 rounded-lg border bg-background/70 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition ${
                  fieldErrors.displayName ? 'border-red-500' : 'border-input'
                }`}
              />
              {fieldErrors.displayName && (
                <p className="text-red-500 text-xs mt-1">{fieldErrors.displayName}</p>
              )}
              <p className="text-xs text-muted-foreground mt-1">
                2-30 characters, can include spaces
              </p>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-1">
                Email *
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => handleEmailChange(e.target.value)}
                required
                placeholder="you@example.com"
                name="email"
                className={`w-full px-4 py-2 rounded-lg border bg-background/70 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition ${
                  fieldErrors.email ? 'border-red-500' : 'border-input'
                }`}
              />
              {fieldErrors.email && (
                <p className="text-red-500 text-xs mt-1">{fieldErrors.email}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-1">
                Password *
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => handlePasswordChange(e.target.value)}
                required
                placeholder="********"
                name="password"
                className={`w-full px-4 py-2 rounded-lg border bg-background/70 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition ${
                  fieldErrors.password ? 'border-red-500' : 'border-input'
                }`}
              />
              {fieldErrors.password && (
                <p className="text-red-500 text-xs mt-1">{fieldErrors.password}</p>
              )}
              <p className="text-xs text-muted-foreground mt-1">
                At least 6 characters
              </p>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-1">
                Confirm Password *
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                placeholder="********"
                className="w-full px-4 py-2 rounded-lg border border-input bg-background/70 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoggingIn || !isFormValid}
              className="w-full py-2 rounded-lg bg-primary text-primary-foreground font-semibold shadow-md hover:shadow-lg hover:scale-[1.02] transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoggingIn ? "Signing up..." : "Sign Up"}
            </button>
          </form>

          {/* Extra links */}
          <p className="text-sm text-muted-foreground mt-6 text-center">
            Already have an account?{" "}
            <a
              href="/login"
              className="text-link-blue font-medium hover:underline hover:text-primary"
            >
              Log in
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}