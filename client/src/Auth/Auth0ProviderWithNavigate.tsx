import { AppState, Auth0Provider } from "@auth0/auth0-react";
import { useNavigate } from "react-router-dom";

type Props = {
  children: React.ReactNode;
};

const Auth0ProviderWithNavigate = ({ children }: Props) => {
  const navigate = useNavigate();  

  const domain = import.meta.env.VITE_AUTH0_DOMAIN;
  const clientId = import.meta.env.VITE_AUTH0_CLIENT_ID;
  const redirectUri = import.meta.env.VITE_AUTH0_CALLBACK_URL;
  const audience = import.meta.env.VITE_AUTH0_AUDIENCE;

  console.log("Auth0 Config:", {
    domain,
    clientId,
    redirectUri,
    audience
  });

  if (!domain || !clientId || !redirectUri || !audience) {
    console.error("Missing Auth0 environment variables:", {
      domain: !!domain,
      clientId: !!clientId,
      redirectUri: !!redirectUri,
      audience: !!audience
    });
    throw new Error("Unable to initialise auth!");
  }

  const onRedirectCallback = (appState? : AppState) => {
    console.log("Auth0 callback triggered", { appState });
    navigate(appState?.returnTo || "/auth-callback")
  }

  return (
    <Auth0Provider
      domain={domain}
      clientId={clientId}
      authorizationParams={{
        redirect_uri: redirectUri,
        audience: audience,
      }}
      onRedirectCallback={onRedirectCallback}
    >
      {children}
    </Auth0Provider>
  );
};

export default Auth0ProviderWithNavigate;
