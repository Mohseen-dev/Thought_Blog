import React from "react";
import { Container, LogoComp, LogoutComp } from "./indexComponents";
import { sliceLogin, sliceLogout } from "../Features/authSlice";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

const HeaderComp = () => {
  const userIsLogin = useSelector((state) => state.auth.isLogin);
  const userData = useSelector((state) => state.auth.userData);
  // console.log("headerComp :: userIsLogin ",userIsLogin)
  console.log("headerComp :: userdata from state  ",userData)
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
      title: "Sign in",
      slug: "/login",
      isShow: !userIsLogin,
    },
    {
      title: "Get Started",
      slug: "/signup",
      isShow: !userIsLogin,
      className:"px-4 py-2.5 text-xs text-center bg-black font-semibold text-white rounded-full border-2 border-transparent hover:bg-white hover:text-black hover:border-black transition ease-linear "
    },
  ];

  return (
    <div className="flex w-full py-2 border-b border-gray-400  bg-greeen-500">
      <Container>
        <nav className=" w-full flex justify-between items-center py-1">
          <div className="logo ">
            <LogoComp />
          </div>
          <div className="flex justify-between text-center">
            <ul className="flex justify-evenly items-center text-center gap-10">
              {navItems.map((item) =>
                item.isShow ? (
                  <li key={item.slug} className={`${item.className || "px-2 text-center pb-1  font-sans border-b-2 border-transparent  hover:border-black transition-all ease-linear"}`}>
                    <Link to={item.slug}>{item.title}</Link>
                  </li>
                ) : null,
              )}

              {userIsLogin && (
                <li>
                  <LogoutComp />
                </li>
              )}
            </ul>
          </div>
        </nav>
      </Container>
    </div>
  );
};

export default HeaderComp;
