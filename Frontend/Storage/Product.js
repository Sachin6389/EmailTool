import { createSlice } from '@reduxjs/toolkit';

// Load saved user from localStorage
const allTasks = localStorage.getItem("task")
  ? JSON.parse(localStorage.getItem("task"))
  : null;

const initialState = {

  taskdata: allTasks,
  search: "",
  showsearch: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    GetTasks: (state, action) => {
      state.taskdata = action.payload;
        localStorage.setItem("task", JSON.stringify(action.payload));
    },
    searchItem: (state, action) => {
      state.search = action.payload;
    },
    showsearchStatus: (state, action) => {
      state.showsearch = action.payload;
    },



  },
});


export const { GetTasks , searchItem, showsearchStatus } = authSlice.actions;
export default authSlice.reducer;
