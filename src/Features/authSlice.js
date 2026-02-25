import { createSlice ,nanoid} from "@reduxjs/toolkit";
export const initialState = {
  isLogin: false,
  userData: null,
};
export const authSlice = createSlice({
  name:"auth",
  initialState,
  reducers:{
    sliceLogin:(state,action)=>{
      state.isLogin = true;
      state.userData = action.payload.userData;
    },
    sliceLogout:(state)=>{
      state.isLogin=false;
      state.userData=null;
    }
  }
})
export const {sliceLogin,sliceLogout} = authSlice.actions;
export default authSlice.reducer;