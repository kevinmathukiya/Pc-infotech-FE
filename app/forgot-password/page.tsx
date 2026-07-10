"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Lock, CheckCircle, Sparkles, Loader2, ArrowRight, ArrowLeft, ShieldAlert } from "lucide-react";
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

  // Loading/Success states
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Timer states
  const [countdown, setCountdown] = useState(60);
  const [timerActive, setTimerActive] = useState(false);

  // Handle OTP resend cooldown timer
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (timerActive && countdown > 0) {
      interval = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    } else if (countdown === 0) {
      setTimerActive(false);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timerActive, countdown]);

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
    } catch (err: any) {
      setIsLoading(false);
      setErrorMsg(err.message || "The email address is not registered or an error occurred.");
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
    } catch (err: any) {
      setIsLoading(false);
      setErrorMsg(err.message || "Invalid or expired verification code.");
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
    } catch (err: any) {
      setIsLoading(false);
      setErrorMsg(err.message || "Failed to reset password. Please try again.");
    }
  };

  const isButtonDisabled = isLoading || 
    (step === 1 && !email) || 
    (step === 2 && otp.length !== 6) ||
    (step === 3 && (!password || !confirmPassword || password !== confirmPassword));

  return (
    <div className="flex items-center justify-center min-h-[90vh] bg-slate-50 dark:bg-[#0b0f17] px-4 py-16 relative overflow-hidden">
      {/* Premium animated decorative mesh shapes */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-10 left-10 w-96 h-96 bg-brand-blue/10 rounded-full filter blur-3xl opacity-60 pointer-events-none"
      />
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          x: [0, -40, 0],
          y: [0, 40, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-10 right-10 w-96 h-96 bg-brand-red/10 rounded-full filter blur-3xl opacity-60 pointer-events-none"
      />

      <div className="w-full max-w-md relative z-10">
        {/* Logo Banner */}
        <div className="flex flex-col items-center mb-8">
          <Logo className="h-10 w-auto" showText={true} textSize="text-2xl" />
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-2">
            Surat's HP & Canon Service Hub
          </p>
        </div>

        {/* Outer Card */}
        <div className="glass-panel p-8 rounded-[36px] border border-slate-200/50 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/60 shadow-2xl relative">
          
          <div className="flex items-center justify-between mb-6 border-b border-slate-200/40 dark:border-slate-800/40 pb-4">
            <h2 className="text-lg font-black text-slate-800 dark:text-white flex items-center gap-1.5">
              <Sparkles className="w-4.5 h-4.5 text-brand-red" />
              <span>Password Reset</span>
            </h2>
            <Link
              href="/auth"
              className="text-xs font-bold text-slate-500 hover:text-brand-blue dark:hover:text-brand-red flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Sign In
            </Link>
          </div>

          {/* Step Progress Bar */}
          <div className="flex items-center justify-between mb-8 px-2">
            <div className="flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                step >= 1 
                  ? "bg-brand-blue dark:bg-brand-red text-white scale-105 shadow-md"
                  : "bg-slate-250 dark:bg-slate-850 text-slate-400"
              }`}>
                1
              </div>
              <span className="text-[9px] uppercase tracking-wider font-extrabold mt-1.5 text-slate-400 dark:text-slate-500">
                Email
              </span>
            </div>
            <div className={`flex-1 h-[2px] mx-2 -mt-4 transition-all duration-300 ${
              step >= 2 ? "bg-brand-blue dark:bg-brand-red" : "bg-slate-200 dark:bg-slate-850"
            }`} />
            <div className="flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                step >= 2 
                  ? "bg-brand-blue dark:bg-brand-red text-white scale-105 shadow-md"
                  : "bg-slate-200 dark:bg-slate-800 text-slate-500"
              }`}>
                2
              </div>
              <span className="text-[9px] uppercase tracking-wider font-extrabold mt-1.5 text-slate-400 dark:text-slate-500">
                Verify
              </span>
            </div>
            <div className={`flex-1 h-[2px] mx-2 -mt-4 transition-all duration-300 ${
              step >= 3 ? "bg-brand-blue dark:bg-brand-red" : "bg-slate-200 dark:bg-slate-850"
            }`} />
            <div className="flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                step >= 3 
                  ? "bg-brand-blue dark:bg-brand-red text-white scale-105 shadow-md"
                  : "bg-slate-250 dark:bg-slate-850 text-slate-400"
              }`}>
                3
              </div>
              <span className="text-[9px] uppercase tracking-wider font-extrabold mt-1.5 text-slate-400 dark:text-slate-500">
                Reset
              </span>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="py-14 text-center space-y-4"
              >
                <Loader2 className="w-10 h-10 text-brand-blue dark:text-brand-red animate-spin mx-auto" />
                <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300">
                  {step === 1 ? "Sending verification code..." : step === 2 ? "Validating security OTP..." : "Updating security configurations..."}
                </h3>
              </motion.div>
            ) : isSuccess ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="py-12 text-center space-y-4"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.2, 1] }}
                  className="w-16 h-16 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto shadow-md border border-green-500/20"
                >
                  <CheckCircle className="w-9 h-9" />
                </motion.div>
                <h3 className="text-xl font-black text-slate-800 dark:text-white">
                  Success!
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 max-w-xs mx-auto leading-relaxed font-semibold">
                  {successMsg}
                </p>
              </motion.div>
            ) : (
              <motion.div
                key={`stepForm-${step}`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
              >
                {errorMsg && (
                  <div className="mb-4 p-3.5 bg-red-500/10 border border-red-500/20 rounded-2xl text-xs text-red-500 font-bold flex items-start gap-2">
                    <ShieldAlert className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {step === 1 && (
                  <form onSubmit={handleSendOtp} className="space-y-5">
                    <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold leading-relaxed">
                      Enter your registered email address below. We will dispatch a 6-digit OTP verification code to reset your password.
                    </p>

                    <div className="relative group">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-brand-blue dark:group-focus-within:text-brand-red transition-colors" />
                      <input
                        type="email"
                        placeholder="Email Address"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs font-semibold focus:outline-none focus:border-brand-blue dark:focus:border-brand-red focus:ring-1 focus:ring-brand-blue dark:focus:ring-brand-red text-slate-700 dark:text-slate-200 transition-all shadow-sm"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isButtonDisabled}
                      className="w-full py-4 bg-brand-blue hover:bg-brand-blue-dark dark:bg-brand-red dark:hover:bg-brand-red-dark text-white font-bold rounded-2xl text-xs uppercase tracking-wider transition-colors shadow-md mt-4 flex items-center justify-center gap-1.5 hover:shadow-lg active:scale-98 cursor-pointer disabled:opacity-50"
                    >
                      <span>Send OTP Code</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}

                {step === 2 && (
                  <form onSubmit={handleVerifyOtp} className="space-y-5">
                    <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold leading-relaxed">
                      Enter the 6-digit verification code sent to <span className="text-brand-blue dark:text-brand-red font-bold">{email}</span>.
                    </p>

                    <div className="relative group">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-brand-blue dark:group-focus-within:text-brand-red transition-colors" />
                      <input
                        type="text"
                        placeholder="6-Digit Verification Code"
                        required
                        maxLength={6}
                        value={otp}
                        onChange={handleOtpChange}
                        className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs font-semibold focus:outline-none focus:border-brand-blue dark:focus:border-brand-red focus:ring-1 focus:ring-brand-blue dark:focus:ring-brand-red text-slate-700 dark:text-slate-200 transition-all shadow-sm"
                      />
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="text-slate-500 hover:text-slate-850 dark:hover:text-white transition-colors cursor-pointer"
                      >
                        Change Email
                      </button>
                      {timerActive ? (
                        <span className="text-slate-450">Resend in {countdown}s</span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleSendOtp()}
                          className="text-brand-blue dark:text-brand-red hover:underline cursor-pointer"
                        >
                          Resend Code
                        </button>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isButtonDisabled}
                      className="w-full py-4 bg-brand-blue hover:bg-brand-blue-dark dark:bg-brand-red dark:hover:bg-brand-red-dark text-white font-bold rounded-2xl text-xs uppercase tracking-wider transition-colors shadow-md mt-4 flex items-center justify-center gap-1.5 hover:shadow-lg active:scale-98 cursor-pointer disabled:opacity-50"
                    >
                      <span>Verify Code</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}

                {step === 3 && (
                  <form onSubmit={handleResetPassword} className="space-y-5">
                    <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold leading-relaxed">
                      Verification complete! Create a strong, new security password for your account.
                    </p>

                    <div className="space-y-4">
                      <div className="relative group">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-brand-blue dark:group-focus-within:text-brand-red transition-colors" />
                        <input
                          type="password"
                          placeholder="New Password"
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs font-semibold focus:outline-none focus:border-brand-blue dark:focus:border-brand-red focus:ring-1 focus:ring-brand-blue dark:focus:ring-brand-red text-slate-700 dark:text-slate-200 transition-all shadow-sm"
                        />
                      </div>

                      <div className="relative group">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-brand-blue dark:group-focus-within:text-brand-red transition-colors" />
                        <input
                          type="password"
                          placeholder="Confirm New Password"
                          required
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs font-semibold focus:outline-none focus:border-brand-blue dark:focus:border-brand-red focus:ring-1 focus:ring-brand-blue dark:focus:ring-brand-red text-slate-700 dark:text-slate-200 transition-all shadow-sm"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isButtonDisabled}
                      className="w-full py-4 bg-brand-blue hover:bg-brand-blue-dark dark:bg-brand-red dark:hover:bg-brand-red-dark text-white font-bold rounded-2xl text-xs uppercase tracking-wider transition-colors shadow-md mt-4 flex items-center justify-center gap-1.5 hover:shadow-lg active:scale-98 cursor-pointer disabled:opacity-50"
                    >
                      <span>Reset Password</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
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
