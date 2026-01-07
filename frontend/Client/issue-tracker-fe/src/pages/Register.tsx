import { useState } from "react";
import { register } from "../services/auth";
import { useNavigate } from "react-router-dom";

export default function Register() {
  // Các biến state cho form
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  // Các biến state cho trạng thái UI
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    // 1. Validate mật khẩu nhập lại
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      // 2. Gọi API (Chỉ truyền username và password theo yêu cầu)
      await register(username, password);
      
      // 3. Đăng ký thành công -> Chuyển hướng sang trang Login
      navigate("/login");
    } catch (err: any) {
      setError("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-[#111418] dark:text-white font-display min-h-screen flex flex-col justify-center items-center transition-colors duration-200">
      <div className="w-full max-w-md p-6">
        <div className="bg-white dark:bg-[#1a2632] rounded-xl shadow-sm border border-[#e5e7eb] dark:border-[#2a3642] p-8 md:p-10">
          
          {/* Header */}
          <div className="flex flex-col items-center mb-8">
            <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 text-primary">
              <span className="material-symbols-outlined text-3xl">
                bug_report
              </span>
            </div>
            <h2 className="text-[#111418] dark:text-white tracking-tight text-2xl font-bold leading-tight text-center">
              Create an account
            </h2>
            <p className="text-[#637588] dark:text-[#93a5b8] text-sm font-normal leading-normal pt-2 text-center">
              Join IssueTracker to manage feedback
            </p>
          </div>

          {/* Form */}
          <form className="space-y-5" onSubmit={handleSubmit}>
            {/* Email Field (Username) */}
            <div className="space-y-2">
              <label 
                className="block text-left text-[#111418] dark:text-white text-sm font-medium leading-normal" 
                htmlFor="username"
              >
                Username
              </label>
              <input
                id="username"
                type="text" 
                className="form-input block w-full rounded-lg border border-[#dbe0e6] dark:border-[#3c4a5a] bg-white dark:bg-[#1a2632] text-[#111418] dark:text-white placeholder:text-[#637588] dark:placeholder:text-[#6b7d91] focus:border-primary focus:ring-primary h-12 px-4 text-base transition-colors"
                placeholder="Input your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label 
                className="block text-left text-[#111418] dark:text-white text-sm font-medium leading-normal" 
                htmlFor="password"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  className="form-input block w-full rounded-lg border border-[#dbe0e6] dark:border-[#3c4a5a] bg-white dark:bg-[#1a2632] text-[#111418] dark:text-white placeholder:text-[#637588] dark:placeholder:text-[#6b7d91] focus:border-primary focus:ring-primary h-12 px-4 pr-12 text-base transition-colors"
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-0 top-0 h-full px-4 text-[#637588] hover:text-[#111418] dark:hover:text-white flex items-center justify-center transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {showPassword ? "visibility_off" : "visibility"}
                  </span>
                </button>
              </div>
            </div>

            {/* Confirm Password Field */}
            <div className="space-y-2">
              <label 
                className="block text-left text-[#111418] dark:text-white text-sm font-medium leading-normal" 
                htmlFor="confirm_password"
              >
                Confirm Password
              </label>
              <div className="relative">
                <input
                  id="confirm_password"
                  type={showConfirmPassword ? "text" : "password"}
                  className="form-input block w-full rounded-lg border border-[#dbe0e6] dark:border-[#3c4a5a] bg-white dark:bg-[#1a2632] text-[#111418] dark:text-white placeholder:text-[#637588] dark:placeholder:text-[#6b7d91] focus:border-primary focus:ring-primary h-12 px-4 pr-12 text-base transition-colors"
                  placeholder="••••••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-0 top-0 h-full px-4 text-[#637588] hover:text-[#111418] dark:hover:text-white flex items-center justify-center transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {showConfirmPassword ? "visibility_off" : "visibility"}
                  </span>
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="text-red-500 text-sm font-medium text-center bg-red-50 dark:bg-red-900/20 py-2 rounded">
                {error}
              </div>
            )}

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 bg-primary hover:bg-[#1a7cd8] text-white font-medium rounded-lg shadow-sm transition-all focus:ring-2 focus:ring-offset-2 focus:ring-primary dark:focus:ring-offset-[#1a2632] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading && (
                   <span className="material-symbols-outlined text-base animate-spin">progress_activity</span>
                )}
                {loading ? "Creating Account..." : "Create Account"}
              </button>
            </div>
          </form>

          {/* Footer */}
          <div className="pt-8 text-center">
            <p className="text-[#637588] dark:text-[#93a5b8] text-sm">
              Already have an account?{" "}
              <a href="/login" className="font-medium text-[#111418] dark:text-white hover:underline">
                Sign in
              </a>
            </p>
          </div>
        </div>

        {/* Bottom Links */}
        <div className="mt-8 flex justify-center gap-6 text-xs text-[#637588] dark:text-[#556575]">
          <a href="#" className="hover:text-[#111418] dark:hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-[#111418] dark:hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-[#111418] dark:hover:text-white transition-colors">Help Center</a>
        </div>
      </div>
    </div>
  );
}