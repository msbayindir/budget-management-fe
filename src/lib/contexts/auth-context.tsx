"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import Cookies from "js-cookie";
import { authService } from "@/lib/services/auth";
import { User } from "@/lib/types";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (
    email: string,
    password: string,
    rememberMe?: boolean
  ) => Promise<void>;
  register: (email: string, password: string, name?: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in on mount
    const userData = Cookies.get("userData");
    const accessToken = Cookies.get("accessToken");

    if (userData && accessToken) {
      try {
        setUser(JSON.parse(userData));
      } catch (error) {
        console.error("Error parsing user data:", error);
        // Clear invalid cookies
        Cookies.remove("userData");
        Cookies.remove("accessToken");
      }
    }

    setIsLoading(false);

    // Listen for token refresh events
    const handleTokenRefresh = (event: CustomEvent) => {
      console.log('AuthContext: Token refreshed, updating user state');
      const { user } = event.detail;
      if (user) {
        // Remove the _refreshed timestamp before setting user
        const { _refreshed, ...cleanUser } = user;
        setUser(cleanUser);
      }
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('tokenRefreshed', handleTokenRefresh as EventListener);
      
      return () => {
        window.removeEventListener('tokenRefreshed', handleTokenRefresh as EventListener);
      };
    }
  }, []);

  const login = async (email: string, password: string, rememberMe = false) => {
    try {
      const response = await authService.login({ email, password });

      if (response.success) {
        const { user, accessToken } = response.data;

        // Set cookies with appropriate expiration
        const cookieOptions = rememberMe
          ? { expires: 30 } // 30 days if remember me is checked
          : undefined; // Session cookie if not

        console.log("Setting cookies with options:", cookieOptions);
        console.log("User data to save:", user);

        // Only save accessToken - refreshToken is set as HttpOnly cookie by backend
        Cookies.set("accessToken", accessToken, cookieOptions);

        try {
          const userDataString = JSON.stringify(user);
          console.log("User data string length:", userDataString.length);
          console.log("User data string:", userDataString);

          Cookies.set("userData", userDataString, cookieOptions);

          // Verify cookie was set
          const savedUserData = Cookies.get("userData");
          console.log("Saved userData cookie:", savedUserData);

          if (!savedUserData) {
            console.error("Failed to set userData cookie!");
          }
        } catch (error) {
          console.error("Error setting userData cookie:", error);
        }

        setUser(user);
        
        // Check if there's a saved URL to redirect to after login
        if (typeof window !== 'undefined') {
          const redirectUrl = sessionStorage.getItem('redirectAfterLogin');
          if (redirectUrl && redirectUrl !== '/login') {
            sessionStorage.removeItem('redirectAfterLogin');
            // Use setTimeout to ensure state is updated before redirect
            setTimeout(() => {
              window.location.href = redirectUrl;
            }, 100);
          }
        }
      } else {
        throw new Error(response.message);
      }
    } catch (error: any) {
      throw new Error(error.response?.data?.message || "Login failed");
    }
  };

  const register = async (email: string, password: string, name?: string) => {
    try {
      const response = await authService.register({ email, password, name });

      if (response.success) {
        const { user, accessToken } = response.data;

        // Only save accessToken - refreshToken is set as HttpOnly cookie by backend
        Cookies.set("accessToken", accessToken);
        Cookies.set("userData", JSON.stringify(user));

        setUser(user);
      } else {
        throw new Error(response.message);
      }
    } catch (error: any) {
      throw new Error(error.response?.data?.message || "Registration failed");
    }
  };

  const logout = () => {
    // Call logout service to clear HttpOnly refresh token cookie
    authService.logout().catch(console.error);

    // Clear frontend cookies
    Cookies.remove("accessToken");
    Cookies.remove("userData");

    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
