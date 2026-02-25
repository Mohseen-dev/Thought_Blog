import React from "react";

const InputComp = ({
  label,
  type = "text",
  placeholder = "",
  className = "",
  bgColor = "bg-gray-500",
  textColor = "text-black",
  ...props
}) => {
  return (
    <div className="w-full p-2 bg-green-300">
      {label && <label className="">{label}</label>}
      <input
        type={type}
        placeholder={placeholder}
        className={`${bgColor} ${textColor} ${className} px-4 py-1 rounded-md`}
        {...props}
      />
    </div>
  );
};

export default InputComp;
