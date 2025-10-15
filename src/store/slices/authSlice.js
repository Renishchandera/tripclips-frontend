// store/slices/authSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from "../../components/utils/axiosInstance";
// Async thunk for verifying authentication
export const verifyAuth = createAsyncThunk(
  'auth/verifyAuth',
  async (_, { rejectWithValue }) => {
    try {
      //TODO: Use cookies instead of the local storage
      const token = localStorage.getItem('token');

      if (!token) {
        return rejectWithValue('No token found');
      }

      const response = await api.get('users/profile');

      // if (!response.ok) {
      //   throw new Error('Token verification failed');
      // }

      const userData = await response.data;
      console.log(userData);
      return userData;
    } catch (error) {
      localStorage.removeItem('token');
      localStorage.removeItem('userData');
      return rejectWithValue(error.message);
    }
  }
);

// Async thunk for login
export const loginUser = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      console.log(localStorage.getItem("token"));
      console.log(email, password);
      const response = await api.post("/auth/login", { email, password })

      // if (!response.ok) {
      //   const errorData = await response.data;
      //   throw new Error(errorData.message || 'Login failed');
      // }

      const data = await response.data;
      //Add COOKIEES 
      localStorage.setItem('token', data.token);
      console.log(data);
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Async thunk for logout
export const logoutUser = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      // Call logout API if needed
      await api.get("/auth/logout");
    } catch (error) {
      console.error('Logout API call failed:', error);
    } finally {
      // Always clear local storage || COOKIESS
      localStorage.removeItem('token');
      localStorage.removeItem('userData');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: localStorage.getItem('token'),
    isAuthenticated: false,
    isLoading: true,        // For initial auth verification
    isLoggingIn: false,     // Specifically for login process
    error: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setCredentials: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      //cookkiees
      localStorage.setItem('token', action.payload.token);
    },
    // 🔥 ADD: New reducer for updating user data only
    // 🔥 MAKE SURE THIS REDUCER WORKS PROPERLY
    updateUserData: (state, action) => {
      console.log("Updating Redux user data:", action.payload);
      if (action.payload) {
        // If we get a full user object, replace everything
        if (action.payload._id) {
          state.user = action.payload;
        } else {
          // If we get partial data, merge it
          state.user = { ...state.user, ...action.payload };
        }
        // Update localStorage to persist changes
        localStorage.setItem('userData', JSON.stringify(state.user));
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Verify Auth
      .addCase(verifyAuth.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(verifyAuth.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
        localStorage.setItem('userData', JSON.stringify(action.payload));
      })
      .addCase(verifyAuth.rejected, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.token = null;
        state.error = action.payload;
      })
      // Login
      .addCase(loginUser.pending, (state) => {
        state.isLoggingIn = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isLoggingIn = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.error = null;
        localStorage.setItem('userData', JSON.stringify(action.payload.user));
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isLoggingIn = false;
        state.isAuthenticated = false;
        state.user = null;
        state.token = null;
        state.error = action.payload;
      })
      // Logout
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        state.isLoading = false;
        state.isLoggingIn = false;
      });
  },
});

export const { clearError, setCredentials, updateUserData } = authSlice.actions;
export default authSlice.reducer;