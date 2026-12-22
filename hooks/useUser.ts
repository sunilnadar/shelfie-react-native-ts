import { useContext } from "react";
import { UserContext } from "../contexts/UserContext";

/** Returns the auth context and throws when used outside UserProvider. */
const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
};

export default useUser;