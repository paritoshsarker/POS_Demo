import axiosInstance from "../../../api/axiosInstance";
import { useEffect, useState } from "react";

export const useUserAuth = (userId) => {
  const [authInfo, setAuthInfo] = useState({ roles: [], permissions: [] });
  const [loading, setLoading] = useState(true); // <-- add loading

  useEffect(() => {
    if (!userId) return;

    setLoading(true);
    axiosInstance.get(`/roles/GetUserAuthInfo?userId=${userId}`)
      .then(res => setAuthInfo(res.data))
      .catch(err => {
        console.error(err);
        setAuthInfo({ roles: [], permissions: [] });
      })
      .finally(() => setLoading(false)); // <-- stop loading
  }, [userId]);

  return { ...authInfo, loading };
};
