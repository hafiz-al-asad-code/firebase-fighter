import React, { use } from "react";
import MyContainer from "../../components/MyContainer/MyContainer";
import { AuthContext } from "../../contexts/AuthContext/AuthContext";

const MyProfile = () => {
  const { user, setUser, signOutUser } = use(AuthContext);

  const handleSignOut = () => {
    signOutUser()
      .then(() => {
        setUser(null);
      })
      .catch((error) => {
        console.log(error);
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
            <form>
              <fieldset className="fieldset">
                <img
                  className="w-[100px] rounded-full mx-auto"
                  src={user?.photoURL}
                  alt=""
                />
                <h1 className="text-2xl text-white font-semibold text-center">
                  {user?.displayName}
                </h1>
                <p className="text-[16px] text-white text-center">
                  {user?.email}
                </p>
                <button
                  onClick={handleSignOut}
                  className="btn bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 text-white mt-4"
                >
                  Sign Out
                </button>
              </fieldset>
            </form>
          </div>
        </div>
      </MyContainer>
    </div>
  );
};

export default MyProfile;
