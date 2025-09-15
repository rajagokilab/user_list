// src/store/store.js
import { configureStore } from "@reduxjs/toolkit";
import usersReducer from "./usersSlice"; // Import the users slice

// Configure the Redux store
export const store = configureStore({
  reducer: {
    users: usersReducer, // Add the users slice reducer
  },
});

