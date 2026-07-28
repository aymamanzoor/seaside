import { useState } from "react";
import { useNavigate } from "react-router-dom"; // 1. Import useNavigate

import background from "../assets/background.png";
import message from "../assets/message.png";
import view from "../assets/view.png";
import cross from "../assets/cross.png";
import key from "../assets/key.png";
import castle from "../assets/castle.png";
import title from "../assets/title.png";

function Login() {
  const [email, setEmail] = useState("alma.lawson@example.com");
  const [password, setPassword] = useState("password123");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate(); // 2. Initialize hook

  const handleSubmit = (e) => {
    e.preventDefault();

    // Perform any auth/validation here
    
    // 3. Redirect to the /dashboard route defined in App.jsx
    navigate("/dashboard");
  };

  return (
    <div
      className="relative min-h-screen flex justify-center items-center bg-cover bg-center"
      style={{ backgroundImage: `url(${background})` }}
    >
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Logo container */}
      <div className="absolute top-8 left-8 z-20">
        <div className="relative h-[104px] w-[104px] overflow-hidden rounded-[20px] bg-[#3DDED0] shadow-md border border-black/10">
          <img
            src={castle}
            alt="Castle Logo"
            className="absolute top-2 left-1/2 -translate-x-1/2 z-10 h-[58px] w-auto object-contain"
          />
          <div className="absolute bottom-0 inset-x-0 h-[38px] bg-[#FF9E33] rounded-b-[18px] flex items-center justify-center z-20">
            <img
              src={title}
              alt="Seaside Vouchers"
              className="h-[30px] w-auto object-contain"
            />
          </div>
        </div>
      </div>

      {/* Login Form Container */}
      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-[90%] max-w-[367px] bg-[#3DDED0]/80 backdrop-blur-sm border border-white/20 rounded-2xl p-6 shadow-xl"
      >
        <h1 className="font-sans text-2xl mb-6 text-white font-bold text-center">
          Login
        </h1>

        <div className="space-y-4">
          {/* Email Field */}
          <div className="flex flex-col gap-1">
            <label className="font-sans text-sm font-medium tracking-wide text-white">
              Email Address
            </label>
            <div className="relative flex items-center">
              <img
                src={message}
                alt=""
                className="absolute left-3.5 h-4 w-4 object-contain pointer-events-none"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@mail.com"
                className="w-full h-[38px] pl-10 pr-10 rounded-lg border border-white/60 bg-transparent text-white placeholder-white/60 outline-none focus:border-white transition-colors"
              />
              {email && (
                <button
                  type="button"
                  onClick={() => setEmail("")}
                  aria-label="Clear email input"
                  className="absolute right-3.5 hover:opacity-80 transition-opacity"
                >
                  <img src={cross} alt="Clear" className="h-3 w-3" />
                </button>
              )}
            </div>
          </div>

          {/* Password Field */}
          <div className="flex flex-col gap-1">
            <label className="font-sans text-sm font-medium tracking-wide text-white">
              Password
            </label>
            <div className="relative flex items-center">
              <img
                src={key}
                alt=""
                className="absolute left-3.5 h-4 w-4 object-contain pointer-events-none"
              />
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-[38px] pl-10 pr-10 rounded-lg border border-white/60 bg-transparent text-white placeholder-white/60 outline-none focus:border-white transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3.5 hover:opacity-80 transition-opacity"
              >
                <img src={view} alt="Toggle visibility" className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="mt-8 flex justify-center">
          <button
            type="submit"
            className="w-1/2 h-[40px] bg-[#FE9D33] hover:bg-[#e88c24] text-white font-medium rounded-lg shadow transition-colors"
          >
            Login
          </button>
        </div>
      </form>
    </div>
  );
}

export default Login;
