import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: {
    items: JSON.parse(localStorage.getItem("wishlist")) || [],
  },
  reducers: {
    addToWishlist: (state, action) => {
      const { id, size, selectedColor } = action.payload;
      const exists = state.items.find(
        (item) =>
          item.id === id &&
          item.size === size &&
          item.selectedColor === selectedColor
      );
      if (!exists) {
        state.items.push(action.payload);
      }
    },
    removeFromWishlist: (state, action) => {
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
    updateWishlistItem: (state, action) => {
      const { id, oldSize, oldColor, newSize, newColor } = action.payload;
      const item = state.items.find(
        (i) => i.id === id && i.size === oldSize && i.selectedColor === oldColor
      );
      if (item) {
        item.size = newSize;
        item.selectedColor = newColor;
      }
    },
  },
});

export const { addToWishlist, removeFromWishlist, updateWishlistItem } =
  wishlistSlice.actions;
export default wishlistSlice.reducer;
