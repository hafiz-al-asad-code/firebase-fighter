import React, { use, useState } from "react";
import MyContainer from "../../components/MyContainer/MyContainer";
import { AuthContext } from "../../contexts/AuthContext/AuthContext";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router";

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const { signUpUser } = use(AuthContext);

  const handleSignUp = (event) => {
    event.preventDefault();

    const email = event.target.email.value;
    const password = event.target.password.value;
    const passwordRegEx =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{6,}$/;

    if (!passwordRegEx.test(password)) {
      toast.error(
        "Password must be at least 6 characters long and include an uppercase letter, a lowercase letter, a number, and a special character."
      );
      return;
    }

    signUpUser(email, password)
      .then((result) => {
        console.log(result.user);
        toast.success("SignUp successful");
        navigate("/signIn");
      })
      .catch((error) => {
        console.log(error);
        toast.error(error.code);
      });
  };

  return (
    <div className="border flex justify-center min-h-screen bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500">
      <MyContainer className="flex justify-between items-center p-10">
        <div className="text-white space-y-4">
          <h1 className="text-5xl font-black">Create Your Account</h1>
          <p className="text-xl">
            Join our community and unlock exclusive features. Your journey
            begins
            <br /> here!
          </p>
        </div>

        <div className="card w-full max-w-[450px] shrink-0 shadow-2xl">
          <div className="card-body shadow-2xl bg-white/10 border border-white/20 rounded-2xl backdrop-blur-lg p-8">
            <h1 className="text-2xl font-semibold text-center text-white">
              Sign Up
            </h1>
            <form onSubmit={handleSignUp}>
              <fieldset className="fieldset">
                <label className="label text-white font-semibold">Email</label>
                <input
                  type="email"
                  name="email"
                  className="input w-full bg-white/20 placeholder-white/60 text-white focus:outline-none focus:ring-2 focus:ring-pink-400"
                  placeholder="example@gmail.com"
                />
                <label className="label text-white font-semibold">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    className="input w-full bg-white/20 placeholder-white/60 text-white focus:outline-none focus:ring-2 focus:ring-pink-400"
                    placeholder="••••••••"
                  />
                  <div
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute top-[13px] right-3 text-[15px] text-white cursor-pointer z-10"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </div>
                </div>
                <button className="btn mt-4 bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 text-white">
                  Sign Up
                </button>
              </fieldset>
              <p className="text-center mt-5 text-white">
                Already have an account?{" "}
                <Link
                  to="/signIn"
                  className="underline hover:font-semibold hover:text-blue-600"
                >
                  Sign In
                </Link>
              </p>
            </form>
          </div>
        </div>
      </MyContainer>
    </div>
  );
};

export default SignUp;
