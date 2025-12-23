import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchData = createAsyncThunk("product/fetchname", async () => {
  const response = await fetch("https://fakestoreapi.com/products");
  return response.json();
});

type StateType = {
  isLoading: boolean;
  data: any[];
};

const initialState: StateType = {
  isLoading: false,
  data: [],
};

export const fetchSlice = createSlice({
  name: "fetchdata",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchData.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchData.fulfilled, (state, action) => {
        state.data = action.payload;
        state.isLoading = false;
      });
  },
});

export const {} = fetchSlice.actions;
export default fetchSlice.reducer;