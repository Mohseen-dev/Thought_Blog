import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { InputComp, Button, Container, LogoComp } from "./indexComponents";
import authService from "../appwrite_backend/auth";
import { sliceLogin } from "../Features/authSlice";

const LoginComp = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const { register, handleSubmit } = useForm();

  const loginSubmitHandler = async (data) => {
    // console.log(data);
    setError("");
    try {
      // setLoading(true);
      await authService.authLogout();
      const session = await authService.authLogin(data);
      if (session) {
        const userData = await authService.getActiveUser();
        // console.log(
        //   "loginsumithandler :: database ::  userData ::",
        //   userData,
        // );
        if (userData) {
          dispatch(sliceLogin({ userData }));
          // setError(false);
        }
        navigate("/");
      }
    } catch (er) {
      setError(er.message);
    }
  };
  return (
    <>
      <div className="form-Contaier  w-[80%] mx-auto py-8">
        <div className="login-Container w-[65%] mx-auto bg-gray-100/50 rounded  p-2">
          <div className="login-header text-center flex flex-col justify-center items-center  pt-3">
            <LogoComp imageScr={"../../public/icons8-login-50.png"} />
            <div className="login-header-title text-center flex flex-col justify-center items-center mb-6">
              <h3 className="text-3xl font-serif mt-3">Welcome back.</h3>
              <p className="text-xs ">
                No Account?{" "}
                <Link to="/signup" className="underline font-semibold">
                  Sign Up
                </Link>
              </p>
            </div>
          </div>

          {error && <p>{error}</p>}
          <div className="login-Form  flex flex-col items-center">
            <form
              onSubmit={handleSubmit(loginSubmitHandler)}
              className="w-[60%] flex flex-col justify-center"
            >
              <InputComp
                label={"Full Name "}
                type="text"
                placeholder="Enter Full Name..."
                {...register("name", { required: true })}
                className="flex flex-col gap-2"
                lableClassName="text-sm font-semibold mt-3"
              />
              <InputComp
                label={"Email"}
                type="email"
                lableClassName="text-sm font-semibold mt-3"
                className="flex flex-col gap-2"
                placeholder="Enter Email..."
                {...register("email", {
                  required: true,
                  validate: {
                    matchPattern: (value) =>
                      /^([\w\.\-_]+)?\w+@[\w-_]+(\.\w+){1,}$/gim.test(value) ||
                      "Enter a valid Email Address",
                  },
                })}
              />

              <InputComp
                label={"Password"}
                type="password"
                lableClassName="text-sm font-semibold mt-3"
                className="flex flex-col gap-2"
                placeholder="Enter Password..."
                {...register("password", { required: true })}
              />
              <Button
                type="submit"
                bgColor="bg-[#111111e7]"
                className="my-6 text-center mx-auto px-8  rounded-full hover:bg-black"
              >
                Sign in
              </Button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginComp;
