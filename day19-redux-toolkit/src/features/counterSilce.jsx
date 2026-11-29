import { createSlice } from "@reduxjs/toolkit";

const counterSilce = createSlice({
  name: "counter",

  // this is a state holding data
  initialState: {
    count: 0,
  },

  // here is the actions for updateing the state
  reducers: {
    increment: (state) => {
      state.count++;
    },
    decrement: (state) => {
      state.count--;
    },
  },
});

export const { increment, decrement } = counterSilce.actions;

export default counterSilce.reducer;
