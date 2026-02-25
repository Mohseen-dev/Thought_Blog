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
      className="px-5 py-2 bg-orange-500 cursor-pointer hover:bg-amber-700"
      onClick={LogoutHandler}
    >
      Logout
    </button>
  );
};

export default LogoutComp;
