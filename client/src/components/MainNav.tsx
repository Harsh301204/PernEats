import { useAuth0 } from "@auth0/auth0-react";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";
import UsernameMenu from "./UsernameMenu";

const MainNav = () => {
  const { loginWithRedirect, isAuthenticated, user, isLoading, error } = useAuth0();

console.log("Auth State:", { isAuthenticated, isLoading, user, error });

  return (
    <span className="flex space-x-2 items-center">
      {isAuthenticated ? (
        <>
          <Link to="/order-status" className="font-bold hover:text-orange-500">
            Order Status
          </Link>
          <UsernameMenu />
        </>
      ) : (
        <Button
          variant="ghost"
          className="font-bold text-xl hover:text-orange-500 hover:bg-white"
          onClick={async () => {
            try {
              console.log("Redirecting to Auth0 login...");
              await loginWithRedirect({
                appState: {
                  returnTo: window.location.pathname,
                },
              });
            } catch (error) {
              console.error("Login error:", error);
            }
          }}
        >
          Log In
        </Button>
      )}
    </span>
  );
};

export default MainNav;