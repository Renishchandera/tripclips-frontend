import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router";
import Logo from "../Logo";
import { useAppSelector, useAppDispatch } from "../hooks/redux";
import { loginUser, clearError } from "../../store/slices/authSlice";
import api from '../utils/axiosInstance';
export default function SignUp() {
  const [username, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [localError, setLocalError] = useState(null);
  
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  
  const { isLoading, error, isAuthenticated , isLoggingIn} = useAppSelector((state) => state.auth);
  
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

  const handleSignUp = async (e) => {
    e.preventDefault();
    setLocalError(null);

    if (password !== confirmPassword) {
      return setLocalError("Passwords do not match ❌");
    }

    // For now, we'll use the loginUser action since signup might return token directly
    // You can create a separate signupUser action in your authSlice if needed
    const API = import.meta.env.VITE_API_URL || "http://localhost:5000";
    
    try {
      const res = await api.post("/auth/register", {username, email, password});

      const data = await res.data;
      //Set Cookies
      localStorage.setItem("token", data.token);
      // if (!res.ok) throw new Error(data.message || "Sign up failed");

      // Dispatch login action with the received token
       dispatch(loginUser({ email, password }));

    } catch (err) {
      setLocalError(err.message);
    }
  };

  const displayError = localError || error;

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
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="John Doe"
                name="username"
                className="w-full px-4 py-2 rounded-lg border border-input bg-background/70 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-1">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
                name="email"
                className="w-full px-4 py-2 rounded-lg border border-input bg-background/70 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-1">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="********"
                name="password"
                className="w-full px-4 py-2 rounded-lg border border-input bg-background/70 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition"
              />
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-1">
                Confirm Password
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
              disabled={isLoggingIn}
              className="w-full py-2 rounded-lg bg-primary text-primary-foreground font-semibold shadow-md hover:shadow-lg hover:scale-[1.02] transition disabled:opacity-50"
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