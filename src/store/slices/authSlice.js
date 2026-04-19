import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "adminUser";
const ONE_DAY = 24 * 60 * 60 * 1000;

const saveUserToStorage = (user) => {
  const data = {
    user,
    timestamp: Date.now(),
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

const getUserFromStorage = () => {
  try {
    const storedAdmin = localStorage.getItem(STORAGE_KEY);
    if (!storedAdmin) return null;

    const parsedAdmin = JSON.parse(storedAdmin);

    if (!parsedAdmin || !parsedAdmin.timestamp) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }

    const isExpired = Date.now() - parsedAdmin.timestamp > ONE_DAY;
    if (isExpired) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }

    return parsedAdmin.user;
  } catch {
    return null;
  }
};

const initialUser = getUserFromStorage();

const initialState = {
  user: initialUser,
  isAuth: !!initialUser,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    logIn: (state, action) => {
      state.user = action.payload;
      state.isAuth = true;

      saveUserToStorage(action.payload);
    },
    logOut: (state) => {
      state.user = null;
      state.isAuth = false;

      localStorage.removeItem(STORAGE_KEY);
    },
  },
});

export const { logIn, logOut } = authSlice.actions;

export const selectAuthUser = (state) => state.auth.user;
export default authSlice.reducer;
