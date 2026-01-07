import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Issues from "./pages/Issues";
import Header from "./navigations/Header";
import AccountInfo from "./pages/account/AccountInfo";

// Component kiểm tra authentication
function PrivateRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = localStorage.getItem("access_token");
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
}

// Component cho public routes (chỉ truy cập khi chưa đăng nhập)
function PublicRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = localStorage.getItem("access_token");
  
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }
  
  return <>{children}</>;
}

// Layout component để bọc các trang có header
function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-[#101922]">
      <Header />
      {children}
    </div>
  );
}

// Component chứa tất cả routes
function AppContent() {
  return (
    <Routes>
      {/* Routes không có header - chỉ truy cập khi chưa đăng nhập */}
      <Route path="/login" element={
        <PublicRoute>
          <Login />
        </PublicRoute>
      } />
      
      <Route path="/register" element={
        <PublicRoute>
          <Register />
        </PublicRoute>
      } />

      {/* Routes có header - chỉ truy cập khi đã đăng nhập */}
      <Route path="/dashboard" element={
        <PrivateRoute>
          <Layout>
            <Dashboard />
          </Layout>
        </PrivateRoute>
      } />
      
      <Route path="/issues" element={
        <PrivateRoute>
          <Layout>
            <Issues />
          </Layout>
        </PrivateRoute>
      } />
      
      <Route path="/account/info" element={
        <PrivateRoute>
          <Layout>
            <AccountInfo />
          </Layout>
        </PrivateRoute>
      } />
      
      <Route path="/projects" element={
        <PrivateRoute>
          <Layout>
            <div className="flex-grow flex items-center justify-center">
              <p className="text-gray-500">Projects page - Coming soon</p>
            </div>
          </Layout>
        </PrivateRoute>
      } />
      
      <Route path="/settings" element={
        <PrivateRoute>
          <Layout>
            <div className="flex-grow flex items-center justify-center">
              <p className="text-gray-500">Settings page - Coming soon</p>
            </div>
          </Layout>
        </PrivateRoute>
      } />

      {/* Mặc định: redirect về dashboard */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      
      {/* 404: redirect về dashboard */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;