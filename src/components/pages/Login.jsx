import { Eye, EyeOff } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router";
import Logo from "../Logo";
import { useAppSelector, useAppDispatch } from "../hooks/redux";
import { loginUser, clearError } from "../../store/slices/authSlice";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  
  const { isLoading, error, isAuthenticated, isLogginIn } = useAppSelector((state) => state.auth);
  console.log(isLogginIn, isLoading,error, isAuthenticated);
  const from = location.state?.from?.pathname || "/";

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  // Clear errors when component unmounts or when fields change
  useEffect(() => {
    return () => {
      dispatch(clearError());
    };
  }, [dispatch]);

  const handleLogin = async (e) => {
    e.preventDefault();
    dispatch(loginUser({ email, password }));
  };

  return (
    <div className="flex min-h-screen bg-background">
      {/* Left Side (Image / Video Background) */}
      <div className="hidden lg:flex w-1/2 flex-col relative items-center justify-center overflow-hidden">
        <img
          src="src/assets/images/Background/paragliding.jpg"
          alt="Travel Background"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 dark:bg-black/50"></div>
        <div className="relative z-10 text-center text-white px-8">
          <h1 className="text-4xl font-extrabold drop-shadow-lg">
            Share Your Travel Stories ✈️
          </h1>
          <p className="mt-4 text-lg opacity-90">
            Join TripClips and explore the world through travel vlogs & clips.
          </p>
        </div>
        <span className="text-white opacity-50 absolute bottom-0 z-10 px-8">
          <a href="https://www.pexels.com/photo/man-on-parachute-over-blue-sea-2127789/" target="_blank">
            Photo by Gül Işık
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
            Welcome Back
          </h2>
          <p className="text-center text-muted-foreground mb-6">
            Log in to continue your journey
          </p>

          {error && (
            <p className="text-red-500 text-sm text-center mb-4 animate-shake">
              {error}
            </p>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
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
                className="w-full px-4 py-2 rounded-lg border border-input bg-background/70 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition"
              />
            </div>

            {/* Password */}
            <div>
               <label className="block text-sm font-medium text-muted-foreground mb-1">
                Password
              </label>
              <div className="flex items-center rounded-lg border border-input bg-background/70 pr-2 focus-within:ring-2 focus-within:ring-primary">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="********"
                  className="px-4 py-2 w-full rounded-lg bg-transparent text-foreground focus:outline-none"
                />
                {showPassword ? (
                  <Eye
                    size={22}
                    className="cursor-pointer text-muted-foreground hover:text-primary transition"
                    onClick={() => setShowPassword(false)}
                  />
                ) : (
                  <EyeOff
                    size={22}
                    className="cursor-pointer text-muted-foreground hover:text-primary transition"
                    onClick={() => setShowPassword(true)}
                  />
                )}
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLogginIn}
              className="w-full py-2 rounded-lg bg-primary text-primary-foreground font-semibold shadow-md hover:shadow-lg hover:scale-[1.02] transition disabled:opacity-50"
            >
              {isLogginIn ? "Logging in..." : "Login"}
            </button>
          </form>

          {/* Extra links */}
          <p className="text-sm text-muted-foreground mt-6 text-center">
            Don't have an account?{" "}
            <a
              href="/register"
              className="text-link-blue font-medium hover:underline hover:text-primary"
            >
              Sign up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}