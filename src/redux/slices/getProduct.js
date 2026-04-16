import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getProducts } from "../../services/productService";

export const fetchProducts = createAsyncThunk(
    "products/fetchProducts",
    async () => {
        return await getProducts()
    }

)

const productsSlice = createSlice({
    name: "products",
    initialState: {
        items: []
    },

    reducers: { },

    extraReducers: (builder) => {
        builder.addCase(fetchProducts.fulfilled, (state, action) => {
            let arr = action.payload

            state.items = [...arr].sort(() => Math.random() - 0.5)
            
        })
    }
})

export default productsSlice.reducer