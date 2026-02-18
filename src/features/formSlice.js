import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  data: JSON.parse(localStorage.getItem("employeeData")) || {}
};

const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    saveEmployee: (state, action) => {
      state.data = action.payload;
      localStorage.setItem("employeeData", JSON.stringify(action.payload));
    },
    clearEmployee: (state) => {
      state.data = {};
      localStorage.removeItem("employeeData");
    }
  }
});

export const { saveEmployee, clearEmployee } = formSlice.actions;
export default formSlice.reducer;