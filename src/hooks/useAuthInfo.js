import { useState, useEffect } from "react";

export const useAuthInfo = () => {
  const [authInfo, setAuthInfo] = useState({ roles: [], permissions: [] });

  useEffect(() => {
    try {
      const stored = localStorage.getItem("authInfo");
      if (stored) setAuthInfo(JSON.parse(stored));
    } catch (err) {
      console.error("Failed to parse authInfo from localStorage", err);
      setAuthInfo({ roles: [], permissions: [] });
    }
  }, []);

  return authInfo;
};
