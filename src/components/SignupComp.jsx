import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate,Link } from "react-router-dom";
import authService from "../appwrite_backend/auth";
import { sliceLogin } from "../Features/authSlice";
import { InputComp, Button, LogoComp } from "../components/indexComponents";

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
    <>
      <div className="form-Contaier  w-[80%] mx-auto py-8">
        <div className="login-Container w-[65%] mx-auto bg-gray-100/50 rounded  p-2">
          <div className="login-header text-center flex flex-col justify-center items-center  pt-3">
            <LogoComp imageScr={"../../public/icons8-login-50.png"} />
            <div className="login-header-title text-center flex flex-col justify-center items-center mb-6">
              <h3 className="text-3xl font-serif mt-3">Sign up with email</h3>
              <p className="text-xs ">
                Already have an Account?{" "}
                <Link to="/login" className="underline font-semibold">
                  Sign In
                </Link>
              </p>
            </div>
          </div>

          {error && <p>{error}</p>}
          <div className="login-Form  flex flex-col items-center">
            <form
              onSubmit={handleSubmit(signupSubmitHandler)}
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
                Sign up
              </Button>
            </form>
          </div>
        </div>
      </div>
    </>
    
  );
};

export default SignupComp;
{/* <div>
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
    </div> */}
