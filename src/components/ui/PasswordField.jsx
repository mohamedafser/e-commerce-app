import React, { useState } from "react";
import Input from "./Input";
import { Lock, Eye, EyeOff } from "lucide-react";

const PasswordField = ({
  label = "Password",
  name = "password",
  value,
  onChange,
  placeholder = "••••••••",
  error,
  helperText,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Input
      label={label}
      name={name}
      type={showPassword ? "text" : "password"}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      icon={Lock}
      rightIcon={showPassword ? EyeOff : Eye}
      onRightIconClick={() => setShowPassword((prev) => !prev)}
      error={error}
      helperText={helperText}
    />
  );
};

export default PasswordField;
