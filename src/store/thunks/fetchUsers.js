import { createAsyncThunk } from "@reduxjs/toolkit";

export const fetchUsers = createAsyncThunk("users/fetch", async () => {
  const res = await fetch("http://localhost:3001/users");
  const data = await res.json();
  return data
});
