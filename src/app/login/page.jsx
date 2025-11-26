"use client";

import React, { useState, useContext } from "react";
import { FcGoogle } from "react-icons/fc";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import Link from "next/link";
import toast from "react-hot-toast";
import { AuthContext } from "@/provider/AuthContext";
import { useRouter } from "next/navigation";

const Login = () => {
  const { signIn, googleLogin } = useContext(AuthContext);
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const togglePassword = () => setShowPassword(!showPassword);

  const handleLogin = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.pass.value;

    try {
      await signIn(email, password);
      toast.success("Login Successful!");
      e.target.reset();
      router.push("/"); // Redirect to homepage or dashboard
    } catch (error) {
      console.log("LOGIN ERROR:", error);
      toast.error(error.code || error.message);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await googleLogin();
      toast.success("Logged in successfully!");
      router.push("/"); // Redirect after Google login
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-[#f3f4f6] px-4 py-10">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">

        {/* LEFT SECTION — House Theme */}
        <div className="md:w-1/2 w-full bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-10 md:p-16 flex flex-col justify-center items-center text-center">
          <div className="text-5xl mb-6">🏡</div>
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            Welcome Back to HomeRent
          </h2>
          <p className="text-base md:text-lg opacity-90 max-w-xs">
            Find your perfect home, apartment, or room. Log in to continue your
            house hunting journey.
          </p>
        </div>

        {/* RIGHT SECTION — Login Form */}
        <div className="md:w-1/2 w-full p-8 md:p-14">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">
            Login to Your Account
          </h2>

          <form onSubmit={handleLogin} className="space-y-4">
            {/* Email */}
            <div>
              <label className="font-semibold">Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                className="w-full border rounded-lg px-4 py-3 mt-1 outline-none"
                required
              />
            </div>

            {/* Password */}
            <div className="relative">
              <label className="font-semibold">Password</label>
              <input
                type={showPassword ? "text" : "password"}
                name="pass"
                placeholder="Enter your password"
                className="w-full border rounded-lg px-4 py-3 mt-1 outline-none"
                required
              />
              <button
                type="button"
                onClick={togglePassword}
                className="absolute right-3 top-[55%] transform -translate-y-1/2 text-gray-600"
              >
                {showPassword ? <AiOutlineEyeInvisible size={22} /> : <AiOutlineEye size={22} />}
              </button>
            </div>

            {/* Forgot Password */}
            <div className="flex justify-end">
              <Link href="/reset" className="text-sm hover:underline text-blue-600">
                Forgot password?
              </Link>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg text-lg font-semibold shadow-md hover:bg-blue-700 transition"
            >
              Login
            </button>
          </form>

          {/* Google Login */}
          <button
            onClick={handleGoogleLogin}
            className="w-full border py-3 rounded-lg mt-6 flex items-center justify-center gap-3 text-lg hover:bg-gray-50 transition"
          >
            <FcGoogle /> Login with Google
          </button>

          <p className="mt-6 text-center">
            Don't have an account?{" "}
            <Link href="/register" className="text-blue-600 font-semibold">
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
