import React from "react";
import { sliceLogout } from "../Features/authSlice";
import authService from "../appwrite_backend/auth";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const LogoutComp = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const LogoutHandler =  () => {
     authService
      .authLogout()
      .then(() => dispatch(sliceLogout()))
      .then(() => navigate("/"))
      .catch((error)=>console.log("LogoutComp :: LogoutHandler :: error :",error));
  };
  return (
    <button
      className="px-6 py-2 text-[14px] text-center bg-black font-semibold text-white rounded-full border-2 border-transparent hover:bg-white hover:text-black hover:border-black transition ease-linear "
      onClick={LogoutHandler}
    >
      Logout
    </button>
  );
};

export default LogoutComp;
