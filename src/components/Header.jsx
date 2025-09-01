import { Search, User, Menu, Globe } from "lucide-react";
import { logo } from "../assets";
import AuthModal from "./AuthModal";
import { useState } from "react";
import SearchModal from "./headerComponent/SearchModal";
import LanguageModal from "./headerComponent/LanguageModal";

const Header = ({ sidebarOpen, setSidebarOpen }) => {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [languageModalOpen, setLanguageModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState(null);

  const openAuthModal = (mode) => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };
  return (
    <header className="fixed top-0 left-0 right-0 bg-secondary border-b border-[#1E3A8A] z-50 h-16">
      <div className="flex items-center justify-between px-4 h-full">
        {/* Mobile Menu Button & Logo */}
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 text-[#E5E7EB] bg-[#1E3A8A] rounded-lg hover:text-white transition-colors"
          >
            {sidebarOpen ? (
              <Menu className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>

          {/* Logo - Hidden on mobile when sidebar is open */}
          <div className="flex items-center space-x-2">
            <img src={logo} alt="" />
          </div>
        </div>

        {/* Search Bar - Hidden on mobile */}
        {/* <div className="flex-1 max-w-md mx-8 hidden md:block">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search games..."
              className="w-full bg-gray-800 text-white pl-10 pr-4 py-2 rounded-lg border border-gray-700 focus:border-green-500 focus:outline-none"
            />
          </div>
        </div> */}

        {/* User Actions */}
        <div className="flex items-center space-x-2 md:space-x-4">
          {/* Search Button for Mobile */}
          <button
            onClick={() => setSearchModalOpen(true)}
            className="p-2 text-gray-400 hover:text-white transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Auth Buttons */}
          <button
            onClick={() => openAuthModal("login")}
            className="px-4 py-2 text-sm text-gray-300 hover:text-white transition-colors hidden md:block"
          >
            Sign In
          </button>
          <button
            onClick={() => openAuthModal("signup")}
            className="px-4 py-2 bg-green-500 text-white text-sm rounded-lg hover:bg-green-600 transition-colors"
          >
            Sign Up
          </button>

          {/* User Avatar */}
          <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-gray-300" />
          </div>

          {/* Language/World Icon */}
          <button
            onClick={() => setLanguageModalOpen(true)}
            className="p-2 text-gray-400 hover:text-white transition-colors"
          >
            <Globe className="w-5 h-5" />
          </button>
        </div>
      </div>
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => {
          setAuthModalOpen(false);
        }}
        initialMode={authMode}
      />
      <SearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
      />
      <LanguageModal
        isOpen={languageModalOpen}
        onClose={() => setLanguageModalOpen(false)}
      />
    </header>
  );
};

export default Header;
