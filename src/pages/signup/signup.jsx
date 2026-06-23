import React, { useState, useEffect } from "react";
import {
  Eye,
  EyeOff,
  User,
  Mail,
  Lock,
  Globe,
  Share2,
  Star,
} from "lucide-react";

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: "",
    terms: false,
  });

  // Floating effect for the branding image
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX - window.innerWidth / 2) * 0.01;
      const y = (e.clientY - window.innerHeight / 2) * 0.01;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  return (
    <main className="flex-grow flex items-center justify-center pt-24 pb-8 px-4">
      <div className="w-full max-w-[1200px] grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
        {/* Branding/Atmospheric Column */}
        <div className="hidden lg:flex flex-col justify-center pr-8">
          <h1 className="text-6xl font-bold text-[#1b1b24] leading-tight mb-4">
            Curating Excellence <br />
            <span className="text-[#3525cd]">Since 2024.</span>
          </h1>
          <p className="text-lg text-[#464555] max-w-md mb-8">
            Join an exclusive marketplace where craftsmanship meets modern
            commerce. Experience a seamless way to shop and sell premium goods.
          </p>

          <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-2xl">
            <img
              className="w-full h-full object-cover transition-transform duration-300"
              style={{
                transform: `translate(${mousePos.x}px, ${mousePos.y}px) scale(1.05)`,
              }}
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnxfgE4RP_UkY9oEKiAj574sb_RfOoCIeqLG-Iy0y9rxkkpyt4ki1tGwmHMA6RG6CdNSKMwSfc9ZIM-NecJzGvBvoQeFYu8_GP3fns1yTS3VIabd_Nq-baoRgqp8-Vzz7IiigMRxehR19OnF5rbkE89rhFpQmGHhw4N8q-eFW8UENfyAVCdUYOJbHM0SFXfLowpjk9X0wJBK_ihRIkKheWkfkDDTMgtRJhZjl3NeNLGy_6Sj61MayPu_0DmlvsqHKdmqUa1qsu09o"
              alt="Luxury Interior"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            <div className="absolute bottom-8 left-8 text-white">
              <div className="flex gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} fill="white" />
                ))}
              </div>
              <p className="text-base italic font-medium">
                "The standard for luxury marketplaces. Every interaction feels
                intentional."
              </p>
              <p className="text-xs mt-1 uppercase tracking-widest opacity-80">
                Julian V. | Verified Buyer
              </p>
            </div>
          </div>
        </div>

        {/* Registration Form Column */}
        <div className="flex justify-center">
          <div className="w-full max-w-md bg-white rounded-2xl p-8 md:p-10 shadow-lg border border-[#e4e1ee]">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-[#1b1b24] mb-2">
                Create Account
              </h2>
              <p className="text-[#464555]">
                Join our curated community today.
              </p>
            </div>

            <form className="space-y-4" onSubmit={handleSubmit}>
              {/* Full Name */}
              <div className="space-y-1">
                <label
                  className="text-sm font-medium text-[#464555]"
                  htmlFor="full_name"
                >
                  Full Name
                </label>
                <div className="relative flex items-center group">
                  <User className="absolute left-3 text-[#777587]" size={20} />
                  <input
                    className="w-full h-12 pl-10 pr-4 bg-[#fcf8ff] border border-[#c7c4d8] rounded-xl outline-none focus:border-[#3525cd] focus:ring-1 focus:ring-[#3525cd] transition-all"
                    id="full_name"
                    name="full_name"
                    type="text"
                    placeholder="John Doe"
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1">
                <label
                  className="text-sm font-medium text-[#464555]"
                  htmlFor="email"
                >
                  Email Address
                </label>
                <div className="relative flex items-center">
                  <Mail className="absolute left-3 text-[#777587]" size={20} />
                  <input
                    className="w-full h-12 pl-10 pr-4 bg-[#fcf8ff] border border-[#c7c4d8] rounded-xl outline-none focus:border-[#3525cd] focus:ring-1 focus:ring-[#3525cd] transition-all"
                    id="email"
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1">
                <label
                  className="text-sm font-medium text-[#464555]"
                  htmlFor="password"
                >
                  Password
                </label>
                <div className="relative flex items-center">
                  <Lock className="absolute left-3 text-[#777587]" size={20} />
                  <input
                    className="w-full h-12 pl-10 pr-12 bg-[#fcf8ff] border border-[#c7c4d8] rounded-xl outline-none focus:border-[#3525cd] focus:ring-1 focus:ring-[#3525cd] transition-all"
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    onChange={handleInputChange}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 text-[#777587] hover:text-[#1b1b24] transition-colors"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                <p className="text-[11px] text-[#464555] mt-1">
                  Minimum 8 characters with a mix of letters and symbols.
                </p>
              </div>

              {/* Terms */}
              <div className="flex items-start gap-3 py-2">
                <input
                  className="mt-1 w-5 h-5 rounded border-[#c7c4d8] text-[#3525cd] focus:ring-[#3525cd]"
                  id="terms"
                  name="terms"
                  type="checkbox"
                  onChange={handleInputChange}
                />
                <label
                  className="text-xs text-[#464555] leading-tight"
                  htmlFor="terms"
                >
                  I agree to the{" "}
                  <a className="text-[#3525cd] hover:underline" href="#">
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a className="text-[#3525cd] hover:underline" href="#">
                    Privacy Policy
                  </a>
                  .
                </label>
              </div>

              {/* Submit Button */}
              <button
                className="w-full h-12 bg-[#3525cd] text-white font-bold rounded-xl shadow-lg hover:bg-[#3323cc] active:scale-95 transition-all duration-200"
                type="submit"
              >
                Create Free Account
              </button>

              <div className="relative py-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-[#c7c4d8]"></div>
                </div>
                <div className="relative flex justify-center text-xs uppercase tracking-widest">
                  <span className="bg-white px-2 text-[#777587]">
                    Or continue with
                  </span>
                </div>
              </div>

              {/* Social Buttons */}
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
            </form>

            <div className="mt-8 text-center md:hidden">
              <span className="text-sm text-[#464555]">
                Already have an account?
              </span>
              <a
                className="text-sm font-bold text-[#3525cd] ml-1"
                href="/login"
              >
                Log in
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Signup;
