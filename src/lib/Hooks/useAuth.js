import { useState } from "react";
import { profileData } from "../../data/profile";
import { useNavigate } from "react-router";
import { toast } from "sonner";

const useAuth = () => {
  const { email: userEmail, password: userPassword, username } = profileData;
  const [hasAccess, setHasAccess] = useState(false);
  //   const navigate = useNavigate();

  const loginUserHandler = (email, password) => {
    if (userEmail === email && userPassword === password) {
      localStorage.setItem(
        "token",
        `TheTokenIs${userEmail}${username}andUserHasAccess`,
      );

      return true;
    } else {
      //   localStorage.removeItem("token");

      return false;
    }
  };
  const checkUser = (email, password) => {
    const userRes = loginUserHandler(email, password);

    setHasAccess(userRes);

    if (userRes) {
      toast.success("login is successfully");
    } else {
      toast.error("login Failed");
    }

    return userRes;
  };
  const userIsLogin = () => {
    const token = localStorage.getItem("token");
    return token;
  };

  return { checkUser, hasAccess, userIsLogin };
};

export default useAuth;
