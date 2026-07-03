import { createSlice } from "@reduxjs/toolkit";
import { fetchUsers } from "../thunks/fetchUsers";
import { addUser } from "../thunks/addUser";
import { removeUser } from "../thunks/removeUser";

const usersSlice = createSlice({
  name: "users",
  initialState: {
    data: [],
    fetchLoading: false,
    fetchError: null,
    addLoading: false,
    addError: null,
  },
  extraReducers(builder) {
    //fetch
    builder.addCase(fetchUsers.pending, (state, action) => {
      state.fetchLoading = true;
    });
    builder.addCase(fetchUsers.fulfilled, (state, action) => {
      state.fetchLoading = false;
      state.data = action.payload;
    });
    builder.addCase(fetchUsers.rejected, (state, action) => {
      state.fetchLoading = false;
      state.fetchError = action.error;
    });
    //add
    builder.addCase(addUser.pending, (state, action) => {
      state.addLoading = true;
    });
    builder.addCase(addUser.fulfilled, (state, action) => {
      state.addLoading = false;
      state.data.push(action.payload);
    });
    builder.addCase(addUser.rejected, (state, action) => {
      state.addLoading = false;
      state.addError = action.error;
    });
    //remove
    builder.addCase(removeUser.pending, (state, action) => {});
    builder.addCase(removeUser.fulfilled, (state, action) => {
      state.data = state.data.filter((user) => user.id !== action.payload.id);
    });
    builder.addCase(removeUser.rejected, (state, action) => {});
  },
});

export const usersReducer = usersSlice.reducer;
