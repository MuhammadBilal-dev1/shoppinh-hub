import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { BASE_URL } from "../utils/apiURL";
import { STATUS } from "../utils/status";

const productSlice = createSlice({
  name: "product",
  initialState: {
    data: [],
    status: STATUS.IDLE,
    searchProducts: [],
    searchStatus: STATUS.IDLE,
  },

  reducers: {
    setProducts(state, action) {
      state.data = action.payload;
    },
    setStatus(state, action) {
      state.status = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSearchProducts.pending, (state) => {
        state.searchStatus = STATUS.LOADING;
      })
      .addCase(fetchSearchProducts.fulfilled, (state, action) => {
        state.searchProducts = action.payload;
        state.searchStatus = STATUS.IDLE;
      })
      .addCase(fetchSearchProducts.rejected, (state) => {
        state.searchStatus = STATUS.ERROR;
      });
  },
});

export const { setProducts, setStatus } = productSlice.actions;
export default productSlice.reducer;

export const fetchProducts = () => {
  return async function fetchProductThunk(dispatch) {
    dispatch(setStatus(STATUS.LOADING));
    try {
      const response = await fetch(`${BASE_URL}products?limit=100`); // 100 products ek sath
      const result = await response.json();
      // DummyJSON ka data 'products' key ke andar hota hai
      dispatch(setProducts(result.products));
      dispatch(setStatus(STATUS.IDLE));
    } catch (error) {
      dispatch(setStatus(STATUS.ERROR));
    }
  };
};

// fetch products by search term
export const fetchSearchProducts = createAsyncThunk(
  "products/search",
  async (searchTerm) => {
    const response = await fetch(
      `https://dummyjson.com/products/search?q=${searchTerm}`
    );
    const data = await response.json();
    return data.products;
  }
);
