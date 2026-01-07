import { useState, useEffect } from "react";
import { logout } from "../../services/auth";
import { useNavigate } from "react-router-dom";

interface UserStats {
  issuesReported: number;
  issuesChange: string;
  feedbackSubmitted: number;
  feedbackChange: string;
  resolved: number;
  resolvedChange: string;
}

interface UserInfo {
  fullName: string;
  email: string;
  phone: string;
  username: string;
  department: string;
  location: string;
  accountId: string;
  status: string;
  role: string;
  memberSince: string;
  avatarUrl: string;
  isOnline: boolean;
}

const AccountInfo = () => {
  const [userInfo, setUserInfo] = useState<UserInfo>({
    fullName: "Alex Johnson",
    email: "alex.johnson@company.com",
    phone: "+1 (555) 123-4567",
    username: "@alexj_dev",
    department: "Product Engineering",
    location: "San Francisco, CA",
    accountId: "USR-88291",
    status: "Active Member",
    role: "Product Manager",
    memberSince: "Jan 2023",
    avatarUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA953R22U0su7rKy-rA376wxpV65Ri4YySGsw-s4Ov8bsy5w9Pit2F0bPQrFC3nlnoCA1k6RrEKgwU9OXlcKQhKX8RIedXLSXDFRvVmi6o20Fho_ghWdKLP4ZhvqvKKOMbroxW3vX04-dP3yDc5eW8uWG8CzirBeZCLd6PIMmRfAdLBG1Cmk4W5YHu36G7IRtq-s8mU1LEXu96ALy6lA4kCdJkZFN3dypKpwuQWoDJ1tn5yL6VvjrQoaJCaREy374OUdBIKmsuCuF8",
    isOnline: true,
  });

  const [userStats, setUserStats] = useState<UserStats>({
    issuesReported: 24,
    issuesChange: "+2%",
    feedbackSubmitted: 15,
    feedbackChange: "+5%",
    resolved: 18,
    resolvedChange: "+12%",
  });

  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");
  const navigate = useNavigate();

  // Fetch user data from API
  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      setLoading(true);
      // TODO: Replace with actual API call
      // const response = await fetch('/api/user/profile');
      // const data = await response.json();
      // setUserInfo(data.userInfo);
      // setUserStats(data.userStats);
    } catch (error) {
      console.error("Error fetching user data:", error);
    } finally {
      setLoading(false);
    }
  };

//   const handleChangePassword = () => {
//     // TODO: Implement change password logic
//     console.log("Change password clicked");
//   };
  const handleLogout = () => {
    logout();
    setTimeout(() => {
      console.log("Logout ....");
    }, 1000);
  };
  const handleEditProfile = () => {
    // TODO: Implement edit profile logic
    console.log("Edit profile clicked");
  };

  const handleUpdate = () => {
    // TODO: Implement update logic
    console.log("Update clicked");
  };

  if (loading) {
    return (
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="max-w-5xl mx-auto flex items-center justify-center h-96">
          <div className="text-gray-500">Loading...</div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth">
      <div className="max-w-5xl mx-auto flex flex-col gap-6">
        {/* Profile Card Header */}
        <div className="bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-gray-200 dark:border-border-dark overflow-hidden relative">
          {/* Banner */}
          <div className="h-32 w-full bg-gradient-to-r from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30"></div>

          <div className="px-6 pb-6">
            <div className="relative flex w-full flex-col gap-4 -mt-12 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex gap-4 items-end">
                <div className="relative">
                  <div
                    className="bg-center bg-no-repeat bg-cover rounded-full size-32 border-4 border-white dark:border-[#1a2632] shadow-md"
                    style={{ backgroundImage: `url("${userInfo.avatarUrl}")` }}
                  ></div>
                  {userInfo.isOnline && (
                    <div
                      className="absolute bottom-1 right-1 bg-green-500 rounded-full size-5 border-2 border-white dark:border-[#1a2632]"
                      title="Online"
                    ></div>
                  )}
                </div>

                <div className="flex flex-col pb-1">
                  <h1 className="text-gray-900 dark:text-white text-2xl font-bold leading-tight">
                    {userInfo.fullName}
                  </h1>
                  <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
                    <span>{userInfo.username}</span>
                    <span>•</span>
                    <span>{userInfo.role}</span>
                  </div>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                    {userInfo.location} • Member since {userInfo.memberSince}
                  </p>
                </div>
              </div>

              <div className="flex gap-3 mt-4 sm:mt-0 pb-1">
                <button
                  onClick={handleLogout}
                  className="flex items-center justify-center gap-2 rounded-lg h-9 px-4 
             bg-red-50 dark:bg-red-900/20 
             border border-red-200 dark:border-red-700/40 
             text-red-600 dark:text-red-400 
             text-sm font-medium 
             hover:bg-red-100 dark:hover:bg-red-900/30 
             transition-colors"
                >
                  <span>Logout</span>
                </button>

                <button
                  onClick={handleEditProfile}
                  className="flex items-center justify-center gap-2 rounded-lg h-9 px-4 bg-blue-600 text-white text-sm font-bold shadow-sm hover:bg-blue-700 transition-colors"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                    />
                  </svg>
                  <span>Edit Profile</span>
                </button>
              </div>
            </div>

            {/* Internal Tabs */}
            <div className="flex gap-6 border-b border-gray-200 dark:border-border-dark mt-8">
              <button
                onClick={() => setActiveTab("profile")}
                className={`pb-3 border-b-2 text-sm font-medium transition-colors ${
                  activeTab === "profile"
                    ? "border-blue-600 text-blue-600 font-bold"
                    : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                }`}
              >
                Profile Details
              </button>
              <button
                onClick={() => setActiveTab("security")}
                className={`pb-3 border-b-2 text-sm font-medium transition-colors ${
                  activeTab === "security"
                    ? "border-blue-600 text-blue-600 font-bold"
                    : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                }`}
              >
                Security
              </button>
              <button
                onClick={() => setActiveTab("notifications")}
                className={`pb-3 border-b-2 text-sm font-medium transition-colors ${
                  activeTab === "notifications"
                    ? "border-blue-600 text-blue-600 font-bold"
                    : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                }`}
              >
                Notifications
              </button>
              <button
                onClick={() => setActiveTab("activity")}
                className={`pb-3 border-b-2 text-sm font-medium transition-colors ${
                  activeTab === "activity"
                    ? "border-blue-600 text-blue-600 font-bold"
                    : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                }`}
              >
                Activity Log
              </button>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex flex-col gap-2 rounded-xl p-5 bg-white dark:bg-surface-dark border border-gray-200 dark:border-border-dark shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">
                Issues Reported
              </p>
              <svg
                className="w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div className="flex items-end gap-2">
              <p className="text-gray-900 dark:text-white text-3xl font-bold leading-tight">
                {userStats.issuesReported}
              </p>
              <div className="flex items-center text-green-600 text-xs font-medium mb-1 bg-green-50 dark:bg-green-900/20 px-1.5 py-0.5 rounded">
                <svg
                  className="w-3 h-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                  />
                </svg>
                <span className="ml-0.5">{userStats.issuesChange}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 rounded-xl p-5 bg-white dark:bg-surface-dark border border-gray-200 dark:border-border-dark shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">
                Feedback Submitted
              </p>
              <svg
                className="w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
            </div>
            <div className="flex items-end gap-2">
              <p className="text-gray-900 dark:text-white text-3xl font-bold leading-tight">
                {userStats.feedbackSubmitted}
              </p>
              <div className="flex items-center text-green-600 text-xs font-medium mb-1 bg-green-50 dark:bg-green-900/20 px-1.5 py-0.5 rounded">
                <svg
                  className="w-3 h-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                  />
                </svg>
                <span className="ml-0.5">{userStats.feedbackChange}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 rounded-xl p-5 bg-white dark:bg-surface-dark border border-gray-200 dark:border-border-dark shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">
                Resolved
              </p>
              <svg
                className="w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div className="flex items-end gap-2">
              <p className="text-gray-900 dark:text-white text-3xl font-bold leading-tight">
                {userStats.resolved}
              </p>
              <div className="flex items-center text-green-600 text-xs font-medium mb-1 bg-green-50 dark:bg-green-900/20 px-1.5 py-0.5 rounded">
                <svg
                  className="w-3 h-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                  />
                </svg>
                <span className="ml-0.5">{userStats.resolvedChange}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Details Section */}
        <div className="bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-gray-200 dark:border-border-dark">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-border-dark flex justify-between items-center">
            <h3 className="text-gray-900 dark:text-white text-lg font-bold">
              Personal Information
            </h3>
            <button
              onClick={handleUpdate}
              className="text-blue-600 text-sm font-medium hover:underline"
            >
              Update
            </button>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8">
              <div className="flex flex-col gap-1">
                <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">
                  Full Name
                </p>
                <div className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                  <p className="text-gray-900 dark:text-white text-sm font-normal">
                    {userInfo.fullName}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">
                  Email Address
                </p>
                <div className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <p className="text-gray-900 dark:text-white text-sm font-normal">
                    {userInfo.email}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">
                  Phone Number
                </p>
                <div className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <p className="text-gray-900 dark:text-white text-sm font-normal">
                    {userInfo.phone}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">
                  Username
                </p>
                <div className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                    />
                  </svg>
                  <p className="text-gray-900 dark:text-white text-sm font-normal">
                    {userInfo.username}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">
                  Department
                </p>
                <div className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>
                  <p className="text-gray-900 dark:text-white text-sm font-normal">
                    {userInfo.department}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">
                  Location
                </p>
                <div className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <p className="text-gray-900 dark:text-white text-sm font-normal">
                    {userInfo.location}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">
                  Account ID
                </p>
                <div className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14"
                    />
                  </svg>
                  <p className="text-gray-900 dark:text-white text-sm font-normal">
                    {userInfo.accountId}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">
                  Status
                </p>
                <div className="flex items-center gap-2">
                  <span className="flex h-2 w-2 rounded-full bg-green-500"></span>
                  <p className="text-gray-900 dark:text-white text-sm font-normal">
                    {userInfo.status}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default AccountInfo;
