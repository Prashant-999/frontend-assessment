import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, School } from "lucide-react";
import { Input } from "../components/Input";
import { Button } from "../components/Button";

export const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
    general?: string;
  }>({});

  const validateEmail = (email: string) => {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
      );
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { email?: string; password?: string; general?: string } =
      {};

    if (!email) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(email)) {
      newErrors.email = "Invalid email format";
    }

    if (!password) {
      newErrors.password = "Password is required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (email === "admin@example.com" && password === "Admin@123") {
      navigate("/dashboard");
    } else {
      setErrors({ general: "Incorrect email or password" });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-100 p-8 md:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex flex-col items-center mb-8">
          <img
            src="/logo.jpg"
            style={{ width: "141px", height: "43px", maxWidth: "auto" }}
          />
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          {errors.general && (
            <div className="p-3 bg-red-50 border border-red-100 text-red-600 text-sm rounded-md text-center">
              {errors.general}
            </div>
          )}

          <Input
            placeholder="Email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors({ ...errors, email: undefined, general: undefined });
            }}
            error={errors.email}
          />

          <Input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setErrors({ ...errors, password: undefined, general: undefined });
            }}
            error={errors.password}
            icon={
              showPassword ? (
                <EyeOff size={18} onClick={() => setShowPassword(false)} />
              ) : (
                <Eye size={18} onClick={() => setShowPassword(true)} />
              )
            }
          />

          <div className="flex items-center justify-between text-xs">
            <label className="flex items-center gap-2 text-gray-500 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span>Remember me</span>
            </label>
            <button
              type="button"
              className="text-blue-600 hover:underline font-medium"
            >
              Can't log in
            </button>
          </div>

          <Button type="submit" className="w-full">
            Continue
          </Button>
        </form>
      </div>

      <p className="mt-8 text-[10px] text-gray-400">
        By proceeding, you agree to our{" "}
        <button className="text-blue-600 hover:underline">
          Privacy Policy
        </button>{" "}
        and{" "}
        <button className="text-blue-600 hover:underline">
          Terms & Conditions
        </button>
      </p>
    </div>
  );
};
