import React from "react";

const InputComp = ({
  label,
  type = "text",
  placeholder = "",
  className = "",
  bgColor = "bg-gray-100",
  textColor = "text-black",
  lableClassName = "",
  inputClassName="",
  ...props
}) => {
  return (
    <div className={` ${className}`}>
      {label && <label className={`${lableClassName}`}>{label}</label>}
      <input
        type={type}
        placeholder={placeholder}
        className={`${bgColor} ${textColor} ${inputClassName} w-full px-4 py-1.5 text-lg rounded-md bg-gray-200   focus:outline-none focus:ring-1 focus:ring-black focus:border-transparent transition ease-linear `}
        {...props}
      />
    </div>
  );
};

export default InputComp;
