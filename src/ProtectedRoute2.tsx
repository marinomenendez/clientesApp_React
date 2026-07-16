import React, { useEffect, useState } from "react";
import { Redirect, Route } from "react-router-dom";
import { AuthService } from "./services/AuthService";


interface ProtectedRoute2 {
  component: React.ComponentType<any>;
  path: string;
  exact?: boolean;
}
    export default function ProtectedRoute2({ component: Component,  ...rest}: ProtectedRoute2) {
    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
  
    useEffect(() => {
        console.log("ProtectedRoute2 : useEffect");
        const checkAuth = async () => {
        const logged = await AuthService.isAuthenticated();
        console.log("ProtectedRoute2 : checkAuth : logged : ", logged);
        setIsAuthenticated(logged);
        setLoading(false);
        };
        checkAuth();
    }, []);
    return (
        <Route
        {...rest}
        render={(props) => {
            if (loading) {
            return <div>Cargando...</div>;
            }
            return isAuthenticated ? (
            <Component {...props} />
            ) : (
            <Redirect to="/login" />
            );
        }}
        />
    );
}
