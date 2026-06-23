import React from "react";

const Input = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  icon: Icon,
  rightIcon: RightIcon, // ✅ IMPORTANT FIX
  onRightIconClick,
  error,
  helperText,
  disabled = false,
}) => {
  return (
    <div className="space-y-1 w-full">
      {/* Label */}
      {label && (
        <label
          htmlFor={name}
          className="text-sm font-medium text-[#464555] px-1"
        >
          {label}
        </label>
      )}

      {/* Input wrapper */}
      <div className="relative flex items-center">
        {/* Left icon */}
        {Icon && <Icon className="absolute left-3 text-[#777587]" size={20} />}

        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className={`
            w-full h-12 bg-[#fcf8ff] border border-[#c7c4d8]
            rounded-xl outline-none transition-all
            focus:border-[#3525cd] focus:ring-1 focus:ring-[#3525cd]
            ${Icon ? "pl-10" : "pl-4"}
            ${RightIcon ? "pr-10" : "pr-4"}
            ${disabled ? "opacity-60 cursor-not-allowed" : ""}
          `}
        />

        {/* Right icon */}
        {RightIcon && (
          <button
            type="button"
            onClick={onRightIconClick}
            className="absolute right-3 text-[#777587] hover:text-[#1b1b24]"
          >
            <RightIcon size={20} />
          </button>
        )}
      </div>

      {/* Helper text */}
      {helperText && !error && (
        <p className="text-[11px] text-[#464555] px-1">{helperText}</p>
      )}

      {/* Error */}
      {error && <p className="text-[11px] text-red-500 px-1">{error}</p>}
    </div>
  );
};

export default Input;
