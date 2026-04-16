import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getLocation } from "../../services/locationService";


// const API_KEY = "e4c4f3066f2d4aa88020182710e8db2a";

export const fetchLocation = createAsyncThunk(
    "location/fetchLocation",
    async () => {
       return  getLocation()
    }
);

const locationSlice = createSlice({
    name: "location",
    initialState: {
        value: "",
    },

    reducers: {},

    extraReducers: (builder) => {
        builder.addCase(fetchLocation.fulfilled, (state, action) => {
            state.value = action.payload;
        });
    }

});

export default locationSlice.reducer;
