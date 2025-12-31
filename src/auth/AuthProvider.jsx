import React, { createContext, useContext, useMemo, useState } from "react";

const AuthCtx = createContext(null);

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    const raw = localStorage.getItem("user");
    const token = localStorage.getItem("token");
    return raw && token ? { ...JSON.parse(raw), token } : null;
  });

  const value = useMemo(
    () => ({
      auth,
      login: ({ token, userId, roles }) => {
        localStorage.setItem("token", token);
        localStorage.setItem(
          "user",
          JSON.stringify({ userId, roles: roles || [] })
        );
        setAuth({ token, userId, roles: roles || [] });
      },

      logout: () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setAuth(null);
      },
    }),
    [auth]
  );

  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}

export const useAuth = () => useContext(AuthCtx);
