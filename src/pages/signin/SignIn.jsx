import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import PasswordField from "../../components/ui/PasswordField";
import Input from "../../components/ui/Input";

const SignIn = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulated API Call
    setTimeout(() => {
      setIsLoading(false);
      console.log("Signed in with:", formData);
      // alert("Signed in successfully!");
    }, 1500);
  };

  return (
    <>
      {/* 3. Main Content Canvas */}
      <main className="relative z-10 flex-grow flex items-center justify-center px-4 pb-12 max-w-[1310px] w-full mx-auto">
        <div className="w-full max-w-[440px] z-1">
          {/* Auth Card */}
          <div className="bg-white rounded-[32px] p-8 md:p-10 shadow-2xl shadow-black/5 border border-[#eae6f4] transition-all duration-300">
            <div className="text-center mb-10">
              <h1 className="text-3xl font-bold text-[#1b1b24] mb-2">
                Welcome Back
              </h1>
              <p className="text-base text-[#464555]">
                Sign in to your luxury marketplace account
              </p>
            </div>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <Input
                icon={Mail}
                placeholder={"John@example.com"}
                value={formData?.email}
                label={"Email Address"}
                onChange={handleInputChange}
              />
              <PasswordField
                value={formData?.password}
                onChange={handleInputChange}
                helperText="Minimum 8 characters required"
              />

              {/* Sign In Button */}
              <button
                className="w-full h-14 bg-[#3525cd] text-white text-sm font-bold rounded-xl shadow-lg shadow-[#3525cd]/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 mt-4 flex items-center justify-center disabled:opacity-70"
                type="submit"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="material-symbols-outlined animate-spin">
                    progress_activity
                  </span>
                ) : (
                  "Sign In"
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-10 flex items-center">
              <div className="flex-grow border-t border-[#c7c4d8]"></div>
              <span className="mx-4 text-[10px] text-[#c7c4d8] uppercase tracking-widest font-bold">
                or continue with
              </span>
              <div className="flex-grow border-t border-[#c7c4d8]"></div>
            </div>

            {/* Social Logins */}
            <div className="grid grid-cols-2 gap-4">
              <button
                className="flex items-center justify-center h-12 border border-[#c7c4d8] rounded-xl bg-white hover:bg-gray-50 transition-colors active:scale-95"
                type="button"
              >
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  ></path>
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  ></path>
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                    fill="#FBBC05"
                  ></path>
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  ></path>
                </svg>
                <span className="text-sm font-bold">Google</span>
              </button>
              <button
                className="flex items-center justify-center h-12 border border-[#c7c4d8] rounded-xl bg-white hover:bg-gray-50 transition-colors active:scale-95"
                type="button"
              >
                <svg
                  className="w-5 h-5 mr-2"
                  fill="#1877F2"
                  viewBox="0 0 24 24"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path>
                </svg>
                <span className="text-sm font-bold">Facebook</span>
              </button>
            </div>

            <div className="mt-10 text-center">
              <p className="text-sm text-[#464555]">
                Don't have an account?
                <NavLink
                  className="text-[#3525cd] font-bold hover:underline ml-1"
                  to="/sign-up"
                >
                  Join [COMPANY_NAME]
                </NavLink>
              </p>
            </div>
          </div>
        </div>
        {/* 4. Side Decoration (Desktop Only) */}
        <div className="hidden xl:block absolute z-0 top-1/2 right-12 -translate-y-1/2 w-[400px]">
          <div className="relative rounded-[40px] overflow-hidden aspect-[3/4] shadow-2xl rotate-3 scale-110">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBDiRkZGI9vBRmfLKkEdbM4qGld7QfEYpGsKbNOzJLQcIE3S9B8RQ7x-TMPvPUkTJfI_xzIuM6rLl3kCZvAKzUX925YpKb2K-ixOQ3aC_RAPXduQXpVDFxpNyyn0yG9tMH8896D8mCi6hqufKwKYeVhyNWl-4KiwB1mYnF1zpnkvEIg-dSuq0Q47UjTWnIJcqGqwmVQXhOOp_aCWpKXJfYaTxXiSya8qJYCHFA_1TC07_q_K1JMqqLFNvbeYfSeZH4QvjWEXROltk4')",
              }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-10">
              <div>
                <h2 className="text-white text-2xl font-bold mb-2">
                  Curated for You
                </h2>
                <p className="text-white/80 text-sm">
                  Join over 1M+ members discovering the finest artisanal
                  products globally.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Global CSS for animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .material-symbols-outlined {
          font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
          display: inline-block;
          vertical-align: middle;
        }
      `}</style>
    </>
  );
};

export default SignIn;
