import { useCreateNewUser } from "@/api/UserApi";
import { useAuth0 } from "@auth0/auth0-react";
import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const AuthCallbackPage = () => {
  const navigate = useNavigate();
  const { user, isLoading, error } = useAuth0();
  const { createUser } = useCreateNewUser();

  const hasCreatedUser = useRef(false);

  useEffect(() => {
    console.log("AuthCallback - User state:", { user, isLoading, error });
    
    if (user?.sub && user?.email && !hasCreatedUser.current) {
      console.log("Creating user...");
      createUser({ auth0Id: user.sub, email: user.email });
      hasCreatedUser.current = true;
    }

    // Only navigate after user is loaded and processed
    if (!isLoading && user) {
      navigate("/");
    }
  }, [createUser, navigate, user, isLoading]);

  if (error) {
    console.error("Auth0 error:", error);
    return <div>Authentication Error: {error.message}</div>;
  }

  return <>Loading...</>;
};

export default AuthCallbackPage;
