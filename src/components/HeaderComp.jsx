import React from "react";
import { LogoComp, LogoutComp } from "./indexComponents";
import { sliceLogin, sliceLogout } from "../Features/authSlice";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

const HeaderComp = () => {
  const userIsLogin = useSelector(state => state.auth.isLogin);
  const userData = useSelector(state => state.auth.userData);
  // console.log("headerComp :: userIsLogin ",userIsLogin)
  // console.log("headerComp :: userdata from state  ",userData)
  // console.log("headcomp ",userIsLogin)

  const navItems = [
    {
      title: "Home",
      slug: "/",
      isShow: true,
    },
    {
      title: "All Posts",
      slug: "/all-posts",
      isShow: userIsLogin,
    },
    {
      title: "Add Post",
      slug: "/add-post",
      isShow: userIsLogin,
    },
    {
      title: "Login",
      slug: "/login",
      isShow: !userIsLogin,
    },
    {
      title: "Sigup",
      slug: "/signup",
      isShow: !userIsLogin,
    },
  ];

  return (
    <div className="flex w-full p-3">
      <nav className="p-3 w-full flex justify-between">
        <div className="logo ">
          <LogoComp />
        </div>
        <div className="flex justify-between text-center">
          <ul className="flex justify-evenly">
            {navItems.map((item) =>
              item.isShow ? (
                <li key={item.slug} className="pl-3">
                  <Link to={item.slug}>{item.title}</Link>
                </li>
              ) : null,
            )}

            {userIsLogin && (<li>
                <LogoutComp/>  
            </li>
            )}
          </ul>
        </div>
      </nav>
    </div>
  );
};

export default HeaderComp;
