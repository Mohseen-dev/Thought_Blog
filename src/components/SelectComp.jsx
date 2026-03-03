import React from "react";

const SelectComp = ({
  options,
  label,
  className = "",
  lableClassName = "",
  ...props
}) => {
  return (
    <div className="w-full flex flex-col gap-2">
      {label && <label className={`${lableClassName}`}>{label}</label>}
      <select
        className={`${className} flex justify-between items-center w-full px-4 py-1.5 text-lg rounded-md bg-gray-200   focus:outline-none focus:ring-1 focus:ring-black focus:border-transparent transition ease-linear`}
        {...props}
      >
        {options &&
          options.map((option) => (
            <option key={option} value={option} className="bg-gray-100/50">
              {option}
            </option>
          ))}

        {/* <option value=""></option> */}
      </select>
    </div>
  );
};

export default SelectComp;
