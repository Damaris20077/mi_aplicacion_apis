import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// API 1: Usuarios
export const fetchUsers = createAsyncThunk('data/fetchUsers', async () => {
  const response = await fetch('https://jsonplaceholder.typicode.com/users');
  return response.json();
});

// API 2: Posts
export const fetchPosts = createAsyncThunk('data/fetchPosts', async () => {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts');
  return response.json();
});

const dataSlice = createSlice({
  name: 'data',
  initialState: {
    users: [],
    posts: [],
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.users = action.payload;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.posts = action.payload;
      });
  },
});

export default dataSlice.reducer;