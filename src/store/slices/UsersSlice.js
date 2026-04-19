import { createSlice } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from "uuid";

const initialState = {
  users: [
    {
      id: uuidv4(),
      name: "John",
      password: "123456",
      email: "john@mail.com",
    },
    {
      id: uuidv4(),
      name: "Anna",
      password: "44444",
      email: "anna@mail.com",
    },
    {
      id: uuidv4(),
      name: "Alex",
      password: "333333",
      email: "alex@mail.com",
    },
    {
      id: "1",
      name: "1",
      password: "1",
      email: "1",
    },
  ],
};

export const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    addUser: (state, action) => {
      state.users.push({ id: uuidv4(), ...action.payload });
      localStorage.setItem("admin-users", JSON.stringify(state.users));
    },

    removeUser: (state, action) => {
      state.users.splice(action.payload, 1);
      localStorage.setItem("admin-users", JSON.stringify(state.users));
    },

    editUser: (state, action) => {
      let index = state.users.findIndex((u) => u.id === action.payload.id);
      state.users[index] = action.payload;
      localStorage.setItem("admin-users", JSON.stringify(state.users));
    },

    fetchUsers: (state) => {
      const users = JSON.parse(localStorage.getItem("admin-users"));
      if (users) {
        state.users = users;
      }
    },
  },
});

export const { addUser, removeUser, editUser, fetchUsers } = usersSlice.actions;
export const selectAllUsers = (state) => state.users.users;

export default usersSlice.reducer;
