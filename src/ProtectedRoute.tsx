
import { Redirect, Route } from "react-router-dom";
import { AuthService } from "./services/AuthService";


export default function ProtectedRoute({ component: Component, ...rest }: any) {
  return (
    <Route
      {...rest}
      render={async (props) => {
        //const session = localStorage.getItem("supabase.auth.token");
        const session = await AuthService.isAuthenticated();
        return session ? <Component {...props} /> : <Redirect to="/login" />;
      }}
    />
  );
}
