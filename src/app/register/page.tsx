"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import supabase from '@/lib/supabase';
import Link from "next/link";
import PhoneInput from "@/components/PhoneInput"; 
import "@/app/register/register.css"; 

export default function RegisterPage() {
  const router = useRouter();

  // Form data state
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    age: "",
    gender: "",
    role: "",
    city: "",
  });

  // UI state
  const [error, setError] = useState("");
  const [otpSuccess, setOtpSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [verifyLoading, setVerifyLoading] = useState(false);

  // OTP state
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);

  // Resend timer state
  const [resendTimer, setResendTimer] = useState(0);
  const [canResend, setCanResend] = useState(true);

  // Countdown timer for OTP resend
  useEffect(() => {
    if (resendTimer <= 0) return;

    const interval = setInterval(() => {
      setResendTimer((prev) => {
        if (prev <= 1) {
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [resendTimer]);

  // Helper functions
  const startResendTimer = () => {
    setResendTimer(60);
    setCanResend(false);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
    if (error) setError("");
  };

  // Check if form is complete
  const isFormComplete =
    formData.name &&
    formData.phone &&
    formData.age &&
    formData.gender &&
    formData.role &&
    formData.city &&
    otpVerified;

  // OTP handlers
  const handleSendOTP = async () => {
    // Reset states
    setError("");
    setOtpSuccess("");
    setOtpVerified(false);
    setOtpLoading(true);

    // Validate phone number exists
    if (!formData.phone) {
      setError("Please enter your phone number first.");
      setOtpLoading(false);
      return;
    }

    // Validate phone number format
    const phoneRegex = /^\+91[6-9]\d{9}$/;
    if (!phoneRegex.test(formData.phone)) {
      setError("Please enter a valid Indian phone number (+91XXXXXXXXXX).");
      setOtpLoading(false);
      return;
    }

    try {
      // Check if phone number is already registered
      const { data: existingProfile } = await supabase
        .from("users")
        .select("id")
        .eq("phone", formData.phone)
        .single();

      if (existingProfile) {
        setError("Phone number already registered. Please log in.");
        setOtpLoading(false);
        return;
      }

      // Send OTP
      const { error: otpError } = await supabase.auth.signInWithOtp({
        phone: formData.phone,
      });

      if (otpError) {
        setError(otpError.message);
      } else {
        setOtpSent(true);
        setOtpSuccess("OTP sent successfully to your phone.");
        startResendTimer();
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setOtpLoading(false);
    }
  };

  const handleResendOTP = async () => {
    if (!canResend) return;
    
    // Reset states
    setError("");
    setOtpSuccess("");
    setOtpLoading(true);

    try {
      // Resend OTP
      const { error: otpError } = await supabase.auth.signInWithOtp({
        phone: formData.phone,
      });

      if (otpError) {
        setError(otpError.message);
      } else {
        setError("");
        setOtpSuccess("OTP resent successfully!");
        startResendTimer();
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setOtpLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
    // Reset states
    setError("");
    setOtpSuccess("");
    setVerifyLoading(true);

    // Validate OTP format
    if (!otp || otp.length < 4 || otp.length > 6) {
      setError("Please enter a valid OTP (4 to 6 digits).");
      setVerifyLoading(false);
      return;
    }

    try {
      // Verify OTP
      const { data, error: verifyError } = await supabase.auth.verifyOtp({
        phone: formData.phone,
        token: otp,
        type: "sms",
      });

      if (verifyError) {
        setError("Invalid OTP. Please try again.");
        setOtpVerified(false);
      } else {
        setOtpVerified(true);
        setOtpSuccess("OTP verified successfully!");
      }
    } catch (err) {
      setError("An unexpected error occurred during verification.");
      setOtpVerified(false);
    } finally {
      setVerifyLoading(false);
    }
  };

  // Registration handler
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Get current user session
      const {
        data: { user },
        error: sessionError,
      } = await supabase.auth.getUser();

      if (!user || sessionError) {
        setError("User session invalid. Please verify OTP again.");
        setLoading(false);
        return;
      }

      // Insert user data into database
      const { error: insertError } = await supabase.from("users").insert([
        {
          user_id: user.id,
          name: formData.name,
          phone: formData.phone,
          age: formData.age,
          gender: formData.gender,
          role: formData.role,
          city: formData.city,
        },
      ]);

      if (insertError) {
        setError("Error saving profile info. Please try again.");
      } else {
        router.push("/dashboard");
      }
    } catch (err) {
      setError("An unexpected error occurred during registration.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-900 min-h-screen flex items-center justify-center py-8">
      <div className="register-container">
        <h2>Register</h2>

        <form
          onSubmit={handleRegister}
          className="space-y-2"
          style={{ display: "flex", flexDirection: "column", gap: "20px" }}
        >
          {/* Full Name Input */}
          <input
            type="text"
            placeholder="Full Name"
            value={formData.name}
            onChange={(e) => handleInputChange("name", e.target.value)}
            required
            minLength={2}
            maxLength={50}
          />

          {/* Phone Input */}
          <PhoneInput
            value={formData.phone}
            onChange={(val) => handleInputChange("phone", val)}
            disabled={otpLoading || loading}
          />

          {/* Send OTP Button */}
          <button
            type="button"
            onClick={handleSendOTP}
            disabled={!formData.phone || otpLoading}
            className={otpLoading ? "loading" : ""}
          >
            {otpLoading ? "Sending OTP..." : "Send OTP to Phone"}
          </button>

          {/* OTP Verification Section */}
          {otpSent && (
            <div className="otp-section">
              {/* OTP Input */}
              <input
                type="text"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, "").slice(0, 6);
                  setOtp(value);
                  if (error) setError("");
                }}
                required
                maxLength={6}
                pattern="\d{4,6}"
              />

              {/* Verify OTP Button */}
              <button
                type="button"
                onClick={handleVerifyOTP}
                disabled={!otp || otp.length < 4 || otp.length > 6 || verifyLoading}
                className={verifyLoading ? "loading" : ""}
              >
                {verifyLoading ? "Verifying..." : "Verify OTP"}
              </button>
            
              {/* Resend OTP Section */}
              <div className="resend-section">
                <button 
                  type="button"
                  onClick={handleResendOTP} 
                  disabled={!canResend || otpLoading}
                  className="resend-btn"
                >
                  {canResend ? 'Resend OTP' : `Resend in ${resendTimer}s`}
                </button>
              </div>
            </div>
          )}

          {/* Age Dropdown */}
          <select
            value={formData.age}
            onChange={(e) => handleInputChange("age", e.target.value)}
            required
          >
            <option value="">Select Age</option>
            {Array.from({ length: 48 }, (_, i) => i + 13).map((age) => (
              <option key={age} value={age}>
                {age}
              </option>
            ))}
          </select>

          {/* Gender Dropdown */}
          <select
            value={formData.gender}
            onChange={(e) => handleInputChange("gender", e.target.value)}
            required
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>

          {/* Role/Category Dropdown */}
          <select
            value={formData.role}
            onChange={(e) => handleInputChange("role", e.target.value)}
            required
          >
            <option value="">Select Category</option>
            <option value="Student">Student</option>
            <option value="Employee">Employee</option>
            <option value="Employer">Employer</option>
            <option value="Other">Other</option>
          </select>

          {/* City Input */}
          <input
            type="text"
            placeholder="City"
            value={formData.city}
            onChange={(e) => handleInputChange("city", e.target.value)}
            required
            minLength={2}
            maxLength={50}
          />

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!isFormComplete || loading}
            className={loading ? "loading" : ""}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

          {/* Error Message */}
          {error && <p className="error">{error}</p>}

          {/* Success Message */}
          {otpSuccess && <p className="success">{otpSuccess}</p>}
        </form>

        {/* Login Link */}
        <p
          style={{
            marginTop: "0px",
            marginBottom: "20px",
            textAlign: "center",
            color: "rgba(255, 255, 255, 0.8)",
          }}
        >
          Already have an account?{" "}
          <Link
            href="/login"
            style={{ color: "#ff6666", textDecoration: "underline" }}
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
