
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  sidebarOpen: true,
  theme: "light",
  modalOpen: false,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,

  reducers: {
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },

    setTheme: (state, action) => {
      state.theme = action.payload;
    },

    setModalOpen: (state, action) => {
      state.modalOpen = action.payload;
    },
  },
});

export const {
  toggleSidebar,
  setTheme,
  setModalOpen,
} = uiSlice.actions;

export default uiSlice.reducer;
