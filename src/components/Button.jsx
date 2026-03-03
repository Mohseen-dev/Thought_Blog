import React from "react";

const Button = ({
  children,

  type = "button",
  bgColor = "bg--500",
  textColor = "text-white",
  className = "rounded-md",
  ...props
}) => {
  return (
    <button
      type={type}
      className={`px-5 py-2  cursor-pointer transition ease-linear ${bgColor} ${textColor} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
