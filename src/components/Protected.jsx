import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useEffect } from "react";

export default function Protected({ children, authentication = true }) {
  const navigate = useNavigate();
  const [loader, setLoader] = useState(true);
  const authStatus = useSelector((state) => state.auth.isLogin);

  useEffect(() => {
    if (authentication && authStatus !== authentication) {
      navigate("/login"); // user navigate to login page because user doesn't login
    } else if (!authentication && authStatus !== authentication) {
      // this is another way to same condition but we also use same condition if(authentication && authStatus !== authentication)
      navigate("/"); // user navigate home page because user is login
    }
    setLoader(false);
  }, [authentication, navigate, authStatus]);
  return loader ? <h1>Loading...</h1> : <>{children}</>;
}
