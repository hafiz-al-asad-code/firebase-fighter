import React, { use } from "react";
import logoImg from "../../assets/img/firebase-logo.png";
import { Link, NavLink } from "react-router";
import MyContainer from "../MyContainer/MyContainer";
import MyLink from "../MyLink/MyLink";
import { AuthContext } from "../../contexts/AuthContext/AuthContext";

const Navbar = () => {
  const { user, setUser, signOutUser } = use(AuthContext);

  const links = (
    <>
      <li>
        <MyLink to="/">Home</MyLink>
      </li>
      <li>
        <MyLink to="/about">About Us</MyLink>
      </li>
      <li>
        <MyLink to="/profile">Profile</MyLink>
      </li>
      <li>
        <MyLink to="/myProfile">My Profile</MyLink>
      </li>
      {user && (
        <>
          <li>
            <MyLink to="/dashboard">Dashboard</MyLink>
          </li>
          <li>
            <MyLink to="/reviews">Reviews</MyLink>
          </li>
        </>
      )}
    </>
  );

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
    <div className="bg-slate-100 py-2 border-b border-slate-300">
      <MyContainer className="flex justify-between items-center">
        <figure>
          <img className="w-[55px]" src={logoImg} alt="" />
        </figure>

        <ul className="flex gap-4">{links}</ul>

        <div className="flex gap-4">
          {user ? (
            ""
          ) : (
            <Link to="signUp">
              <button className="bg-black px-4 py-2 rounded-lg text-white cursor-pointer">
                Sign Up
              </button>
            </Link>
          )}

          {user ? (
            <button
              onClick={handleSignOut}
              className="bg-purple-500 px-4 py-2 rounded-lg text-white cursor-pointer"
            >
              Sign Out
            </button>
          ) : (
            <Link to="/signIn">
              <button className="bg-purple-500 px-4 py-2 rounded-lg text-white cursor-pointer">
                Sign In
              </button>
            </Link>
          )}
        </div>
      </MyContainer>
    </div>
  );
};

export default Navbar;
