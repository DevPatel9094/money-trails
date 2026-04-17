import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import money_trails from '../assets/money_trails.png';

export default function ForgotPassword() {
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm();

  const email = watch("email");

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      if (!isOtpSent) {
        // Send OTP
        const res = await axios.post("/user/forgot-password", { email: data.email });
        toast.success(res.data.message);
        setIsOtpSent(true);
      } else {
        // Verify OTP
        const res = await axios.post("/user/verify-otp", { 
          email: data.email, 
          otp: data.otp 
        });
        toast.success(res.data.message);
        // Navigate to reset password page with email in state
        navigate("/resetpassword", { state: { email: data.email } });
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* LEFT SIDE IMAGE */}
      <div className="hidden md:flex w-1/2 h-screen">
        <img
          src={money_trails}
          alt="Password recovery"
          className="object-cover w-full h-full"
        />
      </div>

      {/* RIGHT SIDE FORM */}
      <div className="flex items-center justify-center w-full md:w-1/2 px-6">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold mb-2">Forgot Password?</h2>
          <p className="text-gray-500 mb-6">
            {isOtpSent 
              ? "Check your email for the OTP code" 
              : "Enter your email to receive a password reset OTP"}
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* EMAIL */}
            <div>
              <input
                type="email"
                placeholder="Email Address"
                disabled={isOtpSent}
                className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 ${isOtpSent ? 'bg-gray-100' : ''}`}
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Invalid email address"
                  }
                })}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>

            {/* OTP - only shows when isOtpSent is true */}
            {isOtpSent && (
              <div className="animate-fade-in">
                <input
                  type="text"
                  placeholder="Enter 6-digit OTP"
                  className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  {...register("otp", {
                    required: "OTP is required",
                    minLength: { value: 6, message: "OTP must be 6 digits" },
                    maxLength: { value: 6, message: "OTP must be 6 digits" }
                  })}
                />
                {errors.otp && (
                  <p className="text-red-500 text-sm mt-1">{errors.otp.message}</p>
                )}
              </div>
            )}

            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 transition disabled:bg-blue-300"
            >
              {loading ? "Processing..." : (isOtpSent ? "Verify OTP" : "Send OTP")}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-600">
            Remembered your password?{" "}
            <button 
              onClick={() => navigate("/")}
              className="text-indigo-600 font-medium hover:underline"
            >
              Back to Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
