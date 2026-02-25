import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { InputComp, Button } from "./indexComponents";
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
          dispatch(sliceLogin({userData}));
          // setError(false);
        }
        navigate("/");
      }
    } catch (er) {
      setError(er.message);
    }
  };
  return (
    <div>
      <div>
        <h2>Login</h2>

        {error && <p>{error}</p>}
        <form onSubmit={handleSubmit(loginSubmitHandler)}>
          <InputComp
            label={"Full Name : "}
            type="text"
            placeholder="Enter Full Name..."
            {...register("name", { required: true })}
          />
          <InputComp
            label={"Email : "}
            type="email"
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
            label={"Password : "}
            type="password"
            placeholder="Enter Password..."
            {...register("password", { required: true })}
          />
          <Button type="submit">Sign in</Button>
        </form>
      </div>
    </div>
  )
};

export default LoginComp;
