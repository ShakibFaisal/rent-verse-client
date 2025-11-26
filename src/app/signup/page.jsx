"use client";

import React, { useState, useContext } from "react";
import { FcGoogle } from "react-icons/fc";
import { AuthContext } from "@/provider/AuthContext";
import toast from "react-hot-toast";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import Link from "next/link";
import { useRouter } from "next/navigation";

const Register = () => {
  const [error, setError] = useState("");
  const { createUserEP, googleLogin, updateUser } = useContext(AuthContext);
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const togglePassword = () => setShowPassword(!showPassword);

  const handleform = async (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const photo = e.target.photo.value;
    const email = e.target.email.value;
    const password = e.target.pass.value;

    setError("");

    // Validation
    if (password.length < 6) {
      return setError("Password must be at least 6 characters long");
    }
    if (!/[A-Z]/.test(password)) {
      return setError("Password must contain at least one uppercase letter");
    }
    if (!/[a-z]/.test(password)) {
      return setError("Password must contain at least one lowercase letter");
    }

    try {
      await createUserEP(email, password);
      await updateUser(name, photo);
      toast.success("Registered Successfully!");
      router.push("/");
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleGoogle = async () => {
    try {
      await googleLogin();
      toast.success("Login Successful!");
      router.push("/");
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-[#f3f4f6] px-4 py-10">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">

        {/* LEFT SECTION — House Theme */}
        <div className="md:w-1/2 w-full bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-10 md:p-16 flex flex-col justify-center items-center text-center">
          <div className="text-5xl mb-6">🏠</div>
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            Create Your HomeRent Account
          </h2>
          <p className="text-base md:text-lg opacity-90 max-w-xs">
            Register now and start exploring hundreds of homes, apartments and
            rooms available for rent.
          </p>
        </div>

        {/* RIGHT SECTION — Form */}
        <div className="md:w-1/2 w-full p-8 md:p-14">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">
            Create Your Account
          </h2>

          <form onSubmit={handleform} className="space-y-4">
            {/* Name */}
            <div>
              <label className="font-semibold">Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Your name"
                className="w-full border rounded-lg px-4 py-3 mt-1 outline-none"
                required
              />
            </div>

            {/* Photo */}
            <div>
              <label className="font-semibold">Photo URL</label>
              <input
                type="text"
                name="photo"
                placeholder="Profile Image URL"
                className="w-full border rounded-lg px-4 py-3 mt-1 outline-none"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="font-semibold">Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter email"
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
                placeholder="Create a strong password"
                className="w-full border rounded-lg px-4 py-3 mt-1 outline-none"
                required
              />

              <button
                type="button"
                onClick={togglePassword}
                className="absolute right-3 top-[55%] -translate-y-1/2 text-gray-600"
              >
                {showPassword ? <AiOutlineEyeInvisible size={22} /> : <AiOutlineEye size={22} />}
              </button>
            </div>

            {/* Error Message */}
            {error && <p className="text-red-600 text-sm">{error}</p>}

            {/* Register Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg text-lg font-semibold shadow-md hover:bg-blue-700 transition"
            >
              Register
            </button>
          </form>

          {/* Google Login */}
          <button
            onClick={handleGoogle}
            className="w-full border py-3 rounded-lg mt-6 flex items-center justify-center gap-3 text-lg hover:bg-gray-50 transition"
          >
            <FcGoogle /> Register with Google
          </button>

          <p className="mt-6 text-center">
            Already have an account?{" "}
            <Link href="/login" className="text-blue-600 font-semibold">
              Login Now
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
