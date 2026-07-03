import { createAsyncThunk } from "@reduxjs/toolkit";

export const addUser = createAsyncThunk("users/add", async (name) => {
  const res = await fetch("http://localhost:3001/users", {
    method: "post",
    body: JSON.stringify({
      name,
    }),
  });
  const data = await res.json();

  return data;
});
