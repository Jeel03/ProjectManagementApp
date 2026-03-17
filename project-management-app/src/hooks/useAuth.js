// src/hooks/useAuth.js
import { useDispatch, useSelector } from "react-redux";
import { login, logout } from "../store/slices/authSlice";

export default function useAuth() {
  const dispatch = useDispatch();

  const { user, role, isAuthenticated } = useSelector((s) => s.auth);
  const allUsers = useSelector((s) => s.users.list);

  const signIn = (email) => {
    const found = allUsers.find((u) => u.email === email);

    dispatch(
      login({
        email,
        name: found?.name || "User",
        role: found?.role || "user",
      })
    );
  };

  const signOut = () => {
    dispatch(logout());
  };


  console.log("ALL USERS:", allUsers);


  return {
    user,
    role,
    isAuthenticated,
    signIn,
    signOut,
  };
}