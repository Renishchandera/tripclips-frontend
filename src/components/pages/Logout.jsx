import { useEffect } from "react";
import { useNavigate } from "react-router";
import { useAppDispatch } from "../hooks/redux";
import { logoutUser } from "../../store/slices/authSlice";

export default function Logout() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const performLogout = async () => {
      await dispatch(logoutUser());
      navigate("/login");
    };

    performLogout();
  }, [dispatch, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-foreground mb-4">Logging out...</h2>
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
      </div>
    </div>
  );
}