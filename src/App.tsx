import { useState, useEffect } from "react";
import { Navigation } from "./components/Navigation";
import { HomePage } from "./components/HomePage";
import { EducationHub } from "./components/EducationHub";
import { AlphaCalls } from "./components/AlphaCalls";
import { SubscriptionPage } from "./components/SubscriptionPage";
import { AboutPage } from "./components/AboutPage";
import { LinksHub } from "./components/LinksHub";
import { AdminDashboard } from "./components/AdminDashboard";
import { ProfilePage } from "./components/ProfilePage";
import { AuthModal } from "./components/AuthModal";
import { FloatingCTA } from "./components/FloatingCTA";
import { Toaster } from "./components/ui/sonner";

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  subscription: "free" | "premium";
  isAdmin: boolean;
  joinDate: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  loading: boolean;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<
    "login" | "register" | "forgot"
  >("login");

  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
    loading: false,
  });

  // Mock authentication - in real app this would connect to backend
  const handleLogin = async (
    emailOrUsername: string,
    password: string,
  ) => {
    setAuthState((prev) => ({ ...prev, loading: true }));

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Check for admin login
    const isAdmin =
      emailOrUsername.toLowerCase() === "admin" ||
      emailOrUsername.includes("admin");

    // Mock user data
    const mockUser: User = {
      id: isAdmin ? "admin-1" : "1",
      email: isAdmin
        ? "admin@defiprincess.fun"
        : emailOrUsername.includes("@")
          ? emailOrUsername
          : `${emailOrUsername}@email.com`,
      name: isAdmin
        ? "Admin User"
        : emailOrUsername.includes("@")
          ? emailOrUsername.split("@")[0]
          : emailOrUsername,
      subscription: isAdmin ? "premium" : "free",
      isAdmin: isAdmin,
      joinDate: new Date().toISOString(),
    };

    setAuthState({
      isAuthenticated: true,
      user: mockUser,
      loading: false,
    });

    setShowAuthModal(false);
  };

  const handleRegister = async (
    email: string,
    password: string,
    name: string,
  ) => {
    setAuthState((prev) => ({ ...prev, loading: true }));

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const mockUser: User = {
      id: "1",
      email,
      name,
      subscription: "free",
      isAdmin: false,
      joinDate: new Date().toISOString(),
    };

    setAuthState({
      isAuthenticated: true,
      user: mockUser,
      loading: false,
    });

    setShowAuthModal(false);
  };

  const handleLogout = () => {
    setAuthState({
      isAuthenticated: false,
      user: null,
      loading: false,
    });
    setCurrentPage("home");
  };

  const handleSubscriptionUpgrade = (newPlan: "premium") => {
    if (authState.user) {
      setAuthState((prev) => ({
        ...prev,
        user: prev.user
          ? { ...prev.user, subscription: newPlan }
          : null,
      }));
    }
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle(
      "dark",
      !isDarkMode,
    );
  };

  // Initialize theme
  useEffect(() => {
    document.documentElement.classList.toggle(
      "dark",
      isDarkMode,
    );
  }, []);

  const renderPage = () => {
    const pageProps = {
      onNavigate: setCurrentPage,
      authState,
      onShowAuth: setShowAuthModal,
      onUpgrade: handleSubscriptionUpgrade,
    };

    switch (currentPage) {
      case "home":
        return <HomePage {...pageProps} />;
      case "education":
        return <EducationHub {...pageProps} />;
      case "alpha":
        return <AlphaCalls {...pageProps} />;
      case "subscription":
        return <SubscriptionPage {...pageProps} />;
      case "about":
        return <AboutPage {...pageProps} />;
      case "links":
        return <LinksHub {...pageProps} />;
      case "profile":
        return authState.isAuthenticated ? (
          <ProfilePage {...pageProps} onLogout={handleLogout} />
        ) : (
          <HomePage {...pageProps} />
        );
      case "admin":
        return authState.isAuthenticated &&
          authState.user?.isAdmin ? (
          <AdminDashboard {...pageProps} />
        ) : (
          <HomePage {...pageProps} />
        );
      default:
        return <HomePage {...pageProps} />;
    }
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDarkMode ? "dark" : ""
      } bg-background text-foreground`}
    >
      <Navigation
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        authState={authState}
        onShowAuth={setShowAuthModal}
        onLogout={handleLogout}
        isDarkMode={isDarkMode}
        onToggleTheme={toggleTheme}
      />

      <main className="w-full transition-all duration-300">
        {renderPage()}
      </main>

      {/* Floating CTA - only show when not on subscription page and user is not premium */}
      {currentPage !== "subscription" &&
        authState.user?.subscription === "free" && (
          <FloatingCTA onNavigate={setCurrentPage} />
        )}

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        mode={authMode}
        onModeChange={setAuthMode}
        onLogin={handleLogin}
        onRegister={handleRegister}
        loading={authState.loading}
      />

      {/* Toast notifications */}
      <Toaster position="top-right" richColors closeButton />
    </div>
  );
}