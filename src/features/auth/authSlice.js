import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axiosInstance";

// Load stored token, user, role, and permissions from localStorage
const storedToken = localStorage.getItem("token");
const storedUser = localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")) : null;
const storedRole = localStorage.getItem("role") || null;
const storedPermissions = localStorage.getItem("permissions")
  ? JSON.parse(localStorage.getItem("permissions"))
  : [];

export const fetchUserAuthInfo = createAsyncThunk(
  "auth/fetchUserAuthInfo",
  async (userId) => {
    const response = await axiosInstance.get(`/roles/GetUserAuthInfo?userId=${userId}`);
    return response.data; // { role: "admin", permissions: ["create_sale", "view_reports"] }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: storedUser,
    token: storedToken,
    role: storedRole,
    permissions: storedPermissions,
    isAuthenticated: !!storedToken,
    loading: false,
    error: null,
  },
  reducers: {
    loginSuccess: (state, action) => {
      state.token = action.payload.token;
      state.user = action.payload.userDetails;
      state.isAuthenticated = true;

      localStorage.setItem("token", action.payload.token);
      localStorage.setItem("user", JSON.stringify(action.payload.userDetails));
    },
    logout: (state) => {
      state.token = null;
      state.user = null;
      state.role = null;
      state.permissions = [];
      state.isAuthenticated = false;

      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("role");
      localStorage.removeItem("permissions");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserAuthInfo.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUserAuthInfo.fulfilled, (state, action) => {
        state.loading = false;
        state.role = action.payload.role;
        state.permissions = action.payload.permissions;

        // ✅ Persist role and permissions
        localStorage.setItem("role", action.payload.role);
        localStorage.setItem("permissions", JSON.stringify(action.payload.permissions));
      })
      .addCase(fetchUserAuthInfo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
