import { useState } from "react";
import { login } from "../services/auth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await login(username, password);
      localStorage.setItem("access_token", data.access_token);
      navigate("/dashboard");
    } catch (err: any) {
      setError("Invalid username or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-[#111418] dark:text-white font-display min-h-screen flex flex-col justify-center items-center transition-colors duration-200">
      <div className="w-full max-w-md p-6">
        <div className="bg-white dark:bg-[#1a2632] rounded-xl shadow-sm border border-[#e5e7eb] dark:border-[#2a3642] p-8 md:p-10">
          
          {/* Header Section (Vẫn giữ căn giữa cho logo và tiêu đề) */}
          <div className="flex flex-col items-center mb-8">
            <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 text-primary">
              <span className="material-symbols-outlined text-3xl">
                bug_report
              </span>
            </div>
            <h2 className="text-[#111418] dark:text-white tracking-tight text-2xl font-bold leading-tight text-center">
              Issue Tracker
            </h2>
            <p className="text-[#637588] dark:text-[#93a5b8] text-sm font-normal leading-normal pt-2 text-center">
              Manage team feedback efficiently
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            {/* Email Field */}
            <div className="space-y-2">
              {/* Đã thêm 'block text-left' vào label */}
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
               {/* Đã thêm 'block text-left' vào label */}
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

            {error && (
              <div className="text-red-500 text-sm font-medium text-center bg-red-50 dark:bg-red-900/20 py-2 rounded">
                {error}
              </div>
            )}

            {/* <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-x-2 cursor-pointer group">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-[#dbe0e6] dark:border-[#3c4a5a] bg-transparent text-primary checked:bg-primary checked:border-primary focus:ring-0 focus:ring-offset-0 transition-all cursor-pointer"
                />
                <span className="text-[#637588] dark:text-[#93a5b8] text-sm font-normal group-hover:text-[#111418] dark:group-hover:text-white transition-colors">
                  Remember for 30 days
                </span>
              </label>
              <a href="#" className="text-sm font-medium text-primary hover:text-primary/80 transition-colors">
                Forgot password?
              </a>
            </div> */}

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 bg-primary hover:bg-[#1a7cd8] text-white font-medium rounded-lg shadow-sm transition-all focus:ring-2 focus:ring-offset-2 focus:ring-primary dark:focus:ring-offset-[#1a2632] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading && (
                   <span className="material-symbols-outlined text-base animate-spin">progress_activity</span>
                )}
                {loading ? "Signing in..." : "Sign in"}
              </button>
            </div>
          </form>

          <div className="pt-8 text-center">
            <p className="text-[#637588] dark:text-[#93a5b8] text-sm">
              Don't have an account?{" "}
              <a href="/register" className="font-medium text-[#111418] dark:text-white hover:underline">
                Register
              </a>
            </p>
          </div>
        </div>

        <div className="mt-8 flex justify-center gap-6 text-xs text-[#637588] dark:text-[#556575]">
          <a href="#" className="hover:text-[#111418] dark:hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-[#111418] dark:hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-[#111418] dark:hover:text-white transition-colors">Help Center</a>
        </div>
      </div>
    </div>
  );
}