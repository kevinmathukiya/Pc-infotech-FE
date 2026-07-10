"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, Mail, User, Phone, CheckCircle, Sparkles, Loader2, ArrowRight } from "lucide-react";
import Logo from "../../components/Logo";
import Link from "next/link";
import { userService } from "../../lib/api";

export default function AuthPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  
  // Fields state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  // Loading/Success states
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Actual Signup submit
  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || !name || !phone) {
      setErrorMsg("Please fill in all your details to create an account.");
      return;
    }
    setErrorMsg("");
    setIsLoading(true);

    try {
      const response = await userService.signup({
        name,
        email,
        mobileNumber: phone,
        password,
      });

      setIsLoading(false);
      if (response.success) {
        setIsSuccess(true);
        setSuccessMsg("Account created successfully!");
        
        // Save details temporarily for auto-login pre-fill
        localStorage.setItem("pendingEmail", email);
        localStorage.setItem("registeredName", name);

        // After 1.8s, redirect/switch back to Login tab
        setTimeout(() => {
          setIsSuccess(false);
          setIsLogin(true);
          setEmail(email);
          setPassword("");
        }, 1800);
      } else {
        setErrorMsg(response.message || "Failed to register account.");
      }
    } catch (err: any) {
      setIsLoading(false);
      setErrorMsg(err.message || "An error occurred during registration.");
    }
  };

  // Actual Login submit
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg("Please enter both email and password.");
      return;
    }
    setErrorMsg("");
    setIsLoading(true);

    try {
      const response = await userService.login({ email, password });

      setIsLoading(false);
      if (response.success) {
        const { user, accessToken } = response.data;

        localStorage.setItem("userToken", accessToken);
        localStorage.setItem("userName", user.name);
        
        // Dispatch custom event to notify Navbar immediately
        window.dispatchEvent(new Event("storage"));

        setIsSuccess(true);
        setSuccessMsg("Login successful! Redirecting...");

        // After 1.5s, push to dashboard / home page
        setTimeout(() => {
          const redirect = sessionStorage.getItem("redirectAfterLogin") || "/";
          router.push(redirect);
          sessionStorage.removeItem("redirectAfterLogin");
          // Clear temp vars
          localStorage.removeItem("pendingEmail");
          localStorage.removeItem("registeredName");
        }, 1500);
      } else {
        setErrorMsg(response.message || "Invalid credentials.");
      }
    } catch (err: any) {
      setIsLoading(false);
      setErrorMsg(err.message || "An error occurred during authentication.");
    }
  };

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
          
          {/* Tabs switch */}
          {!isLoading && !isSuccess && (
            <div className="flex p-1 bg-slate-100 dark:bg-slate-950/60 rounded-2xl mb-8 relative border border-slate-200/30 dark:border-slate-800/40">
              <button
                type="button"
                onClick={() => { setIsLogin(true); setErrorMsg(""); }}
                className={`flex-1 py-3 text-center text-xs font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer relative z-10 ${
                  isLogin ? "text-white" : "text-slate-500 dark:text-slate-400"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => { setIsLogin(false); setErrorMsg(""); }}
                className={`flex-1 py-3 text-center text-xs font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer relative z-10 ${
                  !isLogin ? "text-white" : "text-slate-500 dark:text-slate-400"
                }`}
              >
                Sign Up
              </button>
              <motion.div
                className="absolute top-1 bottom-1 left-1 bg-brand-blue dark:bg-brand-red rounded-xl pointer-events-none"
                style={{ width: "calc(50% - 4px)" }}
                animate={{ x: isLogin ? 0 : "100%" }}
                transition={{ type: "spring", stiffness: 220, damping: 22 }}
              />
            </div>
          )}

          {/* Form container */}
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
                  {isLogin ? "Authenticating support account..." : "Configuring server profile..."}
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
                  {successMsg}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs mx-auto leading-relaxed font-semibold">
                  {isLogin 
                    ? "Welcome to PC Infotech Hub! Opening main dashboard..." 
                    : "Account registered successfully! Redirecting to login tab..."
                  }
                </p>
              </motion.div>
            ) : (
              <motion.div
                key={isLogin ? "loginForm" : "signupForm"}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
              >
                <form onSubmit={isLogin ? handleLoginSubmit : handleSignupSubmit} className="space-y-5">
                  
                  {/* Header text */}
                  <div>
                    <h2 className="text-lg font-black text-slate-800 dark:text-white flex items-center gap-1.5">
                      <Sparkles className="w-4.5 h-4.5 text-brand-red" />
                      <span>{isLogin ? "Welcome Back" : "Register Account"}</span>
                    </h2>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 font-semibold">
                      {isLogin ? "Sign in to schedule diagnostics and view tickets." : "Register to access original parts order and support."}
                    </p>
                  </div>

                  {/* Error Notification */}
                  {errorMsg && (
                    <motion.div
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-3.5 bg-red-500/10 border border-red-500/20 rounded-2xl text-xs text-red-500 font-bold"
                    >
                      {errorMsg}
                    </motion.div>
                  )}

                  {/* Inputs */}
                  <div className="space-y-4">
                    {!isLogin && (
                      <>
                        <div className="relative group">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-brand-blue dark:group-focus-within:text-brand-red transition-colors" />
                          <input
                            type="text"
                            placeholder="Full Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs font-semibold focus:outline-none focus:border-brand-blue dark:focus:border-brand-red focus:ring-1 focus:ring-brand-blue dark:focus:ring-brand-red text-slate-700 dark:text-slate-200 transition-all shadow-sm"
                          />
                        </div>

                        <div className="relative group">
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-brand-blue dark:group-focus-within:text-brand-red transition-colors" />
                          <input
                            type="tel"
                            placeholder="Mobile Number"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs font-semibold focus:outline-none focus:border-brand-blue dark:focus:border-brand-red focus:ring-1 focus:ring-brand-blue dark:focus:ring-brand-red text-slate-700 dark:text-slate-200 transition-all shadow-sm"
                          />
                        </div>
                      </>
                    )}

                    <div className="relative group">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-brand-blue dark:group-focus-within:text-brand-red transition-colors" />
                      <input
                        type="email"
                        placeholder="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs font-semibold focus:outline-none focus:border-brand-blue dark:focus:border-brand-red focus:ring-1 focus:ring-brand-blue dark:focus:ring-brand-red text-slate-700 dark:text-slate-200 transition-all shadow-sm"
                      />
                    </div>

                    <div className="relative group">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-brand-blue dark:group-focus-within:text-brand-red transition-colors" />
                      <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs font-semibold focus:outline-none focus:border-brand-blue dark:focus:border-brand-red focus:ring-1 focus:ring-brand-blue dark:focus:ring-brand-red text-slate-700 dark:text-slate-200 transition-all shadow-sm"
                      />
                    </div>
                  </div>

                  {isLogin && (
                    <div className="text-right">
                      <Link
                        href="/forgot-password"
                        className="text-[10px] font-black text-brand-blue dark:text-brand-red hover:underline cursor-pointer uppercase tracking-wider"
                      >
                        Forgot Password?
                      </Link>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-4 bg-brand-blue hover:bg-brand-blue-dark dark:bg-brand-red dark:hover:bg-brand-red-dark text-white font-bold rounded-2xl text-xs uppercase tracking-wider transition-colors shadow-md mt-4 flex items-center justify-center gap-1.5 hover:shadow-lg active:scale-98 cursor-pointer"
                  >
                    <span>{isLogin ? "Sign In" : "Register Account"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
