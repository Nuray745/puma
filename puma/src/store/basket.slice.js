import { createSlice } from "@reduxjs/toolkit";

const basketSlice = createSlice({
  name: "basket",
  initialState: {
    items: JSON.parse(localStorage.getItem("basket")) || [],
  },
  reducers: {
    add: (state, action) => {
      const { id, size, selectedColor } = action.payload;
      const exists = state.items.find(
        (item) =>
          item.id === id &&
          item.size === size &&
          item.selectedColor === selectedColor
      );
      if (exists) {
        exists.count = (exists.count || 1) + 1;
      } else {
        state.items.push({ ...action.payload, count: 1 });
      }
    },
    remove: (state, action) => {
      const { id, size, selectedColor } = action.payload;
      state.items = state.items.filter(
        (item) =>
          !(
            item.id === id &&
            item.size === size &&
            item.selectedColor === selectedColor
          )
      );
    },
    changeCount: (state, action) => {
      const { id, size, selectedColor, count } = action.payload;
      const item = state.items.find(
        (i) =>
          i.id === id && i.size === size && i.selectedColor === selectedColor
      );
      if (item) {
        item.count = count;
      }
    },
    updateItem: (state, action) => {
      const { oldId, oldSize, oldColor, newSize, newColor } = action.payload;
      const item = state.items.find(
        (i) =>
          i.id === oldId &&
          i.size === oldSize &&
          i.selectedColor === oldColor
      );
      if (item) {
        item.size = newSize;
        item.selectedColor = newColor;
      }
    },
  },
});

export const { add, remove, changeCount, updateItem } = basketSlice.actions;
export default basketSlice.reducer;
