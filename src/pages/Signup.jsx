import FilledCard from "../component/FilledCard";
import { Link } from "react-router-dom";
import { useRef } from "react";

const Signup = () => {
  const first_nameInputRef = useRef();
  const last_nameInputRef = useRef();
  const emailInputRef = useRef();
  const passwordInputRef = useRef();
  const confirm_passwordInputRef = useRef();

  const submitHandler = (event) => {
    event.preventDefault();

    const enteredFirstName = first_nameInputRef.current.value;
    const enteredLastName = last_nameInputRef.current.value;
    const enteredEmail = emailInputRef.current.value;
    const enteredPassword = passwordInputRef.current.value;
    const enteredConfirmPassword = confirm_passwordInputRef.current.value;

    const signupData = {
      first_name: enteredFirstName,
      last_name: enteredLastName,
      email: enteredEmail,
      password: enteredPassword,
      confirm_password: enteredConfirmPassword,
    };

    console.log(signupData);
  };

  return (
    <section className="flex justify-center items-center max-w-screen min-h-screen">
      <div className="flex flex-col shadow-xl w-125 shadow-gray-400 rounded-xl">
        <FilledCard
          cardImage="https://cdn.britannica.com/25/4825-050-977D8C5E/Flag-United-Kingdom.jpg"
          cardH1={"Create Account"}
          cardDescription={"Join us and get started"}
        />
        <form onSubmit={submitHandler} className="p-6 text-black">
          <div className="flex flex-col mb-2">
            <label className="text-lg" htmlFor="first_name">
              First Name
            </label>
            <input
              className="outline-1 outline-gray-200 w-full mt-1 p-2 font-normal text-md rounded-md hover:outline-blue-500"
              type="text"
              required
              autoComplete="on"
              id="first_name"
              ref={first_nameInputRef}
            />
          </div>
          <div className="flex flex-col mb-2">
            <label className="text-lg" htmlFor="last_name">
              Last Name
            </label>
            <input
              className="outline-1 outline-gray-200 w-full mt-1 p-2 font-normal text-md rounded-md hover:outline-blue-500"
              type="text"
              required
              autoComplete="on"
              id="last_name"
              ref={last_nameInputRef}
            />
          </div>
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
            <div className="mt-1">
              <p className="text-gray-500 font-normal text-sm">
                <span className="text-red-500">*</span> Make sure this is a
                valid email as it will be used for subsequent correspondence
              </p>
            </div>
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
          <div className="flex flex-col mb-5">
            <label className="text-lg" htmlFor="confirm-password">
              Confirm Password
            </label>
            <input
              className="outline-1 outline-gray-200 mt-1 p-2 w-full font-normal text-md rounded-md hover:outline-blue-500"
              type="password"
              required
              autoComplete="on"
              id="confirm-password"
              ref={confirm_passwordInputRef}
            />
          </div>
          <button
            type="submit"
            className="mb-4 cursor-pointer w-full bg-blue-900 text-white py-2 text-xl rounded-md outline-0"
          >
            CREATE ACCOUNT
          </button>
          <div className="text-center my-1">
            <p className="font-normal text-lg text-gray-800">
              Already have an account?{" "}
              <span className="text-red-600 font-semibold">
                <Link
                  className="text-red-600 font-semibold hover:underline"
                  to="/"
                >
                  Log In
                </Link>
              </span>
            </p>
          </div>
        </form>
      </div>
    </section>
  );
};
export default Signup;
