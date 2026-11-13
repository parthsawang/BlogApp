import { createSlice } from "@reduxjs/toolkit";

// initail State of redux Store as such default value 
const initialState = {
    status: false,
    userData: null
}
const authSlice = createSlice({
    name: "auth",
    initialState,

    reducers: {
   /* actions */ login:  (state , action ) => {
            state.status = true; 
            state.userData = action.payload.userData
        }, 

  /* actions */  logout:(state) => {
            state.status = false;
            state.userData = null;
        }


    }
})

export const {login , logout} = authSlice.actions

export default authSlice.reducer;
