import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Issues from "./pages/Issues";
import Header from "./navigations/Header";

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
      {/* Routes không có header */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Routes có header */}
      <Route path="/dashboard" element={
        <Layout>
          <Dashboard />
        </Layout>
      } />
      
      <Route path="/issues" element={
        <Layout>
          <Issues />
        </Layout>
      } />
      
      <Route path="/projects" element={
        <Layout>
          <div className="flex-grow flex items-center justify-center">
            <p className="text-gray-500">Projects page - Coming soon</p>
          </div>
        </Layout>
      } />
      
      <Route path="/settings" element={
        <Layout>
          <div className="flex-grow flex items-center justify-center">
            <p className="text-gray-500">Settings page - Coming soon</p>
          </div>
        </Layout>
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