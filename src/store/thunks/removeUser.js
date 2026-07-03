import { createAsyncThunk } from "@reduxjs/toolkit";

export const removeUser = createAsyncThunk("users/remove", async (user) => {
  const res = await fetch(`http://localhost:3001/users/${user.id}`, {
    method: "delete",
  });
  const data = await res.json();
  return data;
});
