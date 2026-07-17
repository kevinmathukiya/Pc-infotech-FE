"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Lock, 
  Mail, 
  User, 
  Phone, 
  CheckCircle, 
  Sparkles, 
  Loader2, 
  ArrowRight,
  Eye,
  EyeOff
} from "lucide-react";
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
  const [showPassword, setShowPassword] = useState(false);

  // Loading/Success states
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // State to track focused inputs for icon highlights
  const [focusedField, setFocusedField] = useState<string | null>(null);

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
    } catch (err) {
      setIsLoading(false);
      // Log the full error object for debugging
      console.error('Login error full object:', err);
      // Specific fields
      console.error('Message:', (err as any).message);
      console.error('Status:', (err as any).status);
      console.error('Response data:', (err as any).response?.data);
      const errMsg = (err as any).message || 'An error occurred during authentication.';
      setErrorMsg(errMsg);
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
    } catch (err) {
      setIsLoading(false);

      // Log the full Axios error object for debugging
      console.error('🔴 Login error object received from Axios:', err);

      // Extract server message and status code
      const serverMessage = (err as any)?.response?.data?.message;
      const serverStatus = (err as any)?.response?.status;
      const axiosMessage = (err as any)?.message;
      const axiosStatus = (err as any)?.status;

      const friendlyMsg = serverMessage ?? axiosMessage ?? 'An unexpected authentication error occurred.';
      const statusCode = serverStatus ?? axiosStatus ?? '';

      // Show message with status code if available
      setErrorMsg(statusCode ? `${friendlyMsg} (code ${statusCode})` : friendlyMsg);
    }
  };

  // Dynamic theme colors
  const activeFocusClass = isLogin 
    ? "focus-within:border-sky-500/60 focus-within:shadow-[0_0_20px_rgba(14,165,233,0.1)]"
    : "focus-within:border-red-500/60 focus-within:shadow-[0_0_20px_rgba(239,68,68,0.1)]";

  const activeIconClass = (fieldName: string) => {
    if (focusedField !== fieldName) return "text-slate-500";
    return isLogin ? "text-sky-400" : "text-red-400";
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#050811] px-4 py-16 relative overflow-hidden select-none">
      
      {/* Blurred Hardware Workspace Background Image */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center filter blur-[4px] scale-105 opacity-[0.65]"
          style={{ backgroundImage: "url('/image/auth_background.png')" }}
        />
        {/* Dark overlay grid overlay - further reduced opacity */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/20 via-slate-950/45 to-slate-950/75 pointer-events-none" />
        {/* Grid Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff01_1px,transparent_1px),linear-gradient(to_bottom,#ffffff01_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      </div>

      {/* Dynamic Active Accent Glowing Orb behind the card */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full pointer-events-none z-0">
        <motion.div
          animate={{
            scale: [1, 1.12, 1],
            opacity: [0.15, 0.25, 0.15]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full filter blur-[110px] pointer-events-none"
          style={{
            background: isLogin 
              ? "radial-gradient(circle, rgba(14, 165, 233, 0.35) 0%, rgba(99, 102, 241, 0.05) 70%, transparent 100%)"
              : "radial-gradient(circle, rgba(239, 68, 68, 0.35) 0%, rgba(99, 102, 241, 0.05) 70%, transparent 100%)"
          }}
        />
      </div>

      {/* Auth Box Container */}
      <div className="w-full max-w-md relative z-10">
        
        {/* Top Logo branding */}
        <div className="flex flex-col items-center mb-8">
          <Logo className="h-9 w-auto" showText={true} textSize="text-2xl" />
          <p className="text-[9px] text-slate-500 font-extrabold uppercase tracking-widest mt-2">
            Surat&apos;s HP & Canon Service Hub
          </p>
        </div>

        {/* Clean Frosted Glass Panel */}
        <div className="backdrop-blur-xl p-8 rounded-[32px] border border-white/10 bg-[#080d1a]/50 shadow-[0_25px_60px_rgba(0,0,0,0.7)] relative transition-all duration-500">
          
          {/* Active Accent indicator top line */}
          <div 
            className="absolute top-0 left-12 right-12 h-[2px] blur-[1px] transition-all duration-500 rounded-full"
            style={{ 
              background: isLogin 
                ? "linear-gradient(90deg, transparent 0%, rgba(14,165,233,0.4) 50%, transparent 100%)"
                : "linear-gradient(90deg, transparent 0%, rgba(239,68,68,0.4) 50%, transparent 100%)"
            }}
          />

          {/* Clean Segment Tab Switcher */}
          {!isLoading && !isSuccess && (
            <div className="flex p-1 bg-slate-950/60 rounded-2xl mb-8 relative border border-white/5">
              <button
                type="button"
                onClick={() => { setIsLogin(true); setErrorMsg(""); }}
                className={`flex-1 py-2.5 text-center text-xs font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer relative z-10 ${
                  isLogin ? "text-slate-950" : "text-slate-450 hover:text-slate-350"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => { setIsLogin(false); setErrorMsg(""); }}
                className={`flex-1 py-2.5 text-center text-xs font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer relative z-10 ${
                  !isLogin ? "text-slate-950" : "text-slate-450 hover:text-slate-350"
                }`}
              >
                Sign Up
              </button>
              <motion.div
                className="absolute top-1 bottom-1 left-1 bg-white rounded-xl pointer-events-none shadow-sm"
                style={{ width: "calc(50% - 4px)" }}
                animate={{ x: isLogin ? 0 : "100%" }}
                transition={{ type: "spring", stiffness: 220, damping: 22 }}
              />
            </div>
          )}

          {/* Form Content Toggle */}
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
                <Loader2 className={`w-8 h-8 animate-spin mx-auto ${isLogin ? "text-sky-400" : "text-red-400"}`} />
                <h3 className="text-xs font-bold text-slate-400">
                  {isLogin ? "Authenticating security account..." : "Configuring server profile..."}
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
                  {successMsg}
                </h3>
                <p className="text-xs text-slate-400 max-w-xs mx-auto leading-relaxed font-semibold">
                  {isLogin 
                    ? "Welcome to PC Infotech Hub! Opening main dashboard..." 
                    : "Account registered successfully! Redirecting to login tab..."
                  }
                </p>
              </motion.div>
            ) : (
              /* Standard login/signup inputs forms */
              <motion.div
                key={isLogin ? "loginForm" : "signupForm"}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <form onSubmit={isLogin ? handleLoginSubmit : handleSignupSubmit} className="space-y-5">
                  
                  {/* Title Header text */}
                  <div>
                    <h2 className="text-lg font-black text-white flex items-center gap-1.5">
                      <Sparkles className={`w-4 h-4 ${isLogin ? "text-sky-400" : "text-red-400"}`} />
                      <span>{isLogin ? "Welcome Back" : "Register Account"}</span>
                    </h2>
                    <p className="text-xs text-slate-450 mt-1 font-semibold">
                      {isLogin ? "Sign in to schedule diagnostics and view tickets." : "Register to access original parts order and support."}
                    </p>
                  </div>

                  {/* Error Notification */}
                  {errorMsg && (
                    <motion.div
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-3.5 bg-red-500/10 border border-red-500/25 rounded-2xl text-xs text-red-450 font-bold"
                    >
                      {errorMsg}
                    </motion.div>
                  )}

                  {/* Input Fields container */}
                  <div className="space-y-4">
                    {!isLogin && (
                      <>
                        {/* Name Input */}
                        <div className={`relative rounded-2xl border border-white/5 bg-slate-950/80 flex items-center transition-all duration-300 ${activeFocusClass}`}>
                          <User className={`w-4 h-4 ml-4 absolute pointer-events-none transition-colors duration-200 ${activeIconClass("name")}`} />
                          <input
                            type="text"
                            placeholder="Full Name"
                            value={name}
                            onFocus={() => setFocusedField("name")}
                            onBlur={() => setFocusedField(null)}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-transparent text-xs font-semibold focus:outline-none text-white transition-all placeholder-slate-600"
                          />
                        </div>

                        {/* Phone Input */}
                        <div className={`relative rounded-2xl border border-white/5 bg-slate-950/80 flex items-center transition-all duration-300 ${activeFocusClass}`}>
                          <Phone className={`w-4 h-4 ml-4 absolute pointer-events-none transition-colors duration-200 ${activeIconClass("phone")}`} />
                          <input
                            type="tel"
                            placeholder="Mobile Number"
                            value={phone}
                            onFocus={() => setFocusedField("phone")}
                            onBlur={() => setFocusedField(null)}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-transparent text-xs font-semibold focus:outline-none text-white transition-all placeholder-slate-600"
                          />
                        </div>
                      </>
                    )}

                    {/* Email Input */}
                    <div className={`relative rounded-2xl border border-white/5 bg-slate-950/80 flex items-center transition-all duration-300 ${activeFocusClass}`}>
                      <Mail className={`w-4 h-4 ml-4 absolute pointer-events-none transition-colors duration-200 ${activeIconClass("email")}`} />
                      <input
                        type="email"
                        placeholder="Email Address"
                        value={email}
                        onFocus={() => setFocusedField("email")}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-transparent text-xs font-semibold focus:outline-none text-white transition-all placeholder-slate-600"
                      />
                    </div>

                    {/* Password Input */}
                    <div className={`relative rounded-2xl border border-white/5 bg-slate-950/80 flex items-center transition-all duration-300 ${activeFocusClass}`}>
                      <Lock className={`w-4 h-4 ml-4 absolute pointer-events-none transition-colors duration-200 ${activeIconClass("password")}`} />
                      <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Password"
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
                        title={showPassword ? "Hide password" : "Show password"}
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {isLogin && (
                    <div className="text-right">
                      <Link
                        href="/forgot-password"
                        className="text-[9px] font-black text-slate-500 hover:text-sky-400 cursor-pointer uppercase tracking-wider"
                      >
                        Forgot Password?
                      </Link>
                    </div>
                  )}

                  {/* Submit Button */}
                  <motion.button
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.985 }}
                    type="submit"
                    className="w-full py-4 text-slate-950 font-black rounded-2xl text-xs uppercase tracking-widest transition-colors shadow-md mt-4 flex items-center justify-center gap-1.5 hover:shadow-lg cursor-pointer bg-white hover:bg-slate-200"
                  >
                    <span>{isLogin ? "Sign In" : "Register Account"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
