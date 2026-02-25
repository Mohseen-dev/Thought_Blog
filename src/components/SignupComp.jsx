import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import authService from "../appwrite_backend/auth";
import { sliceLogin } from "../Features/authSlice";
import { InputComp, Button } from "../components/indexComponents";

const SignupComp = () => {
  const [error, setError] = useState("");
  const { register, handleSubmit } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const signupSubmitHandler = async (data) => {
    console.log("signupSubmitHandler data ::", data);
    setError("");
    try {
      const user = await authService.createAccount(data);
      console.log("signupComp :: userData from createAccount :: data :", user);
      if (user) {
        const userData = await authService.getActiveUser();
        console.log(
          "signupComp :: userData from getActiveUser :: data :",
          userData,
        );
        if (userData) {
          console.log("before calling dispatch :; userdata;-",userData);
          dispatch(sliceLogin({userData}));
          navigate("/");
        }
      }
    } catch (error) {
      setError(error.message);
    }
  };
  return (
    <div>
      <div>
        <div>
          <h1>Sign Up</h1>
        </div>
        <div>
          {error && <p className="text-black">{error}</p>}
          <form onSubmit={handleSubmit(signupSubmitHandler)}>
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
              placeholder="Set a Password..."
              {...register("password", { required: true })}
            />

            <Button type="submit">Sign Up</Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignupComp;
