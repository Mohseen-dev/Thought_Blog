import React from "react";

const SelectComp = ({ options, label, className = "" ,...props}) => {
  return (
    <div className="w-full">
      {label && <label>{label}</label>}
      <select  className={`${className}`}{...props}>
        {options &&
          options.map((option) => (
            <option key={option} value={option} className="bg-red-300">
              {option}
            </option>
          ))}

        {/* <option value=""></option> */}
      </select>
    </div>
  );
};

export default SelectComp;
