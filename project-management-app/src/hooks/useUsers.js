// src/hooks/useUsers.js
import { useDispatch, useSelector } from "react-redux";
import { inviteUser, removeUser } from "../store/slices/usersSlice";
import useNotifications from "./useNotifications";

export default function useUsers() {
  const dispatch = useDispatch();
  const notify = useNotifications();
  const users = useSelector((s) => s.users.list);

  const invite = (email, role = "user") => {
    dispatch(inviteUser({ email, role }));
    notify.success("User invited");
  };

  const remove = (id) => {
    dispatch(removeUser(id));
    notify.error("User removed");
  };

  return { users, invite, remove };
}
