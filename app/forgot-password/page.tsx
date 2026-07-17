"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Mail, 
  Lock, 
  CheckCircle, 
  Sparkles, 
  Loader2, 
  ArrowRight, 
  ArrowLeft, 
  ShieldAlert,
  Eye,
  EyeOff
} from "lucide-react";
import Link from "next/link";
import Logo from "../../components/Logo";
import { authService } from "../../lib/api";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [resetToken, setResetToken] = useState("");

  // Visibility toggles
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Loading/Success states
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Timer states
  const [countdown, setCountdown] = useState(60);
  const [timerActive, setTimerActive] = useState(false);

  // State to track focused inputs for icon highlights
  const [focusedField, setFocusedField] = useState<string | null>(null);

  // Handle OTP resend cooldown timer
  useEffect(() => {
    if (!timerActive) return;
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          setTimerActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timerActive]);

  // Step 1: Send OTP
  const handleSendOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!email) {
      setErrorMsg("Please enter your email address.");
      return;
    }
    setErrorMsg("");
    setIsLoading(true);

    try {
      const response = await authService.forgotPassword(email);
      setIsLoading(false);
      
      if (response.success) {
        setStep(2);
        setCountdown(60);
        setTimerActive(true);
        setIsSuccess(true);
        setSuccessMsg(response.message || "Verification OTP sent to your email!");
        setTimeout(() => {
          setIsSuccess(false);
        }, 3000);
      } else {
        setErrorMsg(response.message || "Failed to send verification code.");
      }
    } catch (err) {
      setIsLoading(false);
      const errMsg = err && typeof err === "object" && "message" in err
        ? String((err as { message: string }).message)
        : "The email address is not registered or an error occurred.";
      setErrorMsg(errMsg);
    }
  };

  const handleOtpChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, ""); // restrict to numeric digits only
    if (value.length <= 6) {
      setOtp(value);
    }
  };

  // Step 2: Verify OTP
  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== 6) {
      setErrorMsg("Please enter a valid 6-digit verification code.");
      return;
    }
    setErrorMsg("");
    setIsLoading(true);

    try {
      const response = await authService.verifyOtp(email, otp);
      setIsLoading(false);

      if (response.success && response.data?.resetToken) {
        setResetToken(response.data.resetToken);
        setStep(3);
        setIsSuccess(true);
        setSuccessMsg("OTP verified successfully! Please configure your new password.");
        setTimeout(() => {
          setIsSuccess(false);
        }, 3000);
      } else {
        setErrorMsg(response.message || "Invalid or expired verification code.");
      }
    } catch (err) {
      setIsLoading(false);
      const errMsg = err && typeof err === "object" && "message" in err
        ? String((err as { message: string }).message)
        : "Invalid or expired verification code.";
      setErrorMsg(errMsg);
    }
  };

  // Step 3: Reset Password
  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password || !confirmPassword) {
      setErrorMsg("Please fill in both password fields.");
      return;
    }
    if (password.length < 6) {
      setErrorMsg("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match.");
      return;
    }
    if (!resetToken) {
      setErrorMsg("Security session expired. Please restart the forgot password process.");
      return;
    }

    setErrorMsg("");
    setIsLoading(true);

    try {
      const response = await authService.resetPassword({
        token: resetToken,
        password: password
      });
      setIsLoading(false);

      if (response.success) {
        setIsSuccess(true);
        setSuccessMsg(response.message || "Password reset successfully! Redirecting to login...");
        setTimeout(() => {
          router.push("/auth");
        }, 2500);
      } else {
        setErrorMsg(response.message || "Failed to reset password.");
      }
    } catch (err) {
      setIsLoading(false);
      const errMsg = err && typeof err === "object" && "message" in err
        ? String((err as { message: string }).message)
        : "Failed to reset password. Please try again.";
      setErrorMsg(errMsg);
    }
  };

  const isButtonDisabled = isLoading || 
    (step === 1 && !email) || 
    (step === 2 && otp.length !== 6) ||
    (step === 3 && (!password || !confirmPassword || password !== confirmPassword));

  // Focus glow classes
  const activeFocusClass = "focus-within:border-red-500/60 focus-within:shadow-[0_0_20px_rgba(239,68,68,0.1)]";

  const activeIconClass = (fieldName: string) => {
    return focusedField === fieldName ? "text-red-400" : "text-slate-500";
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#050811] px-4 py-16 relative overflow-hidden select-none">
      
      {/* Blurred Hardware Workspace Background Image */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center filter blur-[4px] scale-105 opacity-[0.65]"
          style={{ backgroundImage: "url('/image/auth_background.png')" }}
        />
        {/* Dark overlay grid overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/20 via-slate-950/45 to-slate-950/75 pointer-events-none" />
        {/* Grid Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff01_1px,transparent_1px),linear-gradient(to_bottom,#ffffff01_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      </div>

      {/* Dynamic Red/Violet Ambient Glow behind the card */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full pointer-events-none z-0">
        <motion.div
          animate={{
            scale: [1, 1.12, 1],
            opacity: [0.15, 0.25, 0.15]
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full filter blur-[110px] pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(239, 68, 68, 0.22) 0%, rgba(99, 102, 241, 0.05) 70%, transparent 100%)"
          }}
        />
      </div>

      {/* Outer wrapper */}
      <div className="w-full max-w-md relative z-10">
        
        {/* Top Logo Branding */}
        <div className="flex flex-col items-center mb-8">
          <Logo className="h-9 w-auto" showText={true} textSize="text-2xl" />
          <p className="text-[9px] text-slate-500 font-extrabold uppercase tracking-widest mt-2">
            Surat&apos;s HP & Canon Service Hub
          </p>
        </div>

        {/* Frosted Glass Reset Card */}
        <div className="backdrop-blur-xl p-8 rounded-[32px] border border-white/10 bg-[#080d1a]/50 shadow-[0_25px_60px_rgba(0,0,0,0.7)] relative transition-all duration-500 shadow-red-500/10">
          
          {/* Top Red Glow strip */}
          <div className="absolute top-0 left-12 right-12 h-[2px] blur-[1px] bg-gradient-to-r from-transparent via-red-500/40 to-transparent rounded-full" />

          {/* Card Header & Link Back */}
          <div className="flex items-center justify-between mb-6 border-b border-white/5 pb-4">
            <h2 className="text-base font-black text-white flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-red-400" />
              <span>Password Reset</span>
            </h2>
            <Link
              href="/auth"
              className="text-[10px] font-black uppercase tracking-wider text-slate-400 hover:text-red-400 flex items-center gap-1 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Sign In
            </Link>
          </div>

          {/* Step Progress indicators */}
          {!isLoading && !isSuccess && (
            <div className="flex items-center justify-between mb-8 px-2">
              {/* Step 1 */}
              <div className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                  step >= 1 
                    ? "bg-red-500 text-slate-950 scale-105 shadow-md shadow-red-500/20 font-black"
                    : "bg-slate-950 border border-white/10 text-slate-500"
                }`}>
                  1
                </div>
                <span className="text-[9px] uppercase tracking-wider font-extrabold mt-1.5 text-slate-500">
                  Email
                </span>
              </div>
              <div className={`flex-1 h-[2px] mx-2 -mt-4 transition-all duration-300 ${
                step >= 2 ? "bg-red-500" : "bg-white/5"
              }`} />
              
              {/* Step 2 */}
              <div className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                  step >= 2 
                    ? "bg-red-500 text-slate-950 scale-105 shadow-md shadow-red-500/20 font-black"
                    : "bg-slate-950 border border-white/10 text-slate-500"
                }`}>
                  2
                </div>
                <span className="text-[9px] uppercase tracking-wider font-extrabold mt-1.5 text-slate-500">
                  Verify
                </span>
              </div>
              <div className={`flex-1 h-[2px] mx-2 -mt-4 transition-all duration-300 ${
                step >= 3 ? "bg-red-500" : "bg-white/5"
              }`} />
              
              {/* Step 3 */}
              <div className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                  step >= 3 
                    ? "bg-red-500 text-slate-950 scale-105 shadow-md shadow-red-500/20 font-black"
                    : "bg-slate-950 border border-white/10 text-slate-500"
                }`}>
                  3
                </div>
                <span className="text-[9px] uppercase tracking-wider font-extrabold mt-1.5 text-slate-500">
                  Reset
                </span>
              </div>
            </div>
          )}

          {/* Transition states wrapper */}
          <AnimatePresence mode="wait">
            {isLoading ? (
              /* Loading Spinner Card */
              <motion.div
                key="loading"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="py-14 text-center space-y-4"
              >
                <Loader2 className="w-8 h-8 text-red-400 animate-spin mx-auto" />
                <h3 className="text-xs font-bold text-slate-450">
                  {step === 1 ? "Sending verification code..." : step === 2 ? "Validating security OTP..." : "Updating security configurations..."}
                </h3>
              </motion.div>
            ) : isSuccess ? (
              /* Success Panel */
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="py-10 text-center space-y-4"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.2, 1] }}
                  className="w-14 h-14 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/20"
                >
                  <CheckCircle className="w-8 h-8" />
                </motion.div>
                <h3 className="text-base font-black text-white">
                  Success!
                </h3>
                <p className="text-xs text-slate-400 max-w-xs mx-auto leading-relaxed font-semibold">
                  {successMsg}
                </p>
              </motion.div>
            ) : (
              /* Inputs form steps panels */
              <motion.div
                key={`stepForm-${step}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                {errorMsg && (
                  <div className="mb-4 p-3.5 bg-red-500/10 border border-red-500/25 rounded-2xl text-xs text-red-450 font-bold flex items-start gap-2">
                    <ShieldAlert className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* Step 1: Input Email */}
                {step === 1 && (
                  <form onSubmit={handleSendOtp} className="space-y-5">
                    <p className="text-xs text-slate-450 font-semibold leading-relaxed">
                      Enter your registered email address below. We will dispatch a 6-digit OTP verification code to reset your password.
                    </p>

                    <div className={`relative rounded-2xl border border-white/5 bg-slate-950/80 flex items-center transition-all duration-300 ${activeFocusClass}`}>
                      <Mail className={`w-4 h-4 ml-4 absolute pointer-events-none transition-colors duration-200 ${activeIconClass("email")}`} />
                      <input
                        type="email"
                        placeholder="Email Address"
                        required
                        value={email}
                        onFocus={() => setFocusedField("email")}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-transparent text-xs font-semibold focus:outline-none text-white transition-all placeholder-slate-600"
                      />
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.015 }}
                      whileTap={{ scale: 0.985 }}
                      type="submit"
                      disabled={isButtonDisabled}
                      className="w-full py-4 text-slate-950 font-black rounded-2xl text-xs uppercase tracking-widest transition-colors shadow-md mt-4 flex items-center justify-center gap-1.5 hover:shadow-lg cursor-pointer bg-white hover:bg-slate-200 disabled:opacity-55"
                    >
                      <span>Send OTP Code</span>
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </form>
                )}

                {/* Step 2: Input Verification OTP Code */}
                {step === 2 && (
                  <form onSubmit={handleVerifyOtp} className="space-y-5">
                    <p className="text-xs text-slate-450 font-semibold leading-relaxed">
                      Enter the 6-digit verification code sent to <span className="text-red-400 font-bold">{email}</span>.
                    </p>

                    <div className={`relative rounded-2xl border border-white/5 bg-slate-950/80 flex items-center transition-all duration-300 ${activeFocusClass}`}>
                      <Lock className={`w-4 h-4 ml-4 absolute pointer-events-none transition-colors duration-200 ${activeIconClass("otp")}`} />
                      <input
                        type="text"
                        placeholder="6-Digit Verification Code"
                        required
                        maxLength={6}
                        value={otp}
                        onFocus={() => setFocusedField("otp")}
                        onBlur={() => setFocusedField(null)}
                        onChange={handleOtpChange}
                        className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-transparent text-xs font-semibold focus:outline-none text-white transition-all placeholder-slate-600"
                      />
                    </div>

                    <div className="flex items-center justify-between text-[9px] font-black uppercase tracking-widest">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="text-slate-500 hover:text-white transition-colors cursor-pointer"
                      >
                        Change Email
                      </button>
                      {timerActive ? (
                        <span className="text-slate-500">Resend in {countdown}s</span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleSendOtp()}
                          className="text-red-400 hover:underline cursor-pointer"
                        >
                          Resend Code
                        </button>
                      )}
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.015 }}
                      whileTap={{ scale: 0.985 }}
                      type="submit"
                      disabled={isButtonDisabled}
                      className="w-full py-4 text-slate-950 font-black rounded-2xl text-xs uppercase tracking-widest transition-colors shadow-md mt-4 flex items-center justify-center gap-1.5 hover:shadow-lg cursor-pointer bg-white hover:bg-slate-200 disabled:opacity-55"
                    >
                      <span>Verify Code</span>
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </form>
                )}

                {/* Step 3: Input New Reset Passwords */}
                {step === 3 && (
                  <form onSubmit={handleResetPassword} className="space-y-5">
                    <p className="text-xs text-slate-450 font-semibold leading-relaxed">
                      Verification complete! Create a strong, new security password for your account.
                    </p>

                    <div className="space-y-4">
                      {/* Password field */}
                      <div className={`relative rounded-2xl border border-white/5 bg-slate-950/80 flex items-center transition-all duration-300 ${activeFocusClass}`}>
                        <Lock className={`w-4 h-4 ml-4 absolute pointer-events-none transition-colors duration-200 ${activeIconClass("password")}`} />
                        <input
                          type={showPassword ? "text" : "password"}
                          placeholder="New Password"
                          required
                          value={password}
                          onFocus={() => setFocusedField("password")}
                          onBlur={() => setFocusedField(null)}
                          onChange={(e) => setPassword(e.target.value)}
                          className="w-full pl-11 pr-12 py-3.5 rounded-2xl bg-transparent text-xs font-semibold focus:outline-none text-white transition-all placeholder-slate-600"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 text-slate-500 hover:text-slate-350 transition-colors"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>

                      {/* Confirm Password field */}
                      <div className={`relative rounded-2xl border border-white/5 bg-slate-950/80 flex items-center transition-all duration-300 ${activeFocusClass}`}>
                        <Lock className={`w-4 h-4 ml-4 absolute pointer-events-none transition-colors duration-200 ${activeIconClass("confirmPassword")}`} />
                        <input
                          type={showConfirmPassword ? "text" : "password"}
                          placeholder="Confirm New Password"
                          required
                          value={confirmPassword}
                          onFocus={() => setFocusedField("confirmPassword")}
                          onBlur={() => setFocusedField(null)}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          className="w-full pl-11 pr-12 py-3.5 rounded-2xl bg-transparent text-xs font-semibold focus:outline-none text-white transition-all placeholder-slate-600"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-4 text-slate-500 hover:text-slate-350 transition-colors"
                        >
                          {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.015 }}
                      whileTap={{ scale: 0.985 }}
                      type="submit"
                      disabled={isButtonDisabled}
                      className="w-full py-4 text-slate-950 font-black rounded-2xl text-xs uppercase tracking-widest transition-colors shadow-md mt-4 flex items-center justify-center gap-1.5 hover:shadow-lg cursor-pointer bg-white hover:bg-slate-200 disabled:opacity-55"
                    >
                      <span>Reset Password</span>
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </form>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
