import FilledCard from "../component/FilledCard";
import { Link } from "react-router-dom";
import { useRef } from "react";

const PasswordReset = () => {
  const emailInputRef = useRef();

  const submitHandler = (event) => {
    event.preventDefault();
    const enteredEmail = emailInputRef.current.value;

    const passwordResetData = {
      email: enteredEmail,
    };

    console.log(passwordResetData);
  };

  return (
    <section className="flex justify-center items-center max-w-screen min-h-screen">
      <div className="flex flex-col shadow-xl w-125 shadow-gray-400 rounded-xl">
        <FilledCard
          cardImage="https://cdn.britannica.com/25/4825-050-977D8C5E/Flag-United-Kingdom.jpg"
          cardH1={"Reset Your Password"}
          cardDescription={
            "Enter your correct email address to reset your password."
          }
        />
        <form onSubmit={submitHandler} className="p-6 text-black">
          <div className="flex flex-col mb-2">
            <label className="text-lg" htmlFor="email">
              Email
            </label>
            <input
              className="outline-1 outline-gray-200 w-full mt-1 p-2 font-normal text-md rounded-md hover:outline-blue-500"
              type="email"
              placeholder="e.g. lorem@gmail.com"
              required
              autoComplete="on"
              id="email"
              ref={emailInputRef}
            />
            <div className="mt-1">
              <p className="text-gray-500 font-normal text-sm">
                <span className="text-red-500">*</span> Make sure you enter the
                same email you used when creating your profile.
              </p>
            </div>
          </div>
          <button
            type="submit"
            className="my-2 cursor-pointer w-full bg-blue-900 text-white py-2 text-xl rounded-md outline-0"
          >
            Reset Password
          </button>
          <div className="text-center my-1">
            <p className="mb-5 font-normal text-lg text-gray-800">
              Already have an account?{" "}
              <span className="text-red-600 font-semibold">
                <Link
                  className="text-red-600 font-semibold hover:underline"
                  to="/"
                >
                  Sign In
                </Link>
              </span>
            </p>
          </div>
        </form>
      </div>
    </section>
  );
};

export default PasswordReset;
