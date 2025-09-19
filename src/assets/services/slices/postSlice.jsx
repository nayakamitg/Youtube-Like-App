import { createSlice } from "@reduxjs/toolkit";
import { posts } from "../../posts.js";

const postSlice = createSlice({
  name: "post",
  initialState: {
    loading: false,
    error: null,
    posts: []
  },
  reducers: {
    fetchPostsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchPostsSuccess: (state, action) => {
      state.loading = false;
      state.posts = action.payload;
      state.error = null;
    },
    fetchPostsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    }
  }
});

export const { fetchPostsStart, fetchPostsSuccess, fetchPostsFailure } =
  postSlice.actions;

export default postSlice.reducer;
