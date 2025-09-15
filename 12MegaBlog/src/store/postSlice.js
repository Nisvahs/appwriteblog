import { createSlice } from "@reduxjs/toolkit";

// Initial state for posts
const initialState = {
  posts: [],        // list of posts
  
};

const postSlice = createSlice({
  name: 'post',
  initialState,
  reducers: {
    // Add a new post
    addPost: (state, action) => {
      state.posts.push(action.payload);
    },

    // Remove a post by id
    removePost: (state, action) => {
      state.posts = state.posts.filter(post => post.id !== action.payload);
    },

    // Update a post by id
    updatePost: (state, action) => {
  for (let i = 0; i < state.posts.length; i++) {
    if (state.posts[i].id === action.payload.id) {
      state.posts[i] = action.payload;
      break; 
    }
  }
},

}
});

// Export actions
export const { addPost, removePost, updatePost } = postSlice.actions;

// Export reducer
export default postSlice.reducer;
