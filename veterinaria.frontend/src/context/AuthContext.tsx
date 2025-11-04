import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

interface AuthContextType {
  isLogged: boolean;
  username: string | null;
  role: string | null;
  userId: number | null; // 👈 nuevo campo
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isLogged, setIsLogged] = useState(false);
  const [username, setUsername] = useState<string | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [userId, setUserId] = useState<number | null>(null); // 👈 nuevo estado

  const login = async (username: string, password: string) => {
    try {
      const response = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) throw new Error("Error en login");

      const data = await response.json();

      setIsLogged(true);
      setUsername(data.username);
      setRole(data.rol?.toUpperCase() || "CLIENTE");
      setUserId(data.id || null); // 👈 guardamos el id que devuelva el backend

      console.log("Login exitoso:", data);
    } catch (error) {
      console.error("Login fallido:", error);
      setIsLogged(false);
      setUsername(null);
      setRole(null);
      setUserId(null);
    }
  };

  const logout = () => {
    setIsLogged(false);
    setUsername(null);
    setRole(null);
    setUserId(null); // 👈 limpiar también el id
  };

  return (
    <AuthContext.Provider value={{ isLogged, username, role, userId, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de un AuthProvider");
  }
  return context;
}
