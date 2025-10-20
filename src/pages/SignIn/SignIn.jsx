import React, { use, useState } from "react";
import MyContainer from "../../components/MyContainer/MyContainer";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../../contexts/AuthContext/AuthContext";
import { toast } from "react-toastify";

const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false);
  // const navigate = useNavigate();

  const { setUser, signInUser, googleSignInUser } = use(AuthContext);

  const handleSignIn = (event) => {
    event.preventDefault();
    const email = event.target.email.value;
    const password = event.target.password.value;

    signInUser(email, password)
      .then((result) => {
        console.log(result.user);
        toast.success("SignIn successful");
        setUser(result.user);
        // navigate("/myProfile");
      })
      .catch((error) => {
        console.log(error);
        toast.error(error.code);
      });
  };

  const handleGoogleSignIn = (event) => {
    event.preventDefault();

    googleSignInUser()
      .then((result) => {
        console.log(result.user);
        toast.success("SignIn successful");
        setUser(result.user);
        // navigate("/myProfile");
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
          <h1 className="text-5xl font-black">Welcome Back</h1>
          <p className="text-xl">
            Sign in to continue your journey. Manage your account, explore
            <br /> new features, and more.
          </p>
        </div>

        <div className="card w-full max-w-[450px] shrink-0 shadow-2xl">
          <div className="card-body shadow-2xl bg-white/10 border border-white/20 rounded-2xl backdrop-blur-lg p-8">
            <h1 className="text-2xl font-semibold text-center text-white">
              Sign In
            </h1>
            <form onSubmit={handleSignIn}>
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
                  LogIn
                </button>

                <div className="flex justify-center items-center gap-2 my-1">
                  <div className="h-px w-16 bg-white/30"></div>
                  <span className="text-white">or</span>
                  <div className="h-px w-16 bg-white/30"></div>
                </div>

                {/* Google */}
                <button
                  onClick={handleGoogleSignIn}
                  className="btn bg-white text-black border-[#e5e5e5]"
                >
                  <svg
                    aria-label="Google logo"
                    width="16"
                    height="16"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 512 512"
                  >
                    <g>
                      <path d="m0 0H512V512H0" fill="#fff"></path>
                      <path
                        fill="#34a853"
                        d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                      ></path>
                      <path
                        fill="#4285f4"
                        d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                      ></path>
                      <path
                        fill="#fbbc02"
                        d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                      ></path>
                      <path
                        fill="#ea4335"
                        d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                      ></path>
                    </g>
                  </svg>
                  Login with Google
                </button>
              </fieldset>

              <p className="text-center mt-5 text-white">
                New to this Website?{" "}
                <Link
                  to="/signUp"
                  className="underline hover:font-semibold hover:text-blue-600"
                >
                  Sign Up
                </Link>
              </p>
            </form>
          </div>
        </div>
      </MyContainer>
    </div>
  );
};

export default SignIn;
