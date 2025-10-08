import FilledCard from "../component/FilledCard";
import { Link } from "react-router-dom";
import { useRef } from "react";

const Login = () => {
  const emailInputRef = useRef();
  const passwordInputRef = useRef();

  const submitHandler = (event) => {
    event.preventDefault();
    const enteredEmail = emailInputRef.current.value;
    const enteredPassword = passwordInputRef.current.value;

    const loginData = {
      email: enteredEmail,
      password: enteredPassword,
    };

    console.log(loginData);
  };

  return (
    <section className="flex justify-center items-center max-w-screen min-h-screen">
      <div className="flex flex-col shadow-xl w-125 shadow-gray-400 rounded-xl">
        <FilledCard
          cardImage="https://cdn.britannica.com/33/4833-050-F6E415FE/Flag-United-States-of-America.jpg"
          cardH1={"Login to Portal"}
          cardDescription={"Access your professional accounts here"}
        />
        <form onSubmit={submitHandler} className="p-6 text-black">
          <div className="flex flex-col mb-2">
            <label className="text-lg" htmlFor="email">
              Email
            </label>
            <input
              className="outline-1 outline-gray-200 w-full mt-1 p-2 font-normal text-md rounded-md hover:outline-blue-500"
              type="email"
              required
              autoComplete="on"
              id="email"
              ref={emailInputRef}
            />
          </div>
          <div className="flex flex-col mb-5">
            <label className="text-lg" htmlFor="password">
              Password
            </label>
            <input
              className="outline-1 outline-gray-200 mt-1 p-2 w-full font-normal text-md rounded-md hover:outline-blue-500"
              type="password"
              required
              autoComplete="on"
              id="password"
              ref={passwordInputRef}
            />
          </div>
          <button
            type="submit"
            className="mb-4 cursor-pointer w-full bg-blue-900 text-white py-2 text-xl rounded-md outline-0"
          >
            Log In
          </button>
          <div className="text-center my-1">
            <p className="mb-5 font-normal text-lg text-gray-800">
              Don't have an account?{" "}
              <span className="text-red-600 font-semibold">
                <Link
                  className="text-red-600 font-semibold hover:underline"
                  to="signup-page"
                >
                  Sign Up
                </Link>
              </span>
            </p>
            <p className="font-normal text-lg text-gray-800">
              Forgot Password?{" "}
              <span>
                <Link
                  className="text-red-600 font-semibold hover:underline"
                  to="/reset-password"
                >
                  Reset Password
                </Link>
              </span>
            </p>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Login;
